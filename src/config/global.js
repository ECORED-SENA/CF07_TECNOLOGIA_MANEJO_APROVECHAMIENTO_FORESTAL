export default {
  global: {
    Name: 'Articulación de actores y redes territoriales en agroforestería',
    Description:
      'La articulación entre actores y redes territoriales en la agroforestería es fundamental para transitar hacia un desarrollo rural sostenible. Al conectar productores, instituciones y comunidades, se fortalecen las capacidades locales, se facilita la gestión integral del paisaje y se promueve la innovación colectiva, optimizando el uso del suelo y preservando la biodiversidad ante los desafíos socioambientales del territorio.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
      {
        clases: ['banner-principal-decorativo-3', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-3.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Redes territoriales',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Nodos de comunicación',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Comunidad',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Actores',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Liderazgo',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo: 'Proceso de diálogo de saberes',
            hash: 't_1_5',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Técnicas de mapeo de actores clave (MAC)',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Metodología de cartografía social',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo:
              'Técnicas de moderación de talleres participativos y manejo de dinámicas de grupo en contextos de extensión rural',
            hash: 't_2_2',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Metodologías participativas',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Normativa: marco legal de protección de datos personales',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Enfoque diferencial y principios democráticos',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo:
              'Conceptos de dinamización económica rural y agroforestería',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Identificación y tipificación de conflictos territoriales',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo:
              'Métodos de recolección de información primaria y secundaria',
            hash: 't_3_5',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Actor social',
      significado:
        'persona, grupo u organización que decide, actúa, moviliza recursos e influye en su territorio.',
    },
    {
      termino: 'Cartografía social',
      significado:
        'elaboración participativa de mapas para representar el territorio desde la experiencia de sus habitantes.',
    },
    {
      termino: 'Circuitos cortos de comercialización (CCC)',
      significado:
        'comercio basado en proximidad geográfica o reducción de intermediarios entre productores y consumidores.',
    },
    {
      termino: 'Conflictos territoriales',
      significado:
        'disputas entre actores por el control, delimitación, soberanía o uso del territorio y sus recursos.',
    },
    {
      termino: 'Custodios de semillas',
      significado:
        'personas que preservan y multiplican semillas nativas y criollas, protegiendo biodiversidad y saberes ancestrales.',
    },
    {
      termino: 'Diagnóstico rural participativo (DRP)',
      significado:
        'métodos con los que las comunidades rurales analizan sus condiciones y planifican su futuro.',
    },
    {
      termino: 'Diálogo de saberes',
      significado:
        'intercambio horizontal de conocimientos científicos, técnicos, locales y ancestrales para construir soluciones conjuntas.',
    },
    {
      termino: 'Encadenamiento productivo',
      significado:
        'articulación de productores, transformadores, comercializadores y consumidores en la producción y venta de bienes.',
    },
    {
      termino: 'Enfoque diferencial',
      significado:
        'principio que reconoce desigualdades y adapta intervenciones a necesidades de poblaciones diversas.',
    },
    {
      termino: 'Información primaria',
      significado:
        'datos originales obtenidos directamente de fuentes mediante encuestas, entrevistas o talleres.',
    },
    {
      termino: 'Mapeo de actores clave (MAC)',
      significado:
        'herramienta para identificar actores, intereses, influencia y relaciones de poder en un territorio.',
    },
    {
      termino: 'Metodología participativa',
      significado:
        'enfoque que incorpora activamente a las personas en la construcción colectiva de conocimiento.',
    },
    {
      termino: 'Nodos de comunicación',
      significado:
        'personas, organizaciones o espacios que reciben, procesan y redistribuyen información dentro de una red.',
    },
    {
      termino: 'Redes territoriales',
      significado:
        'vínculos entre actores públicos, sociales y privados para compartir recursos, información y poder territorial.',
    },
    {
      termino: 'Sistemas agroforestales',
      significado:
        'modelos productivos que combinan árboles o arbustos con cultivos o ganadería para favorecer interacciones ecológicas.',
    },
  ],
  referencias: [
    {
      referencia:
        'Appinio Research. (2026, 26 de enero). ¿Qué es la investigación primaria? Tipos, métodos y ejemplos. Appinio.',
      link: 'https://www.appinio.com/es/blog/investigacion-de-mercados/investigacion-primaria',
    },
    {
      referencia:
        'ATLAS.ti. (s. f.). Datos primarios: definición, ejemplos y métodos de recogida.',
      link: 'https://atlasti.com/es/research-hub/datos-primarios',
    },
    {
      referencia:
        'Calidad de la Atención en los Servicios Sociales. (s. f.). El uso de metodologías participativas.',
      link: 'https://www.ifbscalidad.eus/es/practicas/accion-comunitaria/practica/pr-1180/',
    },
    {
      referencia:
        'Congreso de la República de Colombia. (2008, 31 de diciembre). Ley 1266 de 2008: por la cual se dictan las disposiciones generales del hábeas data y se regula el manejo de la información contenida en bases de datos personales.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=34488',
    },
    {
      referencia:
        'Congreso de la República de Colombia. (2011, 10 de junio). Ley 1448 de 2011: por la cual se dictan medidas de atención, asistencia y reparación integral a las víctimas del conflicto armado interno y se dictan otras disposiciones.',
      link: 'https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=43043',
    },
    {
      referencia:
        'Congreso de la República de Colombia. (2012, 17 de octubre). Ley 1581 de 2012: por la cual se dictan disposiciones generales para la protección de datos personales.',
      link: 'https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981',
    },
    {
      referencia:
        'Gargicevich, A. (2025, 5 de mayo). Mapeo de actores: tercera parte. Extensión para Extensionistas.',
      link: 'https://extensioneinnovacion.substack.com/p/mapeo-de-actores-tercera-parta',
    },
    {
      referencia:
        'Instituto Colombiano de Bienestar Familiar. (2023). Modelo de enfoque diferencial de derechos (versión 2, código MD1.DE).',
      link: 'https://www.icbf.gov.co/system/files/procesos/md1.de_modelo_enfoque_diferencial_de_derechos_v2.pdf',
    },
    {
      referencia:
        'Ministerio de Vivienda, Ciudad y Territorio. (s. f.). Plan de ordenamiento territorial (POT).',
      link: 'https://www.minvivienda.gov.co/viceministerio-de-vivienda/espacio-urbano-y-territorial/plan-ordenamiento-territorial/pot',
    },
    {
      referencia:
        'Presidencia de la República de Colombia. (2013, 27 de junio). Decreto 1377 de 2013: por el cual se reglamenta parcialmente la Ley 1581 de 2012.',
      link: 'https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=53646',
    },
    {
      referencia:
        'QuestionPro. (s. f.). Metodología participativa: definición, características y técnicas.',
      link: 'https://www.questionpro.com/blog/es/metodologia-participativa/',
    },
    {
      referencia:
        'Rimisp – Centro Latinoamericano para el Desarrollo Rural. (2020, 28 de febrero). Los tipos de conflictos socio-territoriales que desafían la construcción de paz en el Alto Patía y Norte del Cauca en Colombia.',
      link: 'https://rimisp.org/los-tipos-de-conflictos-socio-territoriales-que-desafian-la-construccion-de-paz-en-el-alto-patia-y-norte-del-cauca-en-colombia/',
    },
    {
      referencia:
        'Suárez, G., Gasparrini, G., & Anunziata, V. (2019). Redes territoriales: aportes para el análisis de sus configuraciones estructurales [Ponencia]. Primer Congreso Argentino de Desarrollo Territorial y Terceras Jornadas de Desarrollo, Universidad Nacional de Villa María.',
      link: 'https://biblio.unvm.edu.ar/opac_css/doc_num.php?explnum_id=2423',
    },
    {
      referencia:
        'Suárez Rincón, J. V., Aranda Camacho, Y. V., & Herrera-Tapia, F. (2018). Las redes de conocimiento para la gestión territorial: el caso de la Red GTD. Gestión y Política Pública, 27(2), 541–570.',
      link: 'https://www.scielo.org.mx/scielo.php?pid=S1405-10792018000200541&script=sci_arttext',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06 - Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Joinner Enrique Osorio Martínez',
          cargo: 'Experto temático',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Paola Alexandra Moya',
          cargo: 'Evaluadora instruccional',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Jorge David Barbosa Losada',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cielo Damaris Angulo Rodríguez',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristhian Giovanni Gordillo Segura',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Juan Pablo Rojas Polania',
          cargo: 'Animador y productor multimedia',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada',
          cargo: 'Animador y productor multimedia',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'María Carolina Tamayo López',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Ricardo Oliveros Zambrano ',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Aixa Natalia Sendoya Fernández',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Anyerson Wilfredo Pizo Ossa',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
