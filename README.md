# Apresentação do Projeto — Acetech Embalagens

Sistema Casa de Tintas e Operação de Impressão. Desenvolvido por Henrique Pereira Lima (Colorista).

## Como publicar no GitHub Pages

> **Por que o site fica em branco?** O `index.html` da raiz é o código-fonte e chama `/src/main.tsx`, que o navegador não executa. O GitHub Pages precisa servir o arquivo **gerado pelo build**. Escolha uma das opções abaixo.

### Opção 1 — Mais fácil (sem instalar nada)

A pasta `docs/` já contém o site pronto (`docs/index.html`).

1. Envie todo o projeto para o repositório no GitHub.
2. Vá em **Settings → Pages**.
3. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
4. Em **Branch**, escolha `main` e a pasta **`/docs`**. Clique em **Save**.
5. Aguarde 1 a 2 minutos. O link aparece no topo da mesma página.

### Opção 2 — Automática (GitHub Actions)

O arquivo `.github/workflows/deploy.yml` gera o site a cada envio.

1. Envie o projeto para o GitHub (inclua a pasta oculta `.github`).
2. Vá em **Settings → Pages → Source** e escolha **GitHub Actions**.
3. Abra a aba **Actions** e confirme que "Publicar no GitHub Pages" terminou com ✅.

### Opção 3 — Só o arquivo pronto

O build gera **um único arquivo**: `dist/index.html` (ou `docs/index.html`).
Crie um repositório novo, envie **apenas esse arquivo** com o nome `index.html` na raiz e ative o Pages em `main` / `/ (root)`.
O mesmo arquivo também funciona com duplo clique no computador ou em qualquer hospedagem.

## Rodar no computador

```bash
npm install
npm run dev      # modo desenvolvimento
npm run build    # gera dist/index.html
```

Depois de qualquer alteração, rode `npm run build` e copie `dist/index.html` para `docs/index.html` se usar a Opção 1.

## Navegação da apresentação

← → (ou PageUp / PageDown) mudam de slide · Home / End vão ao primeiro e ao último · botão **Sumário** abre a lista de slides.
