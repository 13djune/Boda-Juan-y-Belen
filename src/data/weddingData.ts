import { TimelineEvent, MenuItem } from '../types/wedding';

export const WEDDING_DATE = new Date('2027-07-17T20:30:00+02:00');

export const WEDDING_INFO = {
  couple: {
    groom: 'Juan',
    bride: 'Belén',
    fullName: 'Belén y Juan',
    tagline: 'Nos casamos frente al mar en Mazarrón',
    dateFormatted: 'Sábado 17 de julio de 2027',
    time: '20:30 h',
    venue: 'Faro Puerto de Mazarrón, Farero Santiago Acarreta Vicondoa',
    venueShort: 'Faro de Mazarrón',
    address: 'Calle Cuesta del Faro, 30860 Puerto de Mazarrón, Murcia, España',
    city: 'Puerto de Mazarrón, Murcia',
    contactEmail: 'belenchaconct@hotmail.com',
  },
  codes: {
    family: 'FAMILIA27',
    friends: 'AMIGOS27',
  },
  preWedding: {
    date: 'Viernes 16 de julio de 2027',
    dayFormatted: 'Viernes 16 de julio de 2027 a las 20:30 h',
    time: '20:30 h',
    title: 'Cena familiar del viernes 16 de julio',
    subtitle: 'Encuentro reservado para la familia en el Faro de Mazarrón la tarde previa a la boda.',
    dinnerTime: 'Viernes 16 de julio a las 20:30 h',
    location: 'Faro de Mazarrón',
    address: 'Calle Cuesta del Faro, 30860 Puerto de Mazarrón, Murcia',
    dressCode: 'No hace falta llevar chaqueta ni corbata; venid con ropa fresca y zapato cómodo.',
    description:
      'Cena familiar el viernes 16 a las 20:30 en el faro de Mazarrón. Nos reuniremos al atardecer frente al mar para cenar juntos, brindar con calma y dar comienzo al fin de semana en familia antes de la ceremonia del sábado.',
    menuHighlights:
      'Tapas marineras de la bahía, platos para compartir al centro, vinos de la tierra y sobremesa junto al mar.',
  },
  giftsHeartfelt: {
    title: 'Sobre los regalos',
    subtitle: 'Vuestra presencia en Mazarrón es lo más importante para nosotros.',
    description:
      'Para nosotros, el mejor regalo es teneros a nuestro lado riendo, brindando y bailando junto al mar. No queremos dinero ni transferencias bancarias: si os apetece tener un detalle con nosotros, nos hará ilusión cualquier cosa personal que nazca de vosotros.',
  },
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Faro+Puerto+de+Mazarr%C3%B3n+Farero+Santiago+Acarreta+Vicondoa,+C.+Cta.+del+Faro,+30860+Puerto+de+Mazarr%C3%B3n,+Murcia,+Espa%C3%B1a&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectLink:
    'https://maps.google.com/?q=Faro+Puerto+de+Mazarr%C3%B3n+Farero+Santiago+Acarreta+Vicondoa,+C.+Cta.+del+Faro,+30860+Puerto+de+Mazarr%C3%B3n,+Murcia,+Espa%C3%B1a',
  appleMapsDirectLink:
    'https://maps.apple.com/?q=Faro+Puerto+de+Mazarr%C3%B3n+Farero+Santiago+Acarreta+Vicondoa,+C.+Cta.+del+Faro,+30860+Puerto+de+Mazarr%C3%B3n,+Murcia,+Espa%C3%B1a',
  albumLink: 'https://photos.google.com/',
};

export const FAMILY_FRIDAY_TIMELINE_EVENT: TimelineEvent = {
  id: 't0-family',
  time: '20:30',
  dayLabel: 'Viernes 16 de julio',
  title: 'Cena familiar en el Faro de Mazarrón',
  description:
    'Cena familiar el viernes 16 a las 20:30 en el faro de Mazarrón. Encuentro reservado para la familia frente al mar para brindar y cenar juntos la noche anterior.',
  location: 'Faro de Mazarrón',
  iconName: 'utensils',
};

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 't1',
    time: '20:30',
    dayLabel: 'Sábado 17 de julio',
    title: 'Ceremonia de boda en el Faro de Mazarrón',
    description:
      'Boda el sábado 17 a las 20:30 en el faro de Mazarrón. Si no queréis perderos cosas, sed puntuales para empezar con la puesta de sol.',
    location: 'Mirador del Faro de Mazarrón',
    iconName: 'heart',
  },
  {
    id: 't2',
    time: '21:30',
    dayLabel: 'Sábado 17 de julio',
    title: 'Cóctel de bienvenida y aperitivos marineros',
    description:
      'Aperitivos de la bahía, jamón ibérico cortado al momento, bebidas frías y música en directo en las terrazas junto al acantilado.',
    location: 'Terrazas del Faro de Mazarrón',
    iconName: 'glass',
  },
  {
    id: 't3',
    time: '22:30',
    dayLabel: 'Sábado 17 de julio',
    title: 'Cena y banquete frente al mar',
    description:
      'Cena sentados bajo las estrellas con menú adaptado a todas las alergias e intolerancias alimentarias que nos indiquéis al confirmar.',
    location: 'Salón panorámico del Faro',
    iconName: 'utensils',
  },
  {
    id: 't4',
    time: '00:30',
    dayLabel: 'Madrugada del domingo',
    title: 'Baile de los novios, música y barra libre',
    description:
      'Abrimos el baile con música y copas hasta la madrugada. Se recomienda ir con zapato cómodo para disfrutar toda la noche.',
    location: 'Terraza exterior del Faro',
    iconName: 'music',
  },
  {
    id: 't5',
    time: '04:00',
    dayLabel: 'Madrugada del domingo',
    title: 'Recena de madrugada con chocolate y churros',
    description:
      'Churros recién hechos y chocolate caliente para despedir la celebración juntos frente a la costa de Mazarrón.',
    location: 'Faro de Mazarrón',
    iconName: 'heart',
  },
];

export const MENU_COCKTAIL: MenuItem[] = [
  {
    category: 'Cóctel de bienvenida',
    title: 'Gildas del Cantábrico y Mazarrón',
    description: 'Anchoa de costera, piparra suave, aceituna gordal y aceite de oliva virgen extra.',
  },
  {
    category: 'Cóctel de bienvenida',
    title: 'Mini tostas de almadraba',
    description: 'Hueva de mújol de la bahía con mojama de atún rojo y almendra marcona frita.',
  },
  {
    category: 'Cóctel de bienvenida',
    title: 'Croquetas melosas de gamba roja de Mazarrón',
    description: 'Bechamel suave elaborada con caldo concentrado de gamba roja fresca de la lonja.',
  },
  {
    category: 'Cóctel de bienvenida',
    title: 'Chupito de salmorejo de cerezas',
    description: 'Servido frío con crujiente de jamón ibérico y aceite de oliva virgen extra.',
  },
];

export const MENU_BANQUET: MenuItem[] = [
  {
    category: 'Entrante',
    title: 'Tartar de bogavante y aguacate con aliño cítrico',
    description: 'Acompañado de brotes tiernos, vinagreta de fruta de la pasión y tostas crujientes.',
  },
  {
    category: 'Pescado',
    title: 'Lubina salvaje a la espalda sobre verduras confitadas',
    description: 'Con salsa ligera de hinojo marino, patatas pequeñas al romero y aceite de pimentón murciano.',
  },
  {
    category: 'Sorbete intermedio',
    title: 'Sorbete de mandarina de la huerta al cava brut',
    description: 'Un descanso refrescante entre el pescado y el plato principal de carne.',
  },
  {
    category: 'Carne',
    title: 'Solomillo de ternera con reducción al vino de Jumilla',
    description: 'Con gratén de patata trufada, setas silvestres salteadas y espárragos verdes a la brasa.',
  },
  {
    category: 'Postre',
    title: 'Tarta nupcial de frambuesas silvestres y crema de maracuyá',
    description: 'Hojaldre fino caramelizado con crema ligera y helado artesano de turrón de Jijona.',
  },
  {
    category: 'Bodega',
    title: 'Selección de vinos de la tierra, cava y barra libre',
    description: 'Blanco verdejo D.O. Rueda, tinto crianza D.O. Jumilla, cava brut nature y combinados.',
  },
];
