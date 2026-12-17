export interface ReviewItem {
  id: number;
  target: string[]; // Теперь это массив
  name: string;
  initial: string;
  platform: string; 
  dateIso: string; // НОВОЕ: Для сортировки (ГГГГ-ММ-ДД)
  text: string;
  rating: number;
  tags: string[];
}

export interface PlatformTab {
  id: string;
  label: string; 
  rating?: string;
  platformLogo?: string; 
  platformClass?: string; 
  avatarColor?: 'yellow' | 'peach' | 'red' | 'blue'; 
  url?: string; // ссылка на профиль клиники на этой платформе
}

export const platformsData: PlatformTab[] = [
{ id: 'all', label: 'Все отзывы' },
// Замени ссылки ниже на реальные URL твоих страниц!
{ id: 'yandex', label: 'Яндекс', rating: '5.0', platformLogo: '/icons/ya_maps.svg', avatarColor: 'yellow', url: 'https://yandex.ru/maps/org/detskiy_sad_pod_solnyshkom/1315166022/reviews' },
{ id: 'yandex-uslugi', label: 'Яндекс.Услуги', rating: '5.0', platformLogo: '/icons/ya_usl.svg', avatarColor: 'red', url: 'https://uslugi.yandex.ru/profile/VPoslednijPut-401248' },
{ id: 'yandex-biz', label: 'Яндекс.Бизнес', rating: '5.0', platformLogo: '/icons/ya_biz.svg', avatarColor: 'peach', url: 'https://yandex.ru/profile/1137528349/' },
{ id: '2gis', label: '2Gis', rating: '5.0', platformLogo: '/icons/2gis.svg', avatarColor: 'blue', url: 'https://2gis.ru/kursk/firm/70000001038494280/tab/reviews?add-review=true' },
{ id: 'zoon', label: 'Zoon', rating: '5.0', platformLogo: '/icons/zoon.svg', avatarColor: 'blue', url: 'https://zoon.ru/kursk/medical/klinika_vrachebnoj_kosmetologii_molekula/?add-review=true' },
{ id: 'prodoctorov', label: 'ПроДокторов', rating: '5.0', platformLogo: '/icons/prodoctorov.png', avatarColor: 'blue', url: 'https://prodoctorov.ru/kursk/lpu/68180-molekula/otzivi/#tab-content' },
{ id: 'flamp', label: 'Flamp', rating: '5.0', platformLogo: '/icons/flamp.svg', avatarColor: 'blue', url: 'https://kursk.flamp.ru/firm/molekula_ooo_klinika_vrachebnojj_kosmetologii-70000001038494280#reviews?add-review=true' },
{ id: 'yell', label: 'Yell', rating: '5.0', platformLogo: '/icons/yell.svg', avatarColor: 'blue', url: 'https://www.yell.ru/kursk/com/klinika-vrachebnoj-kosmetologii-molekula_13660453/reviews' },
{ id: 'google', label: 'Google', rating: '5.0', platformLogo: '/icons/go_maps.svg', avatarColor: 'peach', url: 'https://www.google.ru/maps/place/%D0%9F%D0%BE%D0%B4+%D0%A1%D0%BE%D0%BB%D0%BD%D1%8B%D1%88%D0%BA%D0%BE%D0%BC,+%D0%A7%D0%B0%D1%81%D1%82%D0%BD%D1%8B%D0%B9+%D0%B4%D0%B5%D1%82%D1%81%D0%BA%D0%B8%D0%B9+%D1%81%D0%B0%D0%B4/@51.7369532,35.8181497,11z/data=!4m12!1m2!2m1!1z0J_QvtC0INGB0L7Qu9C90YvRiNC60L7QvCDQutGD0YDRgdC6!3m8!1s0x412f0255f3f1a035:0xb4aba312c834790!8m2!3d51.7369532!4d36.1230203!9m1!1b1!15sCiTQn9C-0LQg0YHQvtC70L3Ri9GI0LrQvtC8INC60YPRgNGB0LqSAQxraW5kZXJnYXJ0ZW7gAQA!16s%2Fg%2F12qftsmtm?entry=ttu&g_ep=EgoyMDI1MDMyMy4wIKXMDSoASAFQAw%3D%3D' },
];

export const reviewsData: ReviewItem[] = [

// ЯНДЕКС
  {
    id: 1,
   target: ['home','otzyvy',],
    name: 'Сrazy Bat',
    initial: 'С',
    platform: 'google',
    dateIso: '2026-11-10',
    text: `Ходили в детский сад "Под солнышком" На пр-те Дружбы. Чудесный садик, в который мы с ребенком каждый день приходили с удовольствием. Воспитатель Лариса Юрьевна - не просто воспитатель, наш первый учитель, очень внимательный и отзывчивый. Много интересных занятий, и музыкальных, и физические нагрузки, и развлечений. Очень благодарна за время, которое провели здесь. Очень не хотелось уходить)`,
    rating: 5,
    tags: ['детский садик', 'занятия', 'воспитатели',]
  },
  {
    id: 2,
   target: ['home','otzyvy',],
    name: 'Helen',
    initial: 'Н',
    platform: 'google',
    dateIso: '2026-11-09',
    text: `Спасибо большое детскому саду "Под солнышком", быстро адаптировали ребенка, детей в группе мало и каждому уделяют индивидуальное внимание, воспитатель интересуется личными повадками и характером ребенка, старается чтобы нахождение в саду моей дочки было максимально приятным и спокойным, постоянно проходят дополнительные занятия и развивашки, всех детей задействуют в играх. Желаю саду процветания! Большое спасибо 💕`,
    rating: 5,
    tags: ['атмосфера', 'детский садик', 'занятия']
  },
  {
    id: 3,
    target: ['sumina'],
    name: 'Оксана Иванова',
    initial: 'О',
    platform: 'yandex',
    dateIso: '2026-05-29',
  text: `Прекрасный детский садик. Воспитатели замечательные. Различные занятия для детей. Видео наблюдение. Ребенок ходит с удовольствием. Пришли сюда когда сыну было 1,5 года (не ходил на горшок, спал с соской, сам плохо кушал) на горшок приучили ходить, от соски отлучили, и кушать сам стал. Мы довольны и счастливы вот уже ходим 3 года сюда.`,
    rating: 5,
    tags: ['атмосфера', 'отношение', 'воспитатели',]
  },
  {
    id: 4,
  target: ['home','otzyvy',],
    name: 'Мария',
    initial: 'М',
    platform: 'yandex',
    dateIso: '2025-12-10',
     text: `Замечательный детский сад. Воспитатели чуткие, добрые, вежливые и отзывчивые, сын ходит с большим удовольствием. Большое количество занятий, дети всесторонне развиваются. Нареканий нет.`,
    rating: 5,
    tags: ['детский садик', 'отношение', 'воспитатели',]
  },
  {
    id: 5,
    target: ['home','otzyvy',],
    name: 'Евгения К.',
    initial: 'Е',
    platform: 'yandex',
    dateIso: '2026-01-18',
     text: `Отличный детский сад. Дети довольны. Профессиональные воспитатели, чисто, насыщено по мероприятиям. Вкусно, полезно и разнообразно кормят. Скромная территория. Небольшая и мало деревьев. Одна веранда, одни качели, но игрушек много. Из минусов - ступеньки на вход в сад. Но это минусы только для маленьких детей и у меня из двое. Пока неудобно. Но может кому пригодится это наблюдение.`,
    rating: 5,
    tags: ['занятия', 'детский садик', 'отношение']
  },
  {
    id: 6,
    target: ['home','otzyvy',],
    name: 'Владочка',
    initial: 'В',
    platform: 'yandex',
    dateIso: '2026-03-05',
     text: `Хороший коллектив, дружелюбная атмосфера. Хочу выразить отдельную благодарность милейшиму администратору, за помощь с детками и воспитательнице группы бельчат, благодаря её труду и отдачи своему делу мы решились и отказались от вредных привычек !!`,
    rating: 5,
     tags: ['занятия', 'детский садик', 'отношение']
  },

  // 2ГИС
  {
    id: 7,
    target: ['home','otzyvy',],
    name: 'Алина Макеева',
    initial: 'А',
    platform: 'yandex',
    dateIso: '2026-04-22',
    text: `Наш любимый детский сад!🌸 Потрясающий коллектив , занятия . Мой ребенок в восторге. Ходили раньше в другой филиал , перешли на дружбу и очень довольны🙏🏽🤍`,
    rating: 5,
    tags: ['атмосфера', 'отношение', 'воспитатели',]
  },

    // НАПОПРАВКУ
  {
    id: 8,
    target: ['home','otzyvy',],
    name: 'Владимир',
    initial: 'В',
    platform: 'yandex',
    dateIso: '2026-06-11',
    text: `Оба сына ходили в этот садик. На мой взгляд это лучший частный садик в городе. Дети пол присмотром, всегда накормлены и ухожены. Ещё раз спасибо за всё!`,
    rating: 5,
     tags: ['атмосфера', 'детский садик', 'воспитатели',]
  },

   {
    id: 9,
    target: ['home','otzyvy',],
    name: 'Филипп М.',
    initial: 'Ф',
    platform: 'yandex',
    dateIso: '2026-07-30',
    text: `Наверное безальтернативный вариант частного детского сада в Курске. Куча кружков и занятий даже для самых малышей, небольшие группы, воспитатели на связи почти всегда, приятное оформление, комфортное общение со всеми сотрудниками. Иногда меняются воспитатели, но это не критично, все достаточно быстро находят общий язык с ребенком. Занятия могут варьироваться в зависимости от ребенка.`,
    rating: 5,
     tags: ['занятия', 'детский садик', 'отношение',]
  },

   {
    id: 10,
    target: ['home','otzyvy',],
    name: 'Липки',
    initial: 'Л',
    platform: 'yandex',
    dateIso: '2026-09-14',
    text: `Хотите отличное дошкольное образование? Человеческое отношение к Вам и вашему ребенку? Советую этот детский сад, это не реклама, это просто отзыв о хорошем заведении, о людях проффессионалах работающих в нем, о положительных эмоциях которые испытает ребенок в этом месте, советую!!!!`,
    rating: 5,
     tags: ['занятия', 'детский садик', 'воспитатели',]
  },

     {
    id: 11,
    target: ['home','otzyvy',],
    name: 'наталья',
    initial: 'Н',
    platform: 'yandex',
    dateIso: '2026-11-02',
    text: `Отзывчивые, добродушные воспитатели и нянечки, хорошее питание, интересные утренники ( небольшие группы, у каждого ребенка несколько выступлений), ребёнок доволен.`,
    rating: 5,
     tags: ['занятия', 'отношение', 'атмосфера',]
  },

   
];

// Функция сортировки: от новых к старым (по полю dateIso)
const sortByDate = (a: ReviewItem, b: ReviewItem) => new Date(b.dateIso).getTime() - new Date(a.dateIso).getTime();

// Экспортируем сразу отсортированные массивы ПО ДАТЕ
export const homeReviews = reviewsData.filter(r => r.target.includes('home')).sort(sortByDate);
export const otzyvyReviews = reviewsData.filter(r => r.target.includes('otzyvy')).sort(sortByDate);
export const suminaReviews = reviewsData.filter(r => r.target.includes('sumina')).sort(sortByDate);
export const allReviewsSorted = [...reviewsData].sort(sortByDate);