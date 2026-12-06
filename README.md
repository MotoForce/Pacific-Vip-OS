# Pacific VIP OS 8.2 — Integração real (base técnica)

Esta versão adiciona o primeiro scaffold de backend compartilhado: modelo multi-workspace, RLS, bucket privado, adaptador JS com reutilização do Google OAuth já configurado e gateway híbrido OpenAI/Gemini.

## Estrutura
- `index.html`: shell e módulos originais TwoSix/Nator.
- `modules/`: originais preservados sem migração destrutiva.
- `supabase/migrations/`: schema e políticas iniciais.
- `supabase/functions/pacific-ai/`: gateway de IA.
- `assets/js/pacific-core.js`: adaptador frontend.
- `docs/`: arquitetura, implementação e QA.
- `.env.example`: nomes de configuração sem credenciais.

## Atenção
O scaffold precisa ser revisado contra o projeto Supabase compartilhado antes de aplicar. A migration é aditiva, mas pode conflitar com objetos preexistentes. Não há deploy automático nem credenciais incluídas. Não colocar service role, OpenAI ou Gemini no navegador.

## Perfis V8.2
- Administrador inicial: onsite.limavirtual@gmail.com.
- Outras contas existentes e novas: demonstração.
- Painel administrativo consulta e altera perfis por RPC server-side com checagem de administrador e auditoria.
- A proteção por perfil no banco já foi aplicada ao projeto Supabase compartilhado. A limitação de cada ferramenta interna dos módulos ainda exige instrumentar os respectivos botões, comandos e APIs; até isso ser concluído, não considerar a demonstração como barreira comercial/DRM.


## Pacific VIP OS 8.3 — Commercial Beta
Esta distribuição adiciona uma página de planos e um catálogo de preços proposto.
Os checkouts estão intencionalmente desativados. A migration
`20261206040000_pacific_commercial_licensing_staged.sql` é apenas uma base
de desenho e NÃO foi aplicada ao Supabase. Leia `docs/MODELO_COMERCIAL_8.3.md`
e `docs/QA_COMERCIAL_8.3.md` antes de qualquer implantação.
