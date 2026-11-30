import type { SiteContent } from './es';

/**
 * Site copy in ENGLISH. Same shape as ./es.ts.
 *
 * Texts marked "Transcreation doc" come from
 * "LEYLA RANGEL - Online Text_Transcreation_v1" (Option 1).
 * Everything else was translated for the site and is pending review.
 */
export const en: SiteContent = {
  meta: {
    htmlLang: 'en',
    ogLocale: 'en_US',
  },

  seo: {
    siteName: 'Leyla Rangel | Voice Actress & Dubbing Director',
    home: {
      title: 'Leyla Rangel | Voice Actress & Dubbing Director',
      description:
        'Brand voice for Coppel, Disney and Marvel. Latin American Spanish dubbing specialist with more than 33 years of experience. Dubbing director for Ghibli and DreamWorks.',
      keywords: ['Leyla Rangel', 'Spanish voice actress', 'Latin American Spanish dubbing', 'dubbing director', 'commercial voice-over', 'Hermione Granger Spanish voice', 'Ahsoka Tano Spanish voice'],
    },
    about: {
      title: 'About me | Leyla Rangel',
      description: 'Actress, voice actress and dubbing director with more than 33 years of experience.',
    },
    thanks: {
      title: 'Thank you | Leyla Rangel',
      description: 'Thank you for your message.',
    },
    privacy: {
      title: 'Privacy Policy | Leyla Rangel',
      description: 'Privacy and data policy for the Leyla Rangel website.',
    },
    stories: {
      title: 'Stories | Leyla Rangel',
      description: 'Reflections and stories behind dubbing, directing and voice-over.',
    },
  },

  language_switcher: {
    label: 'Change language',
  },

  nav: {
    openMenu: 'Open menu',
    items: [
      { label: 'Home', href: 'home' },
      { label: 'Demos', href: '#demos' },
      { label: 'Dubbing', href: '#doblaje' },
      { label: 'Directing', href: '#direccion' },
      { label: 'Commercial', href: '#comercial' },
      { label: 'About me', href: 'about' },
      // "Historias" only exists in Spanish for now, so it is left out of the English menu.
    ],
    logoAnimationAlt: 'Leyla Rangel Animation',
  },

  hero_banner: {
    logoAlt: 'Leyla Rangel Logo',
    imageAlt: 'Leyla Rangel',
    titleLine1: 'VOICE',
    titleLine2: 'ARTIST',
    ctaText: 'Meet me',
  },

  // Transcreation doc, TEXT 1
  text_reveal: {
    lines: ['If you ever fell in love', 'with stories as a kid, chances are', "you've already heard my voice."],
  },

  // Transcreation doc, TEXT 2
  character_carousel: {
    revealTextLines: [
      'Want to know why?',
      'Because for more than',
      "33 years, I've given",
      'voices to characters',
      'in Spanish you still carry',
      'in your heart and',
      'never let go of.',
    ],
    characterAlt: 'Character',
  },

  // Transcreation doc, TEXT 3
  soy_leyla: {
    videoCredit:
      'Special thanks to In Sync Post Recording Studio for all their support in making this video, Mexico City 2026.',
    tag: 'About me',
    title: "I'M LEYLA RANGEL",
    paragraphs: [
      "Over the years, I've brought some familiar faces to life, on the big and small screens—characters who feel like old friends.",
      "Technique, heart, and craft: that's what I bring to every story, so it can connect with audiences of every age.",
      'From big <span class="o-soy-leyla__accent">Disney</span> productions to global ad campaigns, my voice has been part of worlds that keep you company, move you, and stay with you long after.',
    ],
    ctaText: 'More about me',
  },

  brand_cloud: {
    title: 'Brands that carry my dubbing work',
  },

  audio_gallery: {
    playLabel: 'Play',
    closeVideoLabel: 'Close video',
    demos: [{ id: 'doblaje-gallery', title: 'DUBBING', category: 'Performance' }],
  },

  direction: {
    subtitle: 'Creative Journey',
    title: 'Dubbing Direction',
    description:
      'Leading the art of vocal performance and artistic direction on world-class animated projects for legendary studios like Studio Ghibli and DreamWorks.',
    works: [
      {
        title: 'The Boy and the Heron',
        studio: 'Studio Ghibli',
        year: '2024',
        award: 'Winner of the Oscar for Best Animated Feature',
        gif: '/img/el-nino-y-la-garza.gif',
        awardType: 'oscar-winner',
      },
      {
        title: 'The Wild Robot',
        studio: 'Dreamworks Animation',
        year: '2024',
        award:
          "DreamWorks' most Golden Globe-nominated animated film in history and a top contender at the 2025 Oscars, with three nominations including Best Animated Feature.",
        gif: '/img/robot-salvaje.gif',
        awardType: 'oscar-nominee',
      },
      {
        title: 'Grave of the Fireflies',
        studio: 'Studio Ghibli',
        year: '1988',
        award: "One of Studio Ghibli's most iconic films.",
        gif: '/img/luciernagas.gif',
        awardType: 'ghibli-classic',
      },
      {
        title: 'Memoir of a Snail',
        studio: 'Snailspace / Adam Elliot',
        year: '2024',
        award: 'Another animated feature nominated at the 2025 Academy Awards.',
        gif: '/img/memorias-de-un-caracol.gif',
        awardType: 'oscar-nominee',
      },
    ],
  },

  comercial: {
    subtitle: 'Commercial Voice-Over',
    titleLine1: 'The Voice that',
    titleLine2: 'Moves Brands',
    intro:
      "For more than <strong>33 years</strong> I've connected brands with audiences through the power of my voice, from major corporations to global campaigns. To me, commercial voice-over is the art of saying in seconds what a brand stands for forever.",
    audioCategory: 'Brand Voice',
    audioTitle: 'COMMERCIAL',
    videoTitle: 'COMMERCIAL (VIDEO)',
    playLabel: 'Play',
    playVideoLabel: 'Play video',
    watchLabel: 'Watch',
    videoLabel: 'Video',
    brandsTitle: 'Brands that carry my commercial voice',
  },

  testimonials_group: {
    title: "The voice chosen by brands that aren't afraid to stand out.",
    testimonials: [
      {
        quote:
          "I've been lucky enough to work with Leyla for more than 10 years, and in all that time she has always exceeded my expectations on every project. Her professionalism is beyond doubt, but what really sets her apart is the combination of talent, attention to detail and, above all, the sensitivity she brings to every recording. No matter how complex the script, Leyla always has the best attitude, which makes sessions easygoing and effective. Without a doubt, one of the best actresses and voice-over artists in the industry.",
        title: 'Head of Production at Sound Map',
      },
      {
        quote:
          'Working with Leyla means knowing every detail of the project will be handled with the greatest care. She always brings a creative proposal that goes beyond the conventional, and her constant enthusiasm is contagious for the whole team working with her.',
        title: 'Head of Production and Operations at New Art. New Art Group.',
      },
      {
        quote:
          "Working with Leyla is a master class. Whether she's directing you, acting or singing, her precision, commitment and results make it a rewarding experience every time. A rare combination of talent, discipline and intelligence: there's very little of that out there.",
        title: 'Actress/Singer/Musical Director',
      },
      {
        quote:
          "Working with Leyla Rangel means working with one of the most beautiful voices in Mexico and Latin America. To me, she is one of the best actresses our country has.\nThere's so much richness in her tones.\nShe's an actress who understands exactly what I'm looking for as a director. She's also an excellent director and voice-over artist.",
        title: 'Actor/ Voice-over Artist/Dubbing Director',
      },
      {
        quote:
          "Leyla Rangel's level of talent, commitment and professionalism is out of this world. A true pleasure to work with her every day",
        title: 'Advertising AD (Coppel)',
      },
    ],
  },

  floats: {
    contactText: 'Contact me',
  },

  contact_modal: {
    closeLabel: 'Close',
    title: "Let's talk",
    description: "Leave me your details and I'll get back to you very soon.",
    nameLabel: 'Your name',
    namePlaceholder: 'e.g. Mary Smith',
    emailLabel: 'Your email',
    emailPlaceholder: 'hello@yourcompany.com',
    companyLabel: 'Company you represent',
    companyPlaceholder: 'Your company or studio name',
    messageLabel: 'Your message',
    messagePlaceholder: 'Tell me about your project...',
    termsPrefix: 'I accept the',
    termsLink: 'data privacy policy',
    submitText: 'Send',
  },

  footer: {
    logoAlt: 'Leyla Rangel Logo',
    disclaimer:
      'All logos, audio and video are the property of their respective trademark owners and appear courtesy of them. All rights reserved. This material is not intended for profit under any circumstances; it is shown only to identify the source of the service offered by the owner of this site: voice-over and dubbing.<br />None of the multimedia content on this website is intended for profit.',
    rights: 'Leyla Rangel. All rights reserved.',
    privacyLink: 'Privacy Policy',
    developedBy: 'Developed by',
  },

  about: {
    homeLinkLabel: 'Go to Home',
    logoAlt: 'Leyla Rangel Logo',
    hero: {
      eyebrow: 'About me',
      title: "I'M LEYLA RANGEL",
      taglineLine1: 'Actress·Voice Actress·Director.',
      taglineLine2: "I'm the voice behind the stories that shaped your life.",
      imageAlt: 'Leyla Rangel',
    },
    // Gallery (final photos in public/img/galeria/, landscape 16:9)
    gallery: {
      label: 'Photo gallery',
      openLabel: 'View photo',
      closeLabel: 'Close',
      prevLabel: 'Previous photo',
      nextLabel: 'Next photo',
      items: [
        { src: '/img/galeria/galeria-01.jpg', alt: 'Portrait of Leyla Rangel' },
        { src: '/img/galeria/galeria-02.jpg', alt: 'Leyla Rangel looking into the camera' },
        { src: '/img/galeria/galeria-03.jpg', alt: 'Leyla Rangel portrait' },
        { src: '/img/galeria/galeria-04.jpg', alt: 'Leyla Rangel wearing headphones in the recording studio' },
        { src: '/img/galeria/galeria-05.jpg', alt: 'Leyla Rangel smiling at the microphone' },
        { src: '/img/galeria/galeria-06.jpg', alt: 'Leyla Rangel recording in the booth' },
      ],
    },
    // Transcreation doc, TEXT 4
    bio: [
      'Trained in Performing Arts at <strong>CasAzul</strong>, I went pro in 2006, starring as the lead role in the play <em>Susana y los Jóvenes</em> by Jorge Ibargüengoitia, with the National Theatre Company (Mexico).',
      'After <strong>38 years</strong> in film and media (<strong>33-plus</strong> of them in dubbing and commercial voice-over), I’ve built a career on bringing characters and brands to life. One of them, Ila (Emma Watson), even won me an award: the <strong>Bravo Award</strong> for Best Dubbing Performance by an Actress, in 2015, for <em>Noah</em>.',
      'Over the course of my career I’ve worked with major studios, agencies and international brands such as Disney, Pixar, DreamWorks, Studio Ghibli, Marvel, Warner, Sony, M&M’s, Mercedes-Benz, Coca-Cola, L’Oréal, AutoZone, Mattel, HBO and Netflix among others.',
      'I’m currently the <strong class="o-sm-bio__accent">brand voice for Coppel</strong>, one of the largest retail chains in Mexico.',
      'In Latin American Spanish dubbing, I’ve voiced characters that generations of viewers have grown up loving. They include: Ahsoka Tano (<em>Star Wars</em>), Hermione Granger (<em>Harry Potter</em>), Shuri (<em>Black Panther</em>), Violeta Parr (<em>The Incredibles</em>), Astrid (<em>How to Train Your Dragon</em>), Charlotte (<em>The Princess and the Frog</em>), Gloria (<em>Barbie</em>), Raven (<em>That’s So Raven / Raven’s Home</em>) and Kim (<em>Kim Possible</em>), amongst others.',
      'I’ve also had the chance to work behind the glass as a dubbing director, guiding series, movies, and video games through the dubbing process. A few standouts: Miyazaki’s <em>The Boy and the Heron</em>, <em>Grave of the Fireflies</em> (Netflix), <em>The Wild Robot</em> and <em>Memoir of a Snail</em>.',
      'Audiobooks have been a big part of my work since 2020, narrating titles for <strong>Audible</strong> and <strong>Penguin Random House</strong>. In 2026, I was honored with a nomination for the Penguin Audio Awards in Best Fiction Narration, Female Voice, for <em>Esos Huesos Bajo la Ceiba</em>.',
    ],
    stats: [
      { number: '38+', label: 'Years of experience' },
      { number: '33+', label: 'Years in dubbing' },
      { number: '2006', label: 'National theatre debut' },
      { number: '4', label: 'Recent Ghibli / DreamWorks directing credits' },
    ],
    characters: {
      titleLine: 'Iconic',
      titleSub: 'Characters',
      playLabel: 'Play demo of',
      unavailableLabel: 'Demo not available',
      items: [
        { character: 'Hermione Granger', work: 'Harry Potter and the Half-Blood Prince', audio: '/audio/hermione.mp3' },
        { character: 'Ahsoka', work: 'The Book of Boba Fett (Luke & Ahsoka)', audio: '/audio/ahsoka.mp3' },
        { character: 'Charlotte LaBouff', work: 'The Princess and the Frog', audio: '/audio/charlotte-labouff.mp3' },
        { character: 'Violeta Parr', work: 'Incredibles 2', audio: '/audio/violeta-parr.mp3' },
        { character: 'Raven', work: "That's So Raven (Intro)", audio: '/audio/raven.mp3' },
        { character: 'Kim', work: 'Kim Possible', audio: '/audio/kim.mp3' },
        { character: 'Hazel Grace Lancaster', work: 'The Fault in Our Stars', audio: '/audio/hazel.mp3' },
        { character: 'Entrapta', work: 'She-Ra and the Princesses of Power', audio: '/audio/entrapta.mp3' },
        { character: 'Luan Loud', work: 'The Loud House', audio: '/audio/luan-loud.mp3' },
        { character: 'Sweetie Belle', work: 'My Little Pony', audio: '/audio/sweetie-belle.mp3' },
      ],
    },
    direction: {
      titleLine: 'Directing',
      titleSub: 'Animation Dubbing',
      films: [
        {
          title: 'The Boy and the Heron',
          studio: 'Ghibli',
          year: '2023',
          note: 'I directed the Spanish-language version, winner of the Oscar for Best Animated Feature.',
          badge: 'OSCAR',
        },
        {
          title: 'The Wild Robot',
          studio: 'Dreamworks',
          year: '2024',
          note: 'I directed the Spanish-language version of the most Golden Globe-nominated animated film, also nominated at the 2025 Oscars, including Best Animated Feature.',
          badge: 'OSCAR NOM',
        },
        {
          title: 'Grave of the Fireflies',
          studio: 'Ghibli · Netflix',
          year: '2024',
          note: 'I directed the Spanish-language version of this iconic Ghibli film, available on Netflix.',
        },
        {
          title: 'Memoir of a Snail',
          studio: 'Adam Elliot',
          year: '2025',
          note: 'I directed the Spanish-language version, nominated at the 2025 Academy Awards.',
          badge: 'OSCAR NOM',
        },
      ],
    },
    brands: {
      titleLine: 'Brands that carry',
      titleSub: 'my dubbing work',
    },
    backButtonText: '← Back to home',
  },

  gracias: {
    title: 'Thank you for your message!',
    description: "I've received your details and will get in touch as soon as possible to talk about your project.",
    backButtonText: 'Back to home',
  },

  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: August 2026',
    sections: [
      {
        heading: '1. Information we collect',
        body: '<p>On the Leyla Rangel website, we respect your privacy. We only collect the personal data you voluntarily provide when you contact us through our forms or by email (such as your name, email address and message).</p>',
      },
      {
        heading: '2. How we use your information',
        body: '<p>The data you share with us is used exclusively to:</p><ul><li>Answer your questions or quote requests.</li><li>Send you relevant information about voice-over, dubbing or directing projects.</li><li>Improve the user experience on our website.</li></ul>',
      },
      {
        heading: '3. Protecting your data',
        body: '<p>We use administrative and technical security measures to protect your personal data against unauthorized access, loss or alteration. We do not sell, rent or share your information with third parties, except when strictly required by law.</p>',
      },
      {
        heading: '4. Your rights',
        body: '<p>You have the right to know what personal data we hold about you, what we use it for and the conditions under which we use it (Access). You may also request that we correct your personal information if it is outdated, inaccurate or incomplete (Rectification); that we delete it from our records (Cancellation); or object to the use of your personal data for specific purposes (Opposition). Under Mexican law, these are known as ARCO rights.</p>',
      },
      {
        heading: '5. Changes to this policy',
        body: '<p>We reserve the right to modify or update this privacy policy at any time to reflect legal changes or internal policies. Any changes will be published on this same page.</p>',
      },
      {
        heading: '6. Contact',
        body: '<p>If you wish to exercise your ARCO rights or have any questions about this data policy, you can contact us at any time through the contact section of this website.</p>',
      },
    ],
  },
};
