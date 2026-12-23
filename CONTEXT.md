# Domain Glossary — monitor-tmrs

## Data Pipeline

- **ETL (Extract, Transform, Load)**: Python jobs that download public financial data, transform it, and output `docs/data/timeSeries.json`.
- **timeSeries.json**: The single output artifact of the ETL — a JSON array of period objects with `collection`, `transshipment`, `sorting`, `landfill`, and `revenues` fields.
- **Period**: A time bucket in the time series, identified by a Unix timestamp (`period` field).
- **Collection**: Expense subcategory for waste collection services (pt-BR: "Coleta"). Aggregates activities: "Manutenção dos Serviços de Coleta de Resíduos", "Manutenção e Aperfeiçoamento dos Serviços de Coleta de Resíduos Sólidos", and "Manutenção dos Serviços de Coleta Seletiva".
- **Transshipment**: Expense subcategory for waste transshipment services (pt-BR: "Transbordo"). Aggregates activities: "Recuperação do Transbordo Municipal" and "Aperfeiçoamento e Manutenção do Transbordo Municipal".
- **Sorting**: Expense subcategory for waste sorting services (pt-BR: "Triagem"). Aggregates activities: "Construção e manutenção da Unidade de Triagem de Lixo" and "Aperfeiçoamento e manutenção da Central Municipal de Triagem de Lixo".
- **Landfill**: Expense subcategory for sanitary landfill services (pt-BR: "Aterro"). Corresponds to activity: "Serviços de Aterro Sanitário".

## UI

- **Detail Expenses**: A UI toggle that switches between displaying aggregated expenses (`Despesas`) and the detailed breakdown (`Coleta`, `Transbordo`, `Triagem`, and `Aterro`). When unchecked, operations show `Receitas`, `Despesas`, and `Resultado`. When checked, they show `Receitas`, `Coleta`, `Transbordo`, `Triagem`, `Aterro`, and `Resultado`.

## Automation

- **Daily Update Workflow**: GitHub Actions workflow that runs the ETL at 00:01 BRT (03:01 UTC) daily and commits the result to `master`.
- **[skip ci]**: Marker in commit messages that prevents GitHub Actions from re-triggering workflows, breaking potential infinite loops.

## Branches

- **master**: Production branch; the daily workflow pushes data here.
- **dev**: Active development branch.
