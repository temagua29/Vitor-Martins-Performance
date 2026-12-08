export const config = {
  whatsapp: '', // DDI + DDD + número, somente dígitos.
  instagram: '',
  email: '',
  formation: 'A inserir',
  registration: 'A inserir',
  greeting: 'Olá! Gostaria de saber mais sobre a consultoria Vitor Martins Performance.',
  plans: [
    {
      id: 'mensal', name: 'Mensal', price: 149, months: 1, days: 30,
      features: ['Planejamento individualizado', 'Acompanhamento durante 30 dias', 'Suporte para dúvidas', 'Ajustes conforme condições do plano']
    },
    {
      id: 'trimestral', name: 'Trimestral', price: 397, months: 3, days: 90, featured: true,
      features: ['Planejamento individualizado', 'Acompanhamento durante 90 dias', 'Revisões periódicas', 'Monitoramento da evolução', 'Suporte para dúvidas']
    },
    {
      id: 'semestral', name: 'Semestral', price: 697, months: 6, days: 180,
      features: ['Planejamento individualizado', 'Acompanhamento durante 180 dias', 'Revisões periódicas', 'Monitoramento da evolução', 'Suporte conforme condições contratadas', 'Planejamento de longo prazo']
    }
  ]
};

export const formatPrice = (value, digits = 0) => new Intl.NumberFormat('pt-BR', {
  style: 'currency', currency: 'BRL', minimumFractionDigits: digits, maximumFractionDigits: digits
}).format(value);

export function contactLink(message) {
  return /^\d{10,15}$/.test(config.whatsapp)
    ? 'https://wa.me/' + config.whatsapp + '?text=' + encodeURIComponent(message)
    : null;
}

