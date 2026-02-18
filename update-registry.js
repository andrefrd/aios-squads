#!/usr/bin/env node
/**
 * Atualiza o registry.json com todas as squads em packages/
 */

const fs = require("fs").promises;
const path = require("path");
const yaml = require("js-yaml");

const REGISTRY_PATH = path.join(__dirname, "registry.json");
const PACKAGES_DIR = path.join(__dirname, "packages");

async function loadSquadConfig(squadPath) {
  const squadName = path.basename(squadPath);

  // Tentar squad.yaml primeiro, depois config.yaml
  let configPath = path.join(squadPath, "squad.yaml");
  try {
    await fs.access(configPath);
  } catch {
    configPath = path.join(squadPath, "config.yaml");
    try {
      await fs.access(configPath);
    } catch {
      return null;
    }
  }

  try {
    const content = await fs.readFile(configPath, "utf-8");
    const config = yaml.load(content);
    return {
      name: config.name || squadName,
      version: config.version || "1.0.0",
      path: `packages/${squadName}`,
      description:
        config.description || config["short-title"] || `Squad ${squadName}`,
      author: config.author || "Community",
      status: "community",
      tags: config.tags || [],
      requires: {
        node: ">=18.0.0",
        aios: ">=2.0.0",
      },
    };
  } catch (error) {
    console.warn(`⚠️  Erro ao carregar config de ${squadName}:`, error.message);
    return {
      name: squadName,
      version: "1.0.0",
      path: `packages/${squadName}`,
      description: `Squad ${squadName}`,
      author: "Community",
      status: "community",
      tags: [],
      requires: { node: ">=18.0.0", aios: ">=2.0.0" },
    };
  }
}

async function main() {
  console.log("🔄 Atualizando registry.json...\n");

  try {
    // Carregar registry atual
    const registryContent = await fs.readFile(REGISTRY_PATH, "utf-8");
    const registry = JSON.parse(registryContent);

    // Listar squads em packages/
    const entries = await fs.readdir(PACKAGES_DIR, { withFileTypes: true });
    const squads = entries.filter((e) => e.isDirectory()).map((e) => e.name);

    console.log(`📦 Encontradas ${squads.length} squads:\n`);

    const communitySquads = [];

    for (const squadName of squads) {
      if (squadName === "example-squad") continue; // Pular exemplo

      const squadPath = path.join(PACKAGES_DIR, squadName);
      const config = await loadSquadConfig(squadPath);

      if (config) {
        communitySquads.push(config);
        console.log(`  ✅ ${config.name}@${config.version}`);
        console.log(`     ${config.description}`);
        console.log(`     Autor: ${config.author}\n`);
      }
    }

    // Atualizar registry
    registry.squads.community = communitySquads;
    registry.updated = new Date().toISOString();

    // Salvar registry atualizado
    await fs.writeFile(REGISTRY_PATH, JSON.stringify(registry, null, 2));

    console.log(`✅ Registry atualizado com ${communitySquads.length} squads!`);
    console.log(`📄 Arquivo: ${REGISTRY_PATH}`);
  } catch (error) {
    console.error("❌ Erro:", error.message);
    process.exit(1);
  }
}

main();
