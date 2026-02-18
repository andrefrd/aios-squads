# aios-squads-brasil

> Equipes de AI agents trabalhando com você - Repositório Comunitário de Squads para Synkra AIOS

[![AIOS Version](https://img.shields.io/badge/AIOS-%3E%3D2.0.0-blue)](https://github.com/SynkraAI/aios-core)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

---

## Sobre este Repositório

Este é um repositório **comunitário** de Squads para o [Synkra AIOS](https://github.com/SynkraAI/aios-core). 

Squads são equipes modulares de agentes IA que estendem a funcionalidade do AIOS para domínios específicos.

## Squads Disponíveis

### Oficiais ( mantidas por aios-brasil )

*Em breve...*

### Comunitárias

*Em breve...*

## Como Usar

### Instalação

```bash
# Adicionar este repositório como fonte de squads
npm config set @aios-squads:registry https://github.com/aios-brasil/aios-squads-brasil
```

### Baixar uma Squad

```bash
# Usando o squad-downloader do AIOS
@squad-creator
*download-squad nome-da-squad --registry aios-brasil/aios-squads-brasil
```

## Como Contribuir

### Criar uma Nova Squad

1. **Fork** este repositório
2. Crie sua squad em `packages/nome-da-squad/`
3. Siga o [Squad Guide](https://github.com/SynkraAI/aios-core/blob/main/docs/guides/squads-guide.md)
4. Atualize o `registry.json`
5. Abra um **Pull Request**

### Estrutura de uma Squad

```
packages/nome-da-squad/
├── README.md              # Documentação
├── LICENSE                # Licença
├── config.yaml            # Configuração da squad
├── agents/                # Definições de agentes
├── tasks/                 # Tarefas executáveis
├── workflows/             # Workflows multi-step
├── templates/             # Templates de documentos
├── checklists/            # Checklists de validação
├── data/                  # Dados estáticos
└── tools/                 # Ferramentas customizadas
```

### Template Mínimo

Veja `packages/example-squad/` para um exemplo completo.

## Requisitos

- Node.js 18+
- [Synkra AIOS](https://github.com/SynkraAI/aios-core) >= 2.0.0

## Documentação

- [Squads Guide](https://github.com/SynkraAI/aios-core/blob/main/docs/guides/squads-guide.md)
- [Synkra AIOS](https://github.com/SynkraAI/aios-core)

## Licença

MIT License - veja [LICENSE](LICENSE)

---

**Parte do ecossistema [Synkra AIOS](https://github.com/SynkraAI/aios-core)**
