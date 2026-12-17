import type { ImageMetadata } from 'astro';

// все картинки из src/assets/images — подхватываются автоматически
const images = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/*.{png,jpg,jpeg,webp,svg}',
  { eager: true }
);

function pick(name?: string): ImageMetadata | undefined {
  if (!name) return undefined;
  return images[`../assets/images/${name}`]?.default;
}

export interface FeatureItem {
  title: string;
  text: string;
  image?: ImageMetadata;
}

export const features = {
  kicker: 'ПОД СОЛНЫШКОМ',
  titleTop: 'Наша методика',
  titleBottom: 'работы',
  // titleAccent: 'OS',
  text: 'Методики работы с детьми и подготовку детей к общению с окружающим миром мы разрабатывали более 5-ти лет, с учетом запросов родителей и понимания, каким должен быть выпускник лучшего детского сада.',
  // большая картинка слева (колонка feature-media)
  media: pick('features-media.jpg'),
  items: [
        {
      title: 'Выбрать начало пути',
      text: 'Наша методика позволяет выявить способности ребенка к той или иной сфере.',
      image: pick('features03.png'),
    },
    {
      title: 'Английский в игровой форме',
      text: 'Мы обучаем английскому языку и поведению в нестандартных ситуациях.',
      image: pick('features01.png'),
    },
    {
      title: 'Сохранение исторической памяти',
      text: 'Нам и родителям важно, чтобы дети знали историю места, где они живут и растут.',
      image: pick('features02.png'),
    },
   {
      title: 'Общение с окружающим миром',
      text: 'Мы обучаем детей общению с миром взрослых: в магазине, на улице, на массовых мероприятиях.',
      image: pick('features07.png'),
    },
    {
      title: 'Забота о здоровье',
      text: 'Высокие требования к безопасности и гигиене - залог здоровья наших детей.',
      image: pick('features04.png'),
    },
    {
      title: 'Здоровая пища',
      text: 'Здоровье малышей зависит от питания. Мы сами отбираем продукты и следим за качеством.',
      image: pick('features05.png'),
    },
    {
      title: 'Дошкольная подготовка',
      text: 'После детского сада ребенок идет в школу с высоким уровнем подготовки',
      image: pick('features06.png'),
    },
 
    {
      title: 'Любовь к спорту и социальная адаптация',
      text: 'Благодаря нашим программам, попадая в незнакомый коллектив, ребенок сразу находит себе друзей.',
      image: pick('features08.png'),
    },
  ],
};