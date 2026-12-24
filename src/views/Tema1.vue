<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 Redes territoriales
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las redes territoriales articulan instituciones públicas, organizaciones sociales, academia, sector privado y líderes comunitarios dentro de un espacio geográfico determinado. Mediante estas relaciones se comparten recursos, información y poder, y se coordinan esfuerzos para atender necesidades locales. Su organización y funcionamiento permiten distinguir redes formales e informales.
      p.mb-5 Según su nivel de formalización, las redes territoriales se clasifican en:
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Formales")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img2.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Formales
              p.mb-0 Cuentan con una estructura institucional o legal, normas escritas, roles asignados y objetivos definidos. Incluyen asociaciones de productores, juntas de acción comunal, cooperativas y comités municipales. Su funcionamiento se orienta mediante acuerdos establecidos entre sus integrantes.
        .py-3.py-md-4(titulo="Informales")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img3.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Informales
              p.mb-0 Se establecen a partir de relaciones cotidianas de parentesco, vecindad o intercambio espontáneo. No requieren registro legal, pues operan mediante la confianza y la reciprocidad. Entre ellas se encuentran las cadenas de ayuda vecinal, los trueques de insumos y los grupos de auxilio mutuo.
      p.mb-5 Las principales características de las redes territoriales permiten comprender su contribución al desarrollo local:
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-8(data-aos="fade-right")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img4.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Articulación de actores
                    p.mb-0.text-center Vincula los esfuerzos del Estado, la comunidad y las organizaciones privadas para atender problemáticas específicas de cada territorio.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img5.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Trabajo colaborativo
                    p.mb-0.text-center Favorece el intercambio de recursos, información, conocimientos y experiencias entre los participantes, con miras a contribuir al desarrollo regional.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img6.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Enfoque de proximidad
                    p.mb-0.text-center Adapta las políticas públicas, los servicios y la gestión de riesgos a las condiciones de cada municipio, corregimiento o localidad.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img7.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Cohesión social
                    p.mb-0.text-center Fortalece las relaciones comunitarias y la participación ciudadana en decisiones relacionadas con las necesidades y prioridades del territorio.
            .col-xl-4(data-aos="fade-left")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img8.png', alt='' style="max-width: 400px").m-auto
      p.mb-5 Las redes territoriales tienen aplicaciones en distintos ámbitos de gestión y desarrollo:
      .row.align-items-center.mb-0
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t1/img9.png", alt="" style="width: 250px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Desarrollo y gestión rural/local").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Las redes articulan actores dedicados a la planificación y gestión del territorio. La Red GTD, en Iberoamérica, es un ejemplo de vinculación entre investigadores y gestores para contribuir al mejoramiento de políticas rurales.
            .row(titulo="Programas sociales y de protección").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 La intervención estatal se apoya en redes comunitarias para coordinar acciones sociales. Entre sus finalidades se encuentran la reducción de la pobreza y la protección de la niñez, como ocurre en programas promovidos por ministerios de desarrollo social.
            .row(titulo="Salud pública").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 La organización en redes permite integrar prestadores de servicios de salud de niveles primarios y complementarios. Estas articulaciones responden a lineamientos de atención territorial y facilitan la conexión entre los actores involucrados en el sistema de salud.
      Separador
      #t_1_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.1 Nodos de comunicación
      .caja-1.color-1(data-aos="zoom-in").mb-5
        p.mb-0 Los nodos de comunicación son puntos de convergencia o enlace dentro de una red territorial. Pueden ser personas clave, organizaciones, espacios físicos, como plazas de mercado o casas comunitarias, y espacios virtuales, como grupos de mensajería. Su función consiste en recibir, procesar y redistribuir información entre sus integrantes.
      p.mb-5 La asociación entre personas y organizaciones se desarrolla mediante tres dinámicas de cooperación:
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-0
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img10.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img11.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Alianzas estratégicas
                    p.mb-0.text-center Unen a personas u organizaciones para alcanzar objetivos específicos mediante acuerdos de colaboración a corto o mediano plazo.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img12.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Cooperación recíproca
                    p.mb-0.text-center Se basa en el apoyo mutuo entre integrantes de la red, fundamentado en la confianza y el compromiso de corresponder a la ayuda recibida.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img13.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Redes de solidaridad
                    p.mb-0.text-center Facilitan el apoyo entre integrantes de la red cuando personas o grupos de la comunidad enfrentan situaciones de crisis o vulnerabilidad.
      Separador
      #t_1_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.2 Comunidad
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1.color-1(data-aos="fade-right").mb-3
            p.mb-0 Una comunidad reúne personas que comparten idioma, costumbres, valores, tareas, territorio, roles o una visión del mundo. Su identidad se construye mediante la convivencia y no requiere necesariamente un objetivo común. Según Yi-Fu Tuan, la topofilia expresa el vínculo con un lugar y el civitio, el sentido de pertenencia al grupo.
          p.mb-0 Las comunidades se caracterizan por los siguientes elementos:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t1/img14.png', alt='' style="max-width: 400px").m-auto
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-8(data-aos="fade-right")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img15.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Sentido de pertenencia e identidad
                    p.mb-0.text-center Reconocimiento de un «nosotros» que diferencia al grupo de otras comunidades.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img16.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Interacción constante
                    p.mb-0.text-center Relaciones de vecindad y convivencia cotidiana.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img17.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Cultura e historias compartidas
                    p.mb-0.text-center Tradiciones, lenguaje, mitos y memorias colectivas.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img18.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Recursos e intereses comunes
                    p.mb-0.text-center Vinculación con un mismo territorio o ecosistema.
            .col-xl-4(data-aos="fade-left")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img19.png', alt='' style="max-width: 400px").m-auto
      p.mb-5 Las comunidades se clasifican según sus características y formas de vinculación:
      .row.align-items-center.mb-3
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t1/img20.png", alt="" style="width: 300px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Geográfica o residencial").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Personas que comparten un espacio físico, como un barrio, pueblo o localidad.
            .row(titulo="Funcional o de intereses").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Personas vinculadas por una actividad, profesión, causa o afición.
            .row(titulo="Virtual o digital").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Grupos conectados mediante plataformas digitales, sin compartir necesariamente un territorio físico.
      .row.align-items-center.mb-5
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-right")
            .row(titulo="Educativa").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Estudiantes, docentes, directivos y familias vinculados por intereses educativos.
            .row(titulo="Biológica (en ecología)").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Conjunto de plantas, animales, hongos y bacterias que habitan un mismo entorno.
            .row(titulo="Institucional o administrativa").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Entidades organizadas mediante normas específicas, como las comunidades autónomas de España.
        .col-xl-auto(data-aos="fade-left")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t1/img21.png", alt="" style="width: 300px").m-auto
      p.mb-5 En el ámbito rural se identifican cuatro tipos de comunidades:
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Campesinas")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img22.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Campesinas
              p.mb-0 Vinculadas a la producción agropecuaria familiar o de pequeña escala.
        .py-3.py-md-4(titulo="Indígenas u originarias")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img23.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Indígenas u originarias
              p.mb-0 Fundamentadas en cosmovisiones ancestrales, autonomía comunitaria y relación sagrada con la tierra.
        .py-3.py-md-4(titulo="Afrodescendientes o negras")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img24.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Afrodescendientes o negras
              p.mb-0 Caracterizadas por identidades culturales y colectivas vinculadas a sus territorios ancestrales.
        .py-3.py-md-4(titulo="Neorrurales")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img25.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Neorrurales
              p.mb-0 Personas que migran de la ciudad al campo buscando formas alternativas de vida.
      p.mb-5 Las estructuras sociales organizan las relaciones y el trabajo comunitario mediante:
      .row.justify-content-center.mb-0
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img26.png', alt="" ).m-auto
              h4.text-center Estructuras de parentesco y familia
              .caja-2_p
                p.mb-0.text-center Familias extensas como núcleo de organización comunitaria.
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img27.png', alt="" ).m-auto
              h4.text-center Organizaciones comunitarias de base
              .caja-2_p
                p.mb-0.text-center Juntas, comités de agua y consejos comunitarios.
        .col-xl-4.col-md-9(data-aos="fade-left")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img28.png', alt="" ).m-auto
              h4.text-center Sistemas de trabajo colectivo
              .caja-2_p
                p.mb-0.text-center Prácticas tradicionales de cooperación, como la minga, el handenou y el convite.
      Separador
      #t_1_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.3 Actores
      .caja-1.color-2(data-aos="zoom-in").mb-5
        p.mb-0 Un actor social es una persona, grupo, organización o institución capaz de tomar decisiones, emprender acciones e influir en su entorno. Se caracteriza por su capacidad de iniciativa para identificar intereses, movilizar recursos e intervenir en las dinámicas sociales, políticas, económicas y culturales del territorio.
      p.mb-5 Los actores sociales se caracterizan por:
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img29.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img30.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Capacidad de agencia e iniciativa
                    p.mb-0.text-center Actúan para transformar su entorno o defender las condiciones existentes, según sus intereses y objetivos.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img31.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Intereses e identidad definidos
                    p.mb-0.text-center Representan valores, necesidades, demandas o visiones específicas dentro de una comunidad.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img32.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Capacidad de movilización y organización
                    p.mb-0.text-center Convocan recursos, establecen alianzas y promueven acciones colectivas para alcanzar objetivos comunes.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img33.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Interacción y conflicto
                    p.mb-0.text-center Participan en relaciones sociales mediante la negociación, la cooperación o el conflicto con otros actores.
      p.mb-5 En las comunidades, los actores pueden desempeñar diferentes roles:
      .row.justify-content-center.mb-5
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img34.png', alt="" ).m-auto
              h4.text-center Facilitadores o dinamizadores
              .caja-2_p
                p.mb-0.text-center Promueven el encuentro, la participación y el trabajo en equipo.
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img35.png', alt="" ).m-auto
              h4.text-center Mediadores
              .caja-2_p
                p.mb-0.text-center Contribuyen a resolver conflictos y facilitar acuerdos entre las partes.
        .col-xl-4.col-md-9(data-aos="fade-left")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img36.png', alt="" ).m-auto
              h4.text-center Conectores
              .caja-2_p
                p.mb-0.text-center Establecen vínculos entre la comunidad y las entidades externas.
      p.mb-5 Algunos actores contribuyen especialmente a la transformación social y la conservación de los recursos del territorio:
      TabsC.color-acento-contenido(data-aos="zoom-in").mb-0
        .py-3.py-md-4(titulo="Sujetos de cambio")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img37.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Sujetos de cambio
              p.mb-0 Son personas o grupos que impulsan transformaciones positivas, cuestionan el orden establecido y proponen alternativas para el bienestar colectivo.
        .py-3.py-md-4(titulo="Custodios de semillas")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img38.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Custodios de semillas
              p.mb-0 Son personas, frecuentemente mujeres y adultos mayores, que preservan, multiplican y protegen las semillas nativas y criollas. Su labor conserva la biodiversidad genética, la memoria biocultural, los conocimientos ancestrales y la soberanía alimentaria.
      Separador
      #t_1_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.4 Liderazgo
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1.color-3(data-aos="fade-right").mb-3
            p.mb-0 El liderazgo es la capacidad de una persona o grupo para influir, motivar, orientar y organizar a otras personas hacia objetivos comunes, en un marco de valores y confianza. En las comunidades, se manifiesta mediante diferentes estilos de liderazgo y relaciones de poder que influyen en las decisiones colectivas.
          p.mb-0 Los principales estilos de liderazgo se diferencian por su forma de orientar y tomar decisiones:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t1/img39.png', alt='' style="max-width: 400px").m-auto
      TabsC.color-acento-contenido(data-aos="zoom-in").mb-5
        .py-3.py-md-4(titulo="Transformacional")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img40.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Transformacional
              p.mb-0 Inspira y motiva a la comunidad para alcanzar metas colectivas más elevadas.
        .py-3.py-md-4(titulo="Participativo o democrático")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img41.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Participativo o democrático
              p.mb-0 Promueve la toma de decisiones compartida y la construcción de consensos.
        .py-3.py-md-4(titulo="Autoritario o directivo")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img42.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Autoritario o directivo
              p.mb-0 Centraliza el poder y las decisiones, lo que puede generar desconfianza a largo plazo.
        .py-3.py-md-4(titulo="Servidor o comunitario")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img43.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Servidor o comunitario
              p.mb-0 Prioriza las necesidades de los demás sobre los intereses personales.
      p.mb-5 El liderazgo comunitario también se relaciona con la influencia de determinadas personas y estructuras de poder:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t1/img44.png", alt="" style="width: 250px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Líderes de opinión").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Personas con credibilidad y prestigio local que influyen en las decisiones comunitarias, como sabedores tradicionales, docentes, líderes religiosos y representantes de organizaciones de base.
            .row(titulo="Poder formal").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Autoridad ejercida por instituciones o representantes reconocidos, como alcaldías, concejos, autoridades étnicas y directivas de juntas.
            .row(titulo="Poder informal o fáctico").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Influencia ejercida por familias tradicionales, comerciantes, sabedores o grupos con capacidad de presión local.
      p.mb-5 La interacción social y el trabajo comunitario requieren principios éticos fundamentales:
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-0
            .col-xl-8(data-aos="fade-right")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img45.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Transparencia y honestidad
                    p.mb-0.text-center Gestionar responsablemente los recursos y la información.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img46.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Respeto
                    p.mb-0.text-center Reconocer los tiempos, conocimientos y saberes locales.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img47.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Inclusión
                    p.mb-0.text-center Garantizar la participación de mujeres, jóvenes, personas mayores y grupos minoritarios.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img48.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text No instrumentalización
                    p.mb-0.text-center Evitar utilizar a la comunidad para fines personales, políticos o comerciales.
            .col-xl-4(data-aos="fade-left")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img49.png', alt='' style="max-width: 400px").m-auto
      Separador
      #t_1_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.5 Proceso de diálogo de saberes
      .caja-1(data-aos="zoom-in").mb-5
        p.mb-0 El diálogo de saberes es un proceso pedagógico horizontal en el que los conocimientos científicos y técnicos se encuentran con los saberes locales y ancestrales en igualdad de condiciones. Mediante el intercambio de experiencias y la participación comunitaria, se construyen respuestas colectivas que contribuyen al desarrollo del territorio.
      p.mb-5 Las principales técnicas participativas facilitan el intercambio de experiencias y la recolección colectiva de información:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t1/img50.png", alt="" style="width: 300px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Cartografía social").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Representación participativa del territorio en el pasado, presente y futuro.
            .row(titulo="Líneas de tiempo e historias de vida").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Reconstrucción de la memoria histórica comunitaria.
            .row(titulo="Árbol de problemas y soluciones").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Identificación de causas, efectos y posibles alternativas de solución.
            .row(titulo="Matriz FODA participativa").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Identificación comunitaria de fortalezas, oportunidades, debilidades y amenazas.
      p.mb-5 La construcción colectiva de saberes se desarrolla mediante diferentes técnicas de participación:
      .row.justify-content-center.mb-5
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img51.png', alt="" ).m-auto
              h4.text-center Aprender haciendo o talleres vivenciales
              .caja-2_p
                p.mb-0.text-center Intercambio directo de conocimientos y prácticas en el campo o la finca, mediante experiencias de campesino a campesino.
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img52.png', alt="" ).m-auto
              h4.text-center Círculos de la palabra o asambleas
              .caja-2_p
                p.mb-0.text-center Espacios de reflexión colectiva que promueven el intercambio de conocimientos sin jerarquías rígidas.
        .col-xl-4.col-md-9(data-aos="fade-left")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img53.png', alt="" ).m-auto
              h4.text-center Diagnóstico Rural Participativo (DRP)
              .caja-2_p
                p.mb-0.text-center Metodología en la que la comunidad investiga, analiza y diagnostica su propia realidad.
      p.mb-5 La cooperación comunitaria se fortalece mediante las siguientes líneas de colaboración:
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img54.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img55.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Cocreación e investigación-acción participativa (IAP)
                    p.mb-0.text-center Investigadores, técnicos y campesinos participan conjuntamente en los procesos de investigación.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img56.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Redes de intercambio y reciprocidad
                    p.mb-0.text-center Promueven el trueque de productos, semillas, mano de obra y conocimientos.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img57.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Pactos y acuerdos territoriales
                    p.mb-0.text-center Establecen compromisos colectivos para proteger cuencas, conservar la biodiversidad y promover la producción limpia.
      p.mb-5 Se invita a reproducir el siguiente pódcast para profundizar en el diálogo de saberes, la construcción colectiva del conocimiento y la cooperación entre actores territoriales:
      .row.align-items-center.m-0.mb-0
        .col-xl
          .row.align-items-center.justify-content-center.box___podcast(data-aos="zoom-in")
            .col-auto.mb-4.mb-lg-0
              figure(data-aos="fade-right")
                img(src="@/assets/curso/temas/t1/img58.svg" style="max-width: 220px").m-auto
            .col
              h4.mb-4 Pódcast
              TarjetaAudio.color-acento-contenido.mb-4(
                  texto="&quot;Diálogo de saberes y construcción colectiva del conocimiento&quot;"
                  :audio="audio1"
                  @audio-hover="mostrarIndicadorTarjetaAudio = false"
                )
                  .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
        .col-xl-auto.d-none.d-xl-block
          figure(data-aos="fade-left")
            img(src="@/assets/curso/temas/t1/img59.png" style="max-width: 510px").m-auto

</template>

<script>
import audio1 from '@/assets/curso/temas/t1/audios/audio-ej.mp3'
export default {
  name: 'Tema1',
  data: () => ({
    audio1,
    mostrarIndicadorTarjetaAudio: true,
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
