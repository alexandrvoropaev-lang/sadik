import type { ImageMetadata } from 'astro';
import uslugi1 from '../assets/images/uslugi1.jpg';
import uslugi2 from '../assets/images/uslugi2.jpg';
import uslugi3 from '../assets/images/uslugi3.jpg';
import uslugi4 from '../assets/images/uslugi4.jpg';
import uslugi5 from '../assets/images/uslugi5.jpg';
import uslugi6 from '../assets/images/uslugi6.jpg';
import uslugi7 from '../assets/images/uslugi7.jpg';
import uslugi8 from '../assets/images/uslugi8.jpg';

export interface UslugaCard {
  title: string;
  text: string;
  image: ImageMetadata;
  href: string;
}

export const uslugi = {
  title: 'Всестороннее развитие',
  lead: 'Дополнительные занятия входят в стоимость сада и проходят в первой половине дня, чтобы не сбивать режим.',
  buttonText: 'Подробнее',
  cards: [
    { title: 'Общее развитие', text: 'Комплексные занятия по возрастам', image: uslugi1, href: 'javascript:void(0)' },
    { title: 'Английский язык', text: 'Разговорный английский в игровой форме', image: uslugi2, href: 'javascript:void(0)' },
    { title: 'Психолог и логопед', text: 'Индивидуальные занятия с детьми', image: uslugi3, href: 'javascript:void(0)' },
    { title: 'Подготовка к школе', text: 'Чтение, счет и письмо для детей 5–7 лет', image: uslugi4, href: 'javascript:void(0)' },
    { title: 'Музыка', text: 'Занятия по вокалу и фортепиано', image: uslugi5, href: 'javascript:void(0)' },
    { title: 'Искусство', text: 'Художественное и эстетическое развитие', image: uslugi6, href: 'javascript:void(0)' },
    { title: 'Спорт', text: 'Развитие скорости, ловкости и выносливости', image: uslugi7, href: 'javascript:void(0)' },
    { title: 'Танцы', text: 'Координация, гибкость, сила и чувства ритма', image: uslugi8, href: 'javascript:void(0)' },
  ] as UslugaCard[],
};