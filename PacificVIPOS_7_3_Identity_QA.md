# Pacific VIP OS 7.3 — QA de identidade

## Alterações
- Identidade pública: display_name + handle.
- Identidade privada: e-mail Magic Link.
- ID interno: Supabase Auth UUID.
- Descoberta de perfil: discoverable.
- Busca por handle/nome.
- UI de edição de perfil.

## Testes estáticos
- JavaScript: `node --check` PASS.
- Migração SQL: revisar e executar no projeto correto.
- Não é um teste de runtime do Supabase.

## Testes obrigatórios no ambiente
1. Conta A entra e cria perfil.
2. Conta A define display name e @handle válido.
3. Conta B entra e encontra A por @handle.
4. Conta B inicia DM com A.
5. A desativa discoverable; B não encontra A na busca.
6. A ainda consegue acessar/editar o próprio perfil.
7. Handles duplicados retornam mensagem amigável.
8. E-mail não aparece no perfil nem nos resultados da busca.
9. Recarregar a página mantém o perfil.
10. Testar RLS: usuário não pode editar perfil de outro usuário.

## Limite desta versão
A identidade/descoberta foi implementada; criptografia ponta a ponta ainda não foi implementada.
