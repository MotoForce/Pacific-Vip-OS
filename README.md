# Pacific VIP OS 9.0 — Native Unified

## Objetivo
Um único produto e uma única interface Pacific. As funções selecionadas de produtividade do TwoSix e de organização/segurança do Nator foram reimplementadas como aplicativos nativos registrados no shell Pacific. Não há inicialização de TwoSix ou Nator como páginas ou aplicativos separados.

## Base e autenticação
- Base de código: shell Pacific 8.6 Google Login, mantendo a URL Supabase `https://xacuawtdrdqjoyxmkykg.supabase.co`.
- O fluxo Google OAuth continua sendo iniciado pelo shell Pacific e usa a sessão compartilhada do cliente Supabase.
- O ZIP não altera configurações externas do projeto Supabase, Google Cloud OAuth, redirect URLs, provedores ou políticas RLS.
- Nenhum segredo `service_role` ou segredo de IA deve ser publicado no frontend.

## Aplicativos nativos desta entrega
- Documentos: editor local com salvamento no navegador e exportação TXT/HTML.
- Planilhas: editor tabular CSV separado por ponto e vírgula, prévia, importação e exportação.
- Apresentações: editor simples de slides com salvamento e exportação JSON.
- Segurança: inventário de ativos e registro de incidentes locais com exportação JSON.
- Automações: catálogo de rotinas assistidas e exportação de backup local.
- Central de Aplicativos e painel inicial atualizados para abrir os aplicativos Pacific nativos.

## O que foi removido
- Registro `twosix-suite` e `nator-workspace`.
- Carregamento de `modules/twosix.html` e `modules/nator.html` por iframe.
- Os HTML autônomos desses dois módulos não são necessários para executar o Pacific 9.0.

## Limites importantes
Esta é uma integração nativa funcional inicial, não uma migração integral de todos os recursos originais. Recursos avançados do Nator (terminal, macros arbitrárias, automação de rede, BLE, resposta remota, projetor e ferramentas especializadas) não foram portados nesta entrega. Recursos TwoSix dependentes de APIs remotas/USB e outras integrações também não foram migrados. Os novos editores e inventário salvam localmente no navegador; ainda não sincronizam esses dados específicos com Supabase nem com outros dispositivos. A mensageria e demais funções já existentes no shell mantêm seu próprio estado e dependências originais.

## Instalação
Publique a pasta inteira em HTTPS, mantendo `core/`, `icons/`, `manifest.webmanifest`, `sw.js` e `index.html`. Não publique somente o HTML. Para teste local, utilize servidor HTTP/HTTPS, não `file://`.

## QA realizado nesta entrega
- Verificação de sintaxe do JavaScript inline com Node.js.
- Verificação de ausência dos registros e caminhos de iframe para `modules/twosix.html` e `modules/nator.html`.
- Verificação de JSON do manifesto.
- Verificação de integridade estrutural do ZIP.
- Testes de navegador real, Google OAuth no domínio de produção, políticas RLS, sincronização multi-dispositivo, acessibilidade e regressão visual ainda requerem homologação no ambiente publicado.
