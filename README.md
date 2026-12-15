# Pacific VIP OS 10.0 — Unified Platform

## Identidade
- Produto: Pacific VIP OS
- Release: 10.0.0-unified-platform
- Base técnica: pacote 9.1 Feature Recovery fornecido nesta conversa
- Projeto Supabase de referência no shell original: `xacuawtdrdqjoyxmkykg`
- Idioma: pt-BR

## O que esta entrega efetivamente faz
- Preserva o shell e os recursos existentes do pacote 9.1.
- Mantém os namespaces de dados locais `pv70:` e `pacific9:` sem migração destrutiva.
- Atualiza identidade de release, manifesto PWA e cache do Service Worker para 10.0.
- Introduz catálogo e contratos de módulos, mantendo explícito que os módulos ainda residem no shell legado.
- Organiza a estrutura de arquivos em `core/`, `modules/`, `assets/`, `supabase/` e `docs/`.
- Mantém os recursos nativos no mesmo produto; não abre TwoSix/Nator como aplicativos externos.

## Limites importantes
Esta é uma **consolidação de release e fundação modular**, não uma alegação de que todas as fases futuras foram integralmente implementadas. Sincronização cloud dos módulos recuperados, serviço de IA compartilhado, enforcement comercial centralizado e extração completa de cada módulo ainda não estão implementados/homologados. Não há migrações SQL nem Edge Functions fictícias neste pacote.

## Publicação
Hospede a pasta completa em HTTPS. Preserve a hierarquia de diretórios. Configure o provedor Google OAuth e URLs de redirecionamento no Supabase já utilizado pelo ambiente correto. Não publique chaves secretas no frontend.

## QA
Consulte `docs/QA_10.0.md`, `docs/ARCHITECTURE.md`, `docs/SECURITY.md` e `docs/RELEASE_HISTORY.md`.
