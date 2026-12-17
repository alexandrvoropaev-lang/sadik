export interface PricingPlan {
  title: string;
  schedule: string;
  price: string;
  price2?: string;
  listTitle: string;
  description?: string;
  features: string[];
  color: string;
  textColor?: string;
  buttonHref: string;
  isSpecial?: boolean;
  featured?: boolean;
}

export const pricing = {
  title: 'Стоимость',
  perks: [
    'Скидка 10% на второго ребёнка',
    'Оплата материнским капиталом',
    'Скидка 15% на третьего ребёнка',
    'Налоговый вычет',
  ],
  plans: [
    {
      title: 'Адаптационная неделя',
      schedule: 'Время посещения — по согласованию',
      price: '7 000 ₽ / неделя',
      // price2: '4 000 ₽ / пробные полдня',
      listTitle: 'Первое знакомство с детским садиком!',
      description: 'Возможность познакомиться с воспитателями, атмосферой детского сада, распорядком дня и новыми друзьями.',
      features: [],
      color: '#1eb5f0',
      textColor: '#ffffff',
      buttonHref: '#',
    },
    {
      title: 'Адаптационный месяц',
      schedule: 'График посещения — индивидуальный',
      price: '25 000 ₽ / месяц',
      listTitle: 'Пробные посещения детского садика',
      description: 'Постепенное увеличение времени пребывания, внимание к эмоциональному состоянию малыша и поддержка педагогов.',
      features: [],
      color: '#1eb5f0',
      textColor: '#ffffff',
      buttonHref: '#',
    },
    {
      title: 'Полный день',
      schedule: 'Пн-Пт, 08:00–19:00',
      price: '35 000 ₽ / месяц',
      price2: 'ежемесячная оплата',
      listTitle: 'Полноценный день в садике ',
      description: 'Развивающие занятия, творчество, прогулки, свободная игра, отдых и полезное питание.',
      features: ['Пребывание с 8:00 до 20:00',],
      color: '#62f09d',
      textColor: '#333',
      buttonHref: '#',
      featured: true,
    },
   {
      title: 'Половина дня',
      schedule: 'Пн-Пт, 08:00–13:00',
      price: '27 000 ₽ / месяц',
      price2: 'ежемесячная оплата',
      listTitle: 'Группа неполного дня (утро/вечер)',
      description: 'Развивающие занятия, творчество, прогулки, свободная игра, отдых и полезное питание.',
      features: ['Пребывание с 8:00 до 13:00',],
      color: '#f062b4',
      textColor: '#ffffff',
      buttonHref: '#',
    },
  ] as PricingPlan[],
  extras: [
    { title: 'Вечерний час (с 20:00 до 21:00)', price: 'от 1200 ₽' },
    { title: 'Ночное пребывание с 20.00 до 08.00', price: '1 800 ₽' },
  ],
  extrasNote: '*Доступны для всех тарифов.',
};