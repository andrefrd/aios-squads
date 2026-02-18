# Guia de Contribuição

Obrigado por considerar contribuir com o aios-squads-brasil!

## Como Contribuir

### Reportando Bugs

- Use [GitHub Issues](../../issues)
- Descreva o problema detalhadamente
- Inclua passos para reproduzir

### Sugerindo Novas Squads

1. Abra uma [Issue](../../issues/new) com label `new-squad`
2. Descreva o propósito e domínio
3. Espere feedback da comunidade

### Enviando uma Squad

1. **Fork** o repositório
2. Crie uma branch: `git checkout -b feature/minha-squad`
3. Crie sua squad em `packages/minha-squad/`
4. Atualize o `registry.json`
5. Commit: `git commit -am 'Add: minha-squad'`
6. Push: `git push origin feature/minha-squad`
7. Abra um **Pull Request**

### Critérios de Aceitação

- [ ] Segue o formato TASK-FORMAT-SPEC-V1
- [ ] Possui `squad.yaml` ou `config.yaml` válido
- [ ] README.md com documentação clara
- [ ] Licença MIT (ou compatível)
- [ ] Não viola direitos autorais
- [ ] Passa na validação: `npm run validate`

## Desenvolvimento Local

```bash
# Clonar
https://github.com/aios-brasil/aios-squads-brasil.git
cd aios-squads-brasil

# Instalar dependências
npm install

# Validar squads
npm run validate
```

## Código de Conduta

Este projeto segue o [Código de Conduta do Synkra AIOS](https://github.com/SynkraAI/aios-core/blob/main/CODE_OF_CONDUCT.md).
