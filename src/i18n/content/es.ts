/**
 * Textos del sitio en ESPAÑOL.
 *
 * Cada sección usa el mismo nombre que su campo en WordPress (hero_banner, text_reveal,
 * soy_leyla, ...) para que conectar el sitio a WordPress más adelante sea directo.
 * La versión en inglés está en ./en.ts y debe tener exactamente la misma forma.
 *
 * Los textos marcados con "Doc. transcreación" vienen del documento
 * "LEYLA RANGEL - Online Text_Transcreation_v1".
 */
export const es = {
  meta: {
    htmlLang: 'es',
    ogLocale: 'es_MX',
  },

  seo: {
    siteName: 'Leyla Rangel | Locutora Profesional & Directora de Doblaje',
    home: {
      title: 'Leyla Rangel | Locutora Profesional & Directora de Doblaje',
      description:
        'Voz oficial de marcas como Coppel, Disney y Marvel. Especialista en doblaje con más de 33 años de trayectoria. Dirección de doblaje para Ghibli y Dreamworks.',
      keywords: ['Leyla Rangel', 'locución comercial', 'doblaje', 'dirección de doblaje', 'voz institucional Coppel', 'Hermione Granger doblaje', 'Ahsoka Tano doblaje'],
    },
    about: {
      title: 'Sobre mí | Leyla Rangel',
      description: 'Actriz, doblajista y directora de doblaje con más de 33 años de trayectoria.',
    },
    thanks: {
      title: 'Gracias | Leyla Rangel',
      description: 'Gracias por tu mensaje.',
    },
    privacy: {
      title: 'Política de Privacidad | Leyla Rangel',
      description: 'Política de privacidad y tratamiento de datos del sitio de Leyla Rangel.',
    },
    stories: {
      title: 'Historias | Leyla Rangel',
      description: 'Reflexiones, vivencias y el viaje detrás del doblaje, la dirección y la locución.',
    },
  },

  language_switcher: {
    label: 'Cambiar idioma',
  },

  nav: {
    openMenu: 'Abrir menú',
    items: [
      { label: 'Inicio', href: 'home' },
      { label: 'Demos', href: '#demos' },
      { label: 'Doblaje', href: '#doblaje' },
      { label: 'Dirección', href: '#direccion' },
      { label: 'Comercial', href: '#comercial' },
      { label: 'Sobre mí', href: 'about' },
      // { label: 'Historias', href: 'stories' }, // oculto mientras no haya historias publicadas
    ],
    logoAnimationAlt: 'Leyla Rangel Animación',
  },

  hero_banner: {
    logoAlt: 'Leyla Rangel Logo',
    imageAlt: 'Leyla Rangel',
    titleLine1: 'VOICE',
    titleLine2: 'ARTIST',
    ctaText: 'Conóceme',
  },

  // Doc. transcreación, TEXTO 1
  text_reveal: {
    lines: ['Si alguna vez fuiste un niño', 'enamorado de las historias,', 'seguramente ya me has escuchado'],
  },

  // Doc. transcreación, TEXTO 2
  character_carousel: {
    revealTextLines: ['Porque desde hace más', 'de 33 años, he dado voz', 'en español, a personajes', 'que aún hoy guardas', 'en el corazón.'],
    characterAlt: 'Personaje',
  },

  // Doc. transcreación, TEXTO 3
  soy_leyla: {
    videoCredit:
      'Agradecemos a In Sync Post Estudio de Grabación por todas las facilidades para la realización de este video, Cdmx 2026.',
    tag: 'Sobre mí',
    title: 'SOY LEYLA RANGEL',
    paragraphs: [
      'He dado vida, a través de mi voz, a personajes icónicos del cine y la televisión.',
      'Siempre busco que mi trabajo reúna técnica, sensibilidad e interpretación para contar historias que trascienden y conecten con audiencias de distintas generaciones.',
      'Desde grandes producciones de <span class="o-soy-leyla__accent">Disney</span> hasta campañas publicitarias internacionales, mi voz ha formado parte de universos que acompañan, emocionan y permanecen en la memoria.',
    ],
    ctaText: 'Conoce más sobre mí',
  },

  brand_cloud: {
    title: 'Marcas que llevan mi doblaje',
  },

  audio_gallery: {
    playLabel: 'Reproducir',
    closeVideoLabel: 'Cerrar video',
    demos: [{ id: 'doblaje-gallery', title: 'DOBLAJE', category: 'Interpretación' }],
  },

  direction: {
    subtitle: 'Trayectoria Creativa',
    title: 'Dirección de Doblaje',
    description:
      'Liderando el arte de la interpretación vocal y la dirección artística en proyectos de animación de clase mundial para estudios legendarios como Studio Ghibli y Dreamworks.',
    works: [
      {
        title: 'El Niño y la Garza',
        studio: 'Studio Ghibli',
        year: '2024',
        award: 'Ganadora del Oscar a Mejor Cinta Animada',
        gif: '/img/el-nino-y-la-garza.gif',
        awardType: 'oscar-winner',
      },
      {
        title: 'Robot Salvaje',
        studio: 'Dreamworks Animation',
        year: '2024',
        award:
          'De Dreamworks, la película animada con más nominaciones a los "Globos de Oro" en la historia y contendiente principal en los premios Oscar 2025, con tres nominaciones incluyendo Mejor Película Animada.',
        gif: '/img/robot-salvaje.gif',
        awardType: 'oscar-nominee',
      },
      {
        title: 'La Tumba de las Luciérnagas',
        studio: 'Studio Ghibli',
        year: '1988',
        award: 'Una de las cintas más emblemáticas de Estudios Ghibli.',
        gif: '/img/luciernagas.gif',
        awardType: 'ghibli-classic',
      },
      {
        title: 'Memorias de un Caracol',
        studio: 'Snailspace / Adam Elliot',
        year: '2024',
        award: 'Otra de las películas animadas nominadas a los premios de la Academia en 2025.',
        gif: '/img/memorias-de-un-caracol.gif',
        awardType: 'oscar-nominee',
      },
    ],
  },

  comercial: {
    subtitle: 'Locución Comercial',
    titleLine1: 'La Voz que',
    titleLine2: 'Mueve Marcas',
    intro:
      'Con más de <strong>33 años</strong> conectando marcas con audiencias a través del poder de mi voz, llevo mis interpretaciones desde grandes corporativos hasta campañas globales. Para mí, la locución comercial es el arte de comunicar en segundos lo que una marca representa para siempre.',
    audioCategory: 'Voz Institucional',
    audioTitle: 'COMERCIAL',
    videoTitle: 'COMERCIAL (VIDEO)',
    playLabel: 'Reproducir',
    playVideoLabel: 'Reproducir Video',
    watchLabel: 'Ver',
    videoLabel: 'Video',
    brandsTitle: 'Marcas que llevan mi voz comercial',
  },

  testimonials_group: {
    title: 'La voz elegida por marcas que no temen destacar.',
    testimonials: [
      {
        quote:
          'Tengo la fortuna de trabajar con Leyla desde hace más de 10 años, y a lo largo de todo este tiempo, siempre ha superado mis expectativas en cualquier proyecto. Su profesionalismo es indudable, pero lo que realmente la distingue es la combinación de talento, atención al detalle y, principalmente, la sensibilidad que aporta en cada grabación. Sin importar la complejidad del texto, Leyla siempre tiene la mejor actitud, lo que hace las sesiones muy ligeras y efectivas. Definitivamente, una de las mejores actrices y locutoras de la industria.',
        title: 'Directora de Producción en Sound Map',
      },
      {
        quote:
          'Trabajar con Leyla es asegurar que cada detalle del proyecto será atendido con el mayor de los cuidados. Siempre tiene una propuesta creativa que sale de lo convencional y el entusiasmo que pone en todo momento sin duda contagia al equipo que trabajamos con ella.',
        title: 'Directora de Producción y Operaciones en New Art. New Art Group.',
      },
      {
        quote:
          'Trabajar con Leyla es una master class. Sea que te dirija, que actúe o cante, su nivel de precisión, compromiso y resultados es una experiencia siempre gratificante. Una rara combinación de talento, disciplina e inteligencia: de eso hay muy poco.',
        title: 'Actriz/Cantante/Directora Musical',
      },
      {
        quote:
          'Trabajar con Leyla Rangel es trabajar con una de las voces más bonitas de México y de latinoamérica. Para mí es una de las mejores actrices que tiene nuestro país.\nHay mucha riqueza en sus tonos.\nEs una actriz que entiende perfectamente lo que busco como director. Además es una excelente directora y locutora también.',
        title: 'Actor/ Locutor/Director de Doblaje',
      },
      {
        quote:
          'El nivel de talento, compromiso y profesionalismo de Leyla Rangel es de otro mundo. Un verdadero placer trabajar con ella todos los días',
        title: 'AD Publicidad (Coppel)',
      },
    ],
  },

  floats: {
    contactText: 'Contáctame',
  },

  contact_modal: {
    closeLabel: 'Cerrar modal',
    title: 'Hablemos',
    description: 'Déjame tus datos y me pondré en contacto contigo muy pronto.',
    nameLabel: 'Tu nombre',
    namePlaceholder: 'Ej. María Pérez',
    emailLabel: 'Tu email',
    emailPlaceholder: 'hola@tuempresa.com',
    companyLabel: 'Empresa a la que representas',
    companyPlaceholder: 'Nombre de tu empresa o estudio',
    messageLabel: 'Tu mensaje',
    messagePlaceholder: 'Cuéntame sobre tu proyecto...',
    termsPrefix: 'Acepto la',
    termsLink: 'política de tratamiento de datos',
    submitText: 'Enviar',
  },

  footer: {
    logoAlt: 'Leyla Rangel Logo',
    disclaimer:
      'Todos los logotipos, audio y video propiedad de las Marcas Registradas, aparecen por cortesía. Todos los derechos reservados. No se pretende bajo ninguna circunstancia lucrar con dicho material se muestra únicamente para denotar la fuente del producto que ofrece el titular de la página. que es Locución y Doblaje.<br />Todo el contenido multimedia presentado en este sitio web no tiene como objetivo lucrar con el mismo.',
    rights: 'Leyla Rangel. Todos los derechos reservados.',
    privacyLink: 'Política de Privacidad',
    developedBy: 'Desarrollado por',
  },

  about: {
    homeLinkLabel: 'Ir a Inicio',
    logoAlt: 'Leyla Rangel Logo',
    hero: {
      eyebrow: 'Sobre mí',
      title: 'YO SOY LEYLA RANGEL',
      taglineLine1: 'Actriz·Doblajista·Directora.',
      taglineLine2: 'Yo soy la voz detrás de las historias que marcaron tu vida.',
      imageAlt: 'Leyla Rangel',
    },
    // Galería (fotos provisionales: reemplazar los archivos en public/img/galeria/; admite 6 a 8 fotos)
    gallery: {
      label: 'Galería de fotos',
      openLabel: 'Ver foto',
      closeLabel: 'Cerrar',
      prevLabel: 'Foto anterior',
      nextLabel: 'Foto siguiente',
      items: [
        { src: '/img/galeria/galeria-01.jpg', alt: 'Retrato de Leyla Rangel' },
        { src: '/img/galeria/galeria-02.jpg', alt: 'Leyla Rangel cantando frente al micrófono' },
        { src: '/img/galeria/galeria-03.jpg', alt: 'Leyla Rangel sonriendo' },
        { src: '/img/galeria/galeria-04.jpg', alt: 'Leyla Rangel en el estudio de grabación' },
        { src: '/img/galeria/galeria-05.jpg', alt: 'Leyla Rangel sonriendo hacia arriba' },
        { src: '/img/galeria/galeria-06.jpg', alt: 'Leyla Rangel en sesión de fotos' },
      ],
    },
    // Doc. transcreación, TEXTO 4
    bio: [
      'Soy egresada de <strong>CasAzul</strong>, donde estudié la carrera de Actuación. En 2006 debuté con la Compañía Nacional de Teatro, interpretando el papel protagónico en <em>Susana y los Jóvenes</em>, de Jorge Ibargüengoitia.',
      'Cuento con cerca de <strong>38 años</strong> de experiencia en los medios audiovisuales y más de <strong>33 años</strong> dedicada al Doblaje y la Locución Comercial. En 2015 recibí el <strong>Premio Bravo</strong> como Mejor Actriz de Doblaje por mi interpretación de Ila (Emma Watson) en la película <em>Noé</em>.',
      'A lo largo de mi trayectoria he colaborado con importantes estudios y marcas internacionales como Disney, Pixar, DreamWorks, Studio Ghibli, Marvel, Warner, Sony, M&M’s, Mercedes-Benz, Coca-Cola, L’Oréal, AutoZone, Mattel, HBO y Netflix entre muchas otras.',
      'Actualmente soy la <strong class="o-sm-bio__accent">voz institucional de Coppel</strong>, una de las tiendas con mayor presencia en el país.',
      'En el doblaje al español latinoamericano he dado voz a personajes icónicos que han acompañado a distintas generaciones. Entre ellos se encuentran Ahsoka Tano, en <em>Star Wars</em>; Hermione Granger, en <em>Harry Potter</em>; Shuri, en <em>Pantera Negra</em>; Violeta Parr, en <em>Los Increíbles</em>; Astrid, en <em>Cómo entrenar a tu dragón</em>; Charlotte, en <em>La Princesa y el Sapo</em>; Gloria en <em>Barbie</em>; Raven, en <em>Es tan Raven</em> y <em>La Casa de Raven</em> y Kim, en <em>Kim Possible</em>, entre muchos más.',
      'Como Directora de Doblaje he tenido la oportunidad de dirigir distintas series, películas y videojuegos. Entre lo más destacado se encuentran títulos como: <em>El Niño y la Garza</em>, <em>La Tumba de las Luciérnagas</em> para Netflix, <em>Robot Salvaje</em> y <em>Memorias de un Caracol</em>.',
      'Desde 2020 he colaborado con <strong>Audible</strong> y <strong>Penguin Random House</strong> como Narradora de distintos títulos en sus versiones para audiolibro. En 2026 fui nominada a los Premios Penguin Audio en la categoría de Mejor Narración de Ficción Voz Femenina por mi trabajo en <em>Esos Huesos Bajo la Ceiba</em>.',
    ],
    stats: [
      { number: '38+', label: 'Años de trayectoria' },
      { number: '33+', label: 'Años en doblaje' },
      { number: '2006', label: 'Debut en teatro nacional' },
      { number: '4', label: 'Direcciones Ghibli / Dreamworks recientes' },
    ],
    characters: {
      titleLine: 'Personajes',
      titleSub: 'Icónicos',
      playLabel: 'Reproducir demo de',
      unavailableLabel: 'Demo no disponible',
      items: [
        { character: 'Hermione Granger', work: 'Harry Potter y el Misterio del Príncipe', audio: '/audio/Hermione.mp3' },
        { character: 'Ahsoka', work: 'El Libro de Boba Fett (Luke y Ahsoka)', audio: '/audio/Ahsoka.mp3' },
        { character: 'Charlotte LaBouff', work: 'La Princesa y el Sapo', audio: '/audio/La princesa y el sapo.mp3' },
        { character: 'Violeta Parr', work: 'Los Increíbles 2', audio: '/audio/Los-Increibles.mp3' },
        { character: 'Raven', work: 'Es tan Raven (Intro)', audio: '/audio/Raven.mp3' },
        { character: 'Kim', work: 'Kim Posible', audio: '/audio/Kim.mp3' },
        { character: 'Hazel Grace Lancaster', work: 'Bajo la Misma Estrella', audio: '/audio/Hazel.mp3' },
        { character: 'Entrapta', work: 'She-Ra y las Princesas del Poder', audio: '/audio/Entrapta.mp3' },
        { character: 'Luan Loud', work: 'La Casa Loud', audio: '/audio/Luan.mp3' },
        { character: 'Sweetie Belle', work: 'My Little Pony', audio: '/audio/Sweetie.mp3' },
      ],
    },
    direction: {
      titleLine: 'Dirección',
      titleSub: 'Doblaje Animación',
      films: [
        {
          title: 'El Niño y la Garza',
          studio: 'Ghibli',
          year: '2023',
          note: 'Yo dirigí la versión española, ganadora del Oscar a Mejor Cinta Animada.',
          badge: 'OSCAR',
        },
        {
          title: 'Robot Salvaje',
          studio: 'Dreamworks',
          year: '2024',
          note: 'Yo dirigí la versión española; la película animada con más nominaciones a los Globos de Oro y nominada al Oscar 2025 incluyendo Mejor Película Animada.',
          badge: 'OSCAR NOM',
        },
        {
          title: 'La Tumba de las Luciérnagas',
          studio: 'Ghibli · Netflix',
          year: '2024',
          note: 'Yo dirigí la versión española de esta cinta emblemática de Ghibli, disponible en Netflix.',
        },
        {
          title: 'Memorias de un Caracol',
          studio: 'Adam Elliot',
          year: '2025',
          note: 'Yo dirigí la versión española, nominada a los premios de la Academia en 2025.',
          badge: 'OSCAR NOM',
        },
      ],
    },
    brands: {
      titleLine: 'Marcas que',
      titleSub: 'llevan mi doblaje',
    },
    backButtonText: '← Volver al inicio',
  },

  gracias: {
    title: '¡Gracias por tu mensaje!',
    description:
      'He recibido tu información y me pondré en contacto contigo lo más pronto posible para conversar sobre tu proyecto.',
    backButtonText: 'Volver al inicio',
  },

  privacy: {
    title: 'Política de Privacidad',
    updated: 'Última actualización: Agosto de 2026',
    sections: [
      {
        heading: '1. Información que recopilamos',
        body: '<p>En el sitio web de Leyla Rangel, respetamos tu privacidad. Solo recopilamos los datos personales que nos proporcionas voluntariamente al ponerte en contacto con nosotros a través de nuestros formularios o correos electrónicos (tales como nombre, correo electrónico y mensaje).</p>',
      },
      {
        heading: '2. Uso de la información',
        body: '<p>Los datos que compartes con nosotros son utilizados exclusivamente para:</p><ul><li>Responder a tus consultas o solicitudes de cotización.</li><li>Enviarte información relevante sobre proyectos de locución, doblaje o dirección.</li><li>Mejorar la experiencia de usuario en nuestro sitio web.</li></ul>',
      },
      {
        heading: '3. Protección de tus datos',
        body: '<p>Implementamos medidas de seguridad administrativas y técnicas para proteger tus datos personales contra accesos no autorizados, pérdida o alteración. No vendemos, alquilamos ni compartimos tu información con terceros, excepto cuando sea estrictamente requerido por la ley.</p>',
      },
      {
        heading: '4. Tus derechos',
        body: '<p>Tienes derecho a conocer qué datos personales tenemos de ti, para qué los utilizamos y las condiciones del uso que les damos (Acceso). Asimismo, es tu derecho solicitar la corrección de tu información personal en caso de que esté desactualizada, sea inexacta o incompleta (Rectificación); que la eliminemos de nuestros registros (Cancelación); así como oponerte al uso de tus datos personales para fines específicos (Oposición). Estos derechos se conocen como derechos ARCO.</p>',
      },
      {
        heading: '5. Cambios a esta política',
        body: '<p>Nos reservamos el derecho de efectuar en cualquier momento modificaciones o actualizaciones a la presente política de privacidad, para la atención de novedades legislativas o políticas internas. Estas modificaciones estarán disponibles al público a través de esta misma página.</p>',
      },
      {
        heading: '6. Contacto',
        body: '<p>Si deseas ejercer tus derechos ARCO o tienes alguna pregunta sobre esta política de tratamiento de datos, puedes contactarnos en cualquier momento a través de la sección de contacto de este sitio web.</p>',
      },
    ],
  },
};

export type SiteContent = typeof es;
