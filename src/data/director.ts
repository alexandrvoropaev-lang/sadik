import druzhba from '../assets/images/druzhba.jpg';
import tropinka from '../assets/images/tropinka.jpg';
import mokva from '../assets/images/mokva.jpg';


export const director = {
  quote: '"',
  name: 'ЕВГЕНИЯ ЗУБАХИНА',
  role: 'основатель сети детских садов «Под солнышком»',
  text: 'Сегодня «ПОД СОЛНЫШКОМ» жарко. Всем хватает тепла. А главные под солнцем — наши дети!',
  buttonText: 'Читать далее',
  buttonHref: 'javascript:void(0)',
  cardButtonText: 'Запись',
  cardLinkText: 'Подробнее',
  cards: [
    {
      title: '«ПОД СОЛНЫШКОМ» на Дружбе',
      address: 'Курск, пр-т Дружбы, д.34/1',
      hasPhoto: true,
      image: druzhba,
      href: 'javascript:void(0)',
      branch: 'Филиал на Дружбе',
    },
    {
      title: '«ПОД СОЛНЫШКОМ» на Тропинке',
      address: 'Курск, ул. Тропинка, д.20',
      hasPhoto: true,
      image: tropinka,
      href: 'javascript:void(0)',
      branch: 'Филиал на Тропинке',
    },
    {
      title: '«ПОД СОЛНЫШКОМ» в Мокве',
      address: '1-я Моква, 1-й Центральный пер, д.1',
      hasPhoto: true,
      image: mokva,
      href: 'javascript:void(0)',
      branch: 'Филиал в Мокве',
    },
  ],
};
