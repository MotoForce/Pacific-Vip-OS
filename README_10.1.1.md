# Pacific VIP OS 10.1.1 — Mobile & Inventory Fix

## Correção visual
- Corrigida a identificação de versão: a tela Sobre e o console devem exibir 10.1.1, nunca 10.1.1.1.
- Ajustes de responsividade para viewport Android, textos longos, barra inferior e janelas.
- Badge de diagnóstico reposicionado no topo em dispositivos móveis para não cobrir os menus.
- Toasts e assistente reposicionados para respeitar a navegação inferior.

## Inventory
- `inventory.js` está na raiz do site e também em `modules/inventory.js`.
- O shell importa `./inventory.js` para evitar o caminho aninhado que falhou no GitHub Pages.
- Backend do Inventory continua separado no Supabase `piagfpnjiwpngbikkkfp`; não há migração nem exclusão de dados.

## Publicação
Publicar o pacote inteiro preservando a estrutura e a raiz `index.html` + `inventory.js`. Atualizar o cache PWA e testar em janela anônima.

## QA
QA estático executado no pacote. OAuth real, acesso autenticado, RLS, Storage, Android e desktop ainda precisam de homologação funcional.
