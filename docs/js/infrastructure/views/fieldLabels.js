const FIELD_LABELS = {
  period: 'Período',
  expenses: 'Despesas',
  revenues: 'Receitas',
  result: 'Resultado',
  collection: 'Coleta',
  transshipment: 'Transbordo',
  sorting: 'Triagem',
  landfill: 'Aterro',
};

export function labelForKey(key) {
  return FIELD_LABELS[key] ?? key;
}
