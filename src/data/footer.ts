/**
 * ДАННЫЕ ПОДВАЛА
 * social — иконки соцсетей. Любой объект можно удалить или переставить местами.
 * Поле icon — полная SVG-разметка: вставляй свою, размер задаётся в Footer.astro (40×40).
 * Сейчас вместо ссылок заглушка javascript:void(0).
 */

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  /** путь к svg в папке public */
  iconSrc: string;
}

export const footer = {
  about: 'Сеть частных детских садов: развитие, забота и безопасность.',
  areas: 'Работаем в районах Курска: Тропинка, Северо-Запад, дер. 1-я Моква.',
  columns: [
    {
      title: 'Родителям:',
      links: [
        { label: 'Питание детей', href: 'javascript:void(0)' },
        { label: 'Стоимость', href: 'javascript:void(0)' },
        { label: 'Расписание', href: 'javascript:void(0)' },
          { label: 'Наши группы', href: 'javascript:void(0)' },
           { label: 'Полезные статьи', href: 'javascript:void(0)' },
      ],
    },
    {
      title: `\u00a0`,
      links: [
        { label: 'Руководство', href: 'javascript:void(0)' },
        { label: 'Пед. состав', href: 'javascript:void(0)' },
        { label: 'Наши занятия', href: 'javascript:void(0)' },
        { label: 'Фотогалерея', href: 'javascript:void(0)' },
        { label: 'Отзывы', href: 'javascript:void(0)' },
      ],
    },
  ],
  cta: {
    title: 'Адреса филиалов:',
    // text: 'Подберём группу и ответим на вопросы за один день.',
    label: 'Записаться',
    href: '#',
    branches: [
      'г. Курск, пр-кт Дружбы 34/1',
      'г. Курск, ул. Тропинка, 20',
      '1-я Моква, 1-й Центральный пер, д. 1',
    ],
  },
  social: [
    { id: 'max', label: 'Max', href: 'javascript:void(0)', iconSrc: '/icons/max.svg' },
    { id: 'vk', label: 'ВКонтакте', href: 'javascript:void(0)', iconSrc: '/icons/vk.svg' },
    { id: 'telegram', label: 'Telegram', href: 'javascript:void(0)', iconSrc: '/icons/telegram.svg' },
    { id: 'whatsapp', label: 'WhatsApp', href: 'javascript:void(0)', iconSrc: '/icons/whatsapp.svg' },
  ] as SocialLink[],
  legal: [
    { label: 'Политика конфиденциальности', href: 'javascript:void(0)' },
    { label: 'Договор оферты', href: 'javascript:void(0)' },
  ],
  copyright: '© 2026 «Под солнышком»',
};