import type { ImageMetadata } from 'astro';
import hero1 from '../assets/images/hero_01.png';
import hero2 from '../assets/images/hero_02.png';
import hero3 from '../assets/images/hero_03.png';

interface Slide {
  kicker: string;
  titleStart: string;
  titleAccent: string;
  titleEnd: string;
  text: string;
  ctaText: string;
  ctaHref: string;
  imageAlt: string;
  image: ImageMetadata;
}

export const hero: { slides: Slide[] } = {
  slides: [
    {
      kicker: 'Сеть частных детских садов в Курске',
      titleStart: 'Частный детский сад ',
      titleAccent: '«Под солнышком»',
      titleEnd: ' - мир развития, игр и творчества',
      text: 'Приглашаем всех малышей от 1 года!',
      ctaText: 'Записаться',
      ctaHref: '#',
      imageAlt: 'Дети играют в детском саду «Под солнышком»',
      image: hero1,
    },
    {
      kicker: 'Развитие и интересный досуг',
      titleStart: 'Учимся ',
      titleAccent: 'играя:',
      titleEnd: ' занятия по интересам и бережная подготовка к школе.',
      text: 'Творческие мастерские, музыка, спорт и прогулки на свежем воздухе.',
      ctaText: 'Записаться',
      ctaHref: '#',
      imageAlt: 'Занятие с детьми',
      image: hero2,
    },
    {
      kicker: 'Забота и безопасность каждый день',
      titleStart: 'Малые группы, где ',
      titleAccent: 'каждый ребенок',
      titleEnd: ' окружен вниманием.',
      text: 'Своя охрана, видеонаблюдение, вкусное и полезное питание.',
      ctaText: 'Записаться',
      ctaHref: '#',
      imageAlt: 'Прогулка на площадке детского сада',
      image: hero3,
    },
  ],
};