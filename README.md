# Portfólio — Isaque César Vereda

Portfólio profissional interativo desenvolvido para apresentar a trajetória, competências técnicas, atuação em consultoria (Oracle CX) e projetos no GitHub de **Isaque César Vereda**.

## Recursos incluídos
- **Identidade & Soft Skills:** Destaque para características pessoais (Sorridente, Objetivo, Determinado, Prestativo).
- **Atuação em Consultoria (NDA-Safe):** Seção dedicada à experiência multiempresa pela Infinity sem expor nomes confidenciais de clientes, com filtro por frente técnica (`Oracle CX / CRM`, `CPQ & Precificação`, `Integrações & Cloud`).
- **Integração automática com GitHub:** Busca ao vivo os repositórios públicos e avatar de `@isaquevereda` via GitHub REST API.
- **Bilíngue (PT-BR / EN):** Alternância instantânea de idioma com persistência no navegador.
- **Tema Escuro / Claro:** Alternância de tema com persistência em `localStorage`.
- **Exportar Currículo em PDF:** Botão **Imprimir / PDF** com estilos `@media print` otimizados.

## Como personalizar
1. **Foto de perfil:** O portfólio usa automaticamente a foto do GitHub (`https://github.com/isaquevereda.png`). Se quiser usar uma foto local, salve em `assets/perfil.jpg` e atualize o `src` da tag `<img id="gh-avatar">` no [index.html](index.html).
2. **Contato direto (E-mail / WhatsApp):** Adicione um botão na seção `#contato` do [index.html](index.html) caso deseje expor seu e-mail profissional.
3. **Clientes da Consultoria:** Caso tenha autorização para citar algum cliente específico da Infinity, edite os cards da seção `#consultoria` no [index.html](index.html) e suas traduções no [app.js](app.js).

## Como publicar gratuitamente
- **GitHub Pages:** Crie um repositório chamado `isaquevereda.github.io`, envie os arquivos (`index.html`, `styles.css`, `app.js`) e ative o GitHub Pages nas configurações do repositório.
- **Vercel / Netlify:** Basta conectar o repositório ou arrastar a pasta do projeto para publicar instantaneamente.
