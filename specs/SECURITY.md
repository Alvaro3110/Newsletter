# SECURITY

- Escopos mínimos no `appsscript.json`: `spreadsheets`, `drive.readonly`,
  `gmail.send`, `script.external_request`. Escopo amplo exige ADR.
- Execução: `Execute as: Me` + `Access: Anyone within Porto domain` (interno).
- Segredos só em `PropertiesService.getScriptProperties()`.
- Validar todo input no servidor; sanitizar escrita em Sheet.
- LGPD: dados sintéticos em DEV; nenhum dado real de aluno/cliente em logs ou testes.
- Drive: compartilhar por ID, restrito ao domínio; nunca público.
