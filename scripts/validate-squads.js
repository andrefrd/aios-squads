#!/usr/bin/env node
/**
 * Squad Validator Script
 * 
 * Valida todas as squads no repositório
 */

const fs = require('fs').promises;
const path = require('path');
const yaml = require('js-yaml');

const PACKAGES_DIR = path.join(__dirname, '..', 'packages');

async function validateSquad(squadPath) {
  const squadName = path.basename(squadPath);
  const errors = [];
  
  // Verificar se existe config.yaml ou squad.yaml
  let configPath = path.join(squadPath, 'config.yaml');
  let configExists = false;
  
  try {
    await fs.access(configPath);
    configExists = true;
  } catch {
    configPath = path.join(squadPath, 'squad.yaml');
    try {
      await fs.access(configPath);
      configExists = true;
    } catch {
      errors.push('Missing config.yaml or squad.yaml');
    }
  }
  
  if (configExists) {
    try {
      const configContent = await fs.readFile(configPath, 'utf-8');
      yaml.load(configContent);
    } catch (error) {
      errors.push(`Invalid YAML: ${error.message}`);
    }
  }
  
  // Verificar README.md
  try {
    await fs.access(path.join(squadPath, 'README.md'));
  } catch {
    errors.push('Missing README.md');
  }
  
  // Verificar LICENSE
  try {
    await fs.access(path.join(squadPath, 'LICENSE'));
  } catch {
    errors.push('Missing LICENSE');
  }
  
  return {
    name: squadName,
    valid: errors.length === 0,
    errors
  };
}

async function main() {
  console.log('🔍 Validating squads...\n');
  
  try {
    const entries = await fs.readdir(PACKAGES_DIR, { withFileTypes: true });
    const squads = entries.filter(e => e.isDirectory()).map(e => e.name);
    
    if (squads.length === 0) {
      console.log('⚠️  No squads found in packages/');
      return;
    }
    
    const results = [];
    
    for (const squad of squads) {
      const squadPath = path.join(PACKAGES_DIR, squad);
      const result = await validateSquad(squadPath);
      results.push(result);
      
      const icon = result.valid ? '✅' : '❌';
      console.log(`${icon} ${squad}`);
      
      if (result.errors.length > 0) {
        result.errors.forEach(err => {
          console.log(`   - ${err}`);
        });
      }
    }
    
    const validCount = results.filter(r => r.valid).length;
    console.log(`\n📊 ${validCount}/${results.length} squads valid`);
    
    if (validCount !== results.length) {
      process.exit(1);
    }
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();
