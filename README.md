# Pacific VIP OS 10.1 — Unified Platform + Pacific Inventory

## Entrega
Versão 10.1 integra o Inventário Digital Lima Virtual como módulo nativo em janela do Pacific, sem iframe e sem abrir um segundo aplicativo. O módulo reutiliza a interface e o contrato backend presentes no pacote do Inventário fornecido.

## Pacific Inventory
- UI de inventário com busca, filtros e indicadores.
- Cadastro/edição e gestão de softwares.
- Arquivos, versões e histórico.
- Upload e download pelo contrato `inventory-api`.
- Arquivamento, exclusão para Lixeira, restauração e exclusão permanente.
- Retenção de 30 dias conforme a implementação documentada.
- Backend próprio preservado: Supabase `piagfpnjiwpngbikkkfp`, Edge Function `inventory-api` versão 6.
- Acesso por conta e regras de licença permanecem delegados ao backend existente.

## Preservação de dados
Nenhum dado foi copiado, movido, renomeado ou apagado. O Pacific Inventory acessa o mesmo backend e os mesmos registros do Inventário anterior. A referência Supabase do shell principal Pacific continua separada (`xacuawtdrdqjoyxmkykg`). Não misturar os dois projetos.

## Limites e homologação
O README da implementação Inventário V3.0 informa que testes autenticados com duas contas, upload/download real, restauração, retenção de 30 dias e exclusão permanente ainda precisavam ser concluídos. A integração nativa não substitui esses testes. A versão 10.1 é candidata à homologação, não certificada para produção.
