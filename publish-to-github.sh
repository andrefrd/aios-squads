#!/bin/bash
# Script para criar repositório no GitHub e fazer push
# Uso: ./publish-to-github.sh [nome-do-repo] [org-ou-usuario]

REPO_NAME="${1:-aios-squads-brasil}"
OWNER="${2:-$GITHUB_USER}"

if [ -z "$OWNER" ]; then
    echo "❌ Erro: Defina GITHUB_USER ou passe o owner como segundo argumento"
    echo "   Ex: ./publish-to-github.sh aios-squads-brasil meu-usuario"
    exit 1
fi

echo "🚀 Publicando $REPO_NAME no GitHub ($OWNER)..."

# Verificar se estamos no diretório correto
if [ ! -f "registry.json" ]; then
    echo "❌ Erro: Execute este script do diretório aios-squads-brasil/"
    exit 1
fi

# Verificar gh CLI
if ! command -v gh &> /dev/null; then
    echo "❌ GitHub CLI (gh) não encontrado"
    echo "   Instale: https://cli.github.com/"
    exit 1
fi

# Verificar autenticação
echo "🔐 Verificando autenticação..."
if ! gh auth status &> /dev/null; then
    echo "❌ Não autenticado. Execute: gh auth login"
    exit 1
fi

# Criar repositório
echo "📦 Criando repositório $OWNER/$REPO_NAME..."
gh repo create "$OWNER/$REPO_NAME" \
    --public \
    --description "Repositório comunitário de Squads para Synkra AIOS - Brasil" \
    --homepage "https://github.com/SynkraAI/aios-core" \
    --source=. \
    --remote=origin \
    --push

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Repositório publicado com sucesso!"
    echo ""
    echo "🌐 URL: https://github.com/$OWNER/$REPO_NAME"
    echo ""
    echo "📋 Próximos passos:"
    echo "   1. Acesse: https://github.com/$OWNER/$REPO_NAME"
    echo "   2. Configure GitHub Pages (opcional)"
    echo "   3. Adicione topics/tags: aios, aios-squads, ai-agents"
    echo "   4. Convide contribuidores!"
else
    echo "❌ Falha ao criar repositório"
    exit 1
fi
