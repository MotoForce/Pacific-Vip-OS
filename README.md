# Pacific VIP OS 8.0 Alpha 2

**Base independente:** Pacific VIP OS 7.3, preservado em arquivo separado.

## Implementado nesta Alpha
- PWA com cache de shell versionado como Alpha 2.
- Núcleo modular e diagnóstico herdados da Alpha 1.
- Migração automática do PIN legado para verificador PBKDF2-SHA256 (310.000 iterações e salt aleatório); o PIN em texto simples é removido do objeto salvo após migração.
- Compatibilidade de verificação com PIN legado se a migração não for possível; nesse caso, o sistema não declara que está protegido por hash.
- Magic Link bloqueia explicitamente contexto `content://`/`file://` e orienta usar HTTPS. Erros Supabase passam a mostrar detalhes e orientar SMTP/URL de retorno.
- Mensageiro preserva texto digitado em falha de envio, impede duplo envio e expõe erros de tabela, RLS e Realtime.
- Fluxo Gemini foi mantido sem alterações funcionais nesta etapa, conforme solicitação.

## Como publicar/testar
1. Extraia o ZIP para um repositório/pasta independente. Não substitua a 7.3.
2. Publique em GitHub Pages/HTTPS. Não teste Magic Link abrindo o HTML como `content://`.
3. No Supabase > Authentication > URL Configuration, configure Site URL e Redirect URLs com a URL HTTPS exata do Pacific.
4. Se o Magic Link ainda falhar na URL publicada, confira Authentication > SMTP Settings/Email Provider, limites de envio e templates; agora o app exibirá o erro retornado.
5. Faça login com duas contas em navegadores/dispositivos distintos; teste chat global, DM, recebimento e resposta.
6. Se aparecer erro de tabela, RLS ou Realtime, siga o detalhe mostrado. A migração de identidade 7.3 não substitui o esquema base do mensageiro.
7. Teste PIN antigo, PIN novo, PIN incorreto, cofre e reinicialização do navegador.

## Limitações que permanecem
- E2EE ainda não foi implementado; mensagens continuam dependendo da proteção de transporte e das políticas Supabase.
- Nenhum teste real foi executado contra o projeto Supabase do usuário nesta sessão; envio de e-mail, SMTP, RLS, tabelas, Realtime e duas contas continuam pendentes de validação em ambiente publicado.
- PBKDF2 protege o verificador do PIN em repouso, mas não transforma o PIN local em autenticação forte nem protege contra scripts maliciosos executados na página.
- O cofre legado mantém formato e compatibilidade anteriores; teste de descriptografia é obrigatório após migração.
- Gemini foi mantido intocado; não houve teste de chamada remota nesta sessão.
- Alpha 2 não é versão estável/comercial.


## Login Google (Alpha 2)
O Messenger agora oferece **Entrar com Google**, mantendo o Magic Link como alternativa. O OAuth retorna para a URL publicada do próprio aplicativo. Antes do teste, confirme no Supabase Authentication → URL Configuration → Redirect URLs a URL exata `https://motoforce.github.io/Pacific-Vip-OS/`. O callback OAuth cadastrado no Google Cloud permanece o callback do projeto Supabase.
