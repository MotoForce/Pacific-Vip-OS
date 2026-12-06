# Pacific VIP OS 8.5 — Workspace Unificado

## Propósito
Consolidar o Pacific, TwoSix Suite e Nator Workspace em um único ambiente de trabalho, com um painel inicial orientado às tarefas do cliente, acesso rápido aos aplicativos e busca universal.

## Funcionalidades centrais
- Shell Pacific baseado na interface 8.0 Alpha 2: desktop, janelas, barra de tarefas, menu, configurações e assistente.
- TwoSix Suite e Nator Workspace incorporados ao catálogo do Pacific e abertos em janelas internas.
- Painel Inicial com atalhos, indicadores locais de tarefas/notas/arquivos e ações rápidas.
- Busca universal Ctrl+K / ⌘K para aplicativos, notas, tarefas e arquivos.
- Mensageiro, arquivos, notas, tarefas, Kanban, hábitos, cofre, terminal, calculadora, calendário e ferramentas existentes no shell.
- Ajustes de viewport e rolagem da tela de configuração em dispositivos móveis.
- Service worker versionado para shell e módulos locais.

## Instalação
Publique a pasta inteira em HTTPS. Não publique apenas o `index.html`. Preserve `modules/`, `core/`, `icons/`, `manifest.webmanifest` e `sw.js`. Para testes locais, use servidor HTTP; não abra via `file://`.

## Estado de integração
TwoSix e Nator são preservados como documentos HTML próprios e incorporados por iframe same-origin em janelas do Pacific. Isso oferece uma entrada e navegação unificadas, mas não funde automaticamente bancos locais, autenticação interna, preferências, arquivos ou dados de cada módulo. A consolidação completa dos dados exige projeto de APIs/migração, mapeamento de modelos e testes de regressão.

## Limites e segurança
- Iframes same-origin organizam a experiência; não são uma fronteira de isolamento entre módulos confiáveis.
- Não inserir service_role, segredos de IA ou credenciais OAuth no frontend.
- Não anunciar sincronização multi-dispositivo, licenciamento comercial robusto, E2EE, quotas ou IA híbrida operacional sem backend e testes.
- O painel inicial usa indicadores locais do Pacific e não representa consolidação de dados dos módulos externos.

## QA executado nesta distribuição
- Arquivos essenciais e módulos presentes.
- Registro dos módulos no catálogo e atalhos do desktop.
- Manifesto JSON válido.
- JavaScript inline do shell submetido a `node --check`.
- Service worker atualizado e cache versionado.
- Integridade do ZIP final verificada.

## QA pendente
- Testes visuais e funcionais em Android, iOS e desktop.
- Login/logout Google no domínio de produção.
- Teste individual de todas as funções TwoSix/Nator.
- Testes de persistência e migração de dados entre módulos.
- Revisão de segurança, acessibilidade, performance, LGPD e recuperação.
- Teste de integração Supabase, IA, licenças e pagamentos.


## Pacific VIP OS 8.6 — Google Login
- O mensageiro não utiliza mais autenticação por link de email.
- O acesso conectado utiliza Google OAuth pelo Supabase Auth.
- Consulte `docs/LOGIN_GOOGLE_8.6.md` para habilitar o provedor e configurar os callbacks.
- O provedor Google precisa ser habilitado no painel Supabase; a geração do ZIP não altera as configurações externas do projeto.
