<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 3
        h1 Metodologías participativas
      .caja-3(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t3/img1.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            p.mb-0 Las metodologías participativas son enfoques de investigación cualitativa que reconocen a las comunidades como participantes activos en la construcción del conocimiento. Promueven el intercambio de experiencias, el aprendizaje colectivo y la inclusión de los actores territoriales en la planificación, ejecución y evaluación de proyectos, favoreciendo decisiones acordes con sus necesidades y realidades.
      p.mb-5 Estas metodologías integran diferentes herramientas para el diagnóstico, la participación y el registro de información:
      .row.align-items-center.mb-0
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t3/img2.png", alt="" style="width: 250px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Diagnóstico Rural Participativo (DRP)").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Permite a las comunidades rurales compartir y analizar conocimientos sobre sus condiciones de vida para planificar acciones. Emplea herramientas como mapas comunitarios o parlantes, diagramas de Venn institucionales, transectos o recorridos de campo, calendarios estacionales y matrices de priorización de problemas.
            .row(titulo="Técnicas de recolección de información").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Comprenden cartografía social, talleres comunitarios, grupos focales y caminatas de campo. Facilitan la participación de los actores territoriales y el intercambio de información sobre sus necesidades y experiencias.
            .row(titulo="Herramientas de registro").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Incluyen diarios o bitácoras de campo, listas de asistencia, matrices de sistematización, grabaciones de audio y video con consentimiento, y fichas de caracterización social. Permiten documentar y organizar la información recopilada durante los procesos participativos.
      Separador
      #t_3_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.1 Normativa: marco legal de protección de datos personales
      p.mb-5 La recolección de información en campo debe respetar los derechos a la privacidad y al buen nombre. En Colombia, las leyes 1581 de 2012 y 1266 de 2008 establecen disposiciones para el tratamiento de datos personales, cuya aplicación depende del tipo de información recopilada. Durante las encuestas, entrevistas y diagnósticos comunitarios deben considerarse los siguientes aspectos:
      .row.justify-content-center.mb-5
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t3/img3.png', alt="" ).m-auto
              h4.text-center Autorización del titular
              .caja-2_p
                p.mb-0.text-center Por regla general, la recolección y el tratamiento de datos personales requieren autorización previa e informada, salvo las excepciones legales.
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t3/img4.png', alt="" ).m-auto
              h4.text-center Datos sensibles
              .caja-2_p
                p.mb-0.text-center La información sobre origen étnico, convicciones políticas o salud requiere protección especial. Los datos de niños, niñas y adolescentes también están sujetos a garantías específicas.
        .col-xl-4.col-md-9(data-aos="fade-left")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t3/img5.png', alt="" ).m-auto
              h4.text-center Consentimiento informado
              .caja-2_p
                p.mb-0.text-center Los mecanismos de autorización deben informar la finalidad del tratamiento y permitir conservar prueba del consentimiento, mediante registros escritos, orales u otros medios legalmente admitidos.
      p.mb-5 Las principales disposiciones legales aplicables al manejo de información son:
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 2.
            span Fundamentos del marco legal de protección de datos personales
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Normativa
                  th.ajuste-border-tabla.texto-left Objeto principal
                  th.texto-left Aplicación en trabajo de campo
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Ley 1266 de 2008
                  td.ajuste-border-tabla.texto-left Regula la información financiera, crediticia, comercial y de servicios.
                  td.texto-left Tratamiento de información sobre antecedentes crediticios en proyectos productivos o comerciales.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Ley 1581 de 2012
                  td.ajuste-border-tabla.texto-left Establece las disposiciones generales para la protección de datos personales.
                  td.texto-left Recolección y tratamiento de datos personales en encuestas y diagnósticos comunitarios.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Decreto 1377 de 2013
                  td.ajuste-border-tabla.texto-left Reglamenta parcialmente la Ley 1581 de 2012 en materia de autorización y políticas de tratamiento.
                  td.texto-left Elaboración de avisos de privacidad y mecanismos de consentimiento informado.
      Separador
      #t_3_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.2 Enfoque diferencial y principios democráticos
      .caja-1.color-2(data-aos="zoom-in").mb-5
        p.mb-0 El enfoque diferencial permite reconocer y atender las desigualdades históricas y las relaciones de poder que afectan a diferentes poblaciones. Su aplicación en proyectos territoriales promueve la igualdad de oportunidades, la participación democrática y el respeto por las características sociales y culturales de las comunidades.
      p.mb-5 El enfoque diferencial se fundamenta en los siguientes principios:
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t3/img6.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img7.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Equidad de género
                    p.mb-0.text-center Reconoce el papel de las mujeres rurales en la economía campesina y promueve su participación en las decisiones y el acceso a los ingresos.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img8.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Inclusión social
                    p.mb-0.text-center Fomenta la participación de jóvenes, personas mayores, personas con discapacidad y víctimas del conflicto armado en los procesos comunitarios.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img9.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Diversidad étnica
                    p.mb-0.text-center Respeta la autonomía, las cosmovisiones, el buen vivir (sumak kawsay), los planes de vida de los pueblos indígenas y los planes de etnodesarrollo de las comunidades afrodescendientes, palenqueras y Rrom. Incluye la consulta previa cuando corresponda.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img10.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Representatividad democrática
                    p.mb-0.text-center Promueve la elección transparente de voceros comunitarios para garantizar que representen los intereses de las comunidades en talleres y comités.
      p.mb-0 El propósito del enfoque diferencial es eliminar barreras de discriminación y adaptar las respuestas institucionales a las necesidades de cada población. En Colombia, se fundamenta en el artículo 13 de la Constitución Política de 1991 y en disposiciones como la Ley 1448 de 2011. El Modelo de Enfoque Diferencial de Derechos del ICBF constituye un referente institucional.
      Separador
      #t_3_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.3 Conceptos de dinamización económica rural y agroforestería
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1(data-aos="fade-right").mb-3
            p.mb-0 La dinamización económica rural comprende las relaciones productivas y comerciales que fortalecen las economías territoriales. En este contexto, la agroforestería integra árboles y arbustos con cultivos agrícolas o ganadería, favoreciendo el aprovechamiento sostenible de los recursos, la diversificación de la producción y la generación de beneficios económicos y ambientales.
          p.mb-0 Los principales conceptos asociados con la dinamización económica rural y la agroforestería son:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t3/img11.png', alt='' style="max-width: 400px").m-auto
      TabsC.color-acento-contenido(data-aos="zoom-in").mb-5
        .py-3.py-md-4(titulo="Encadenamiento productivo")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img12.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Encadenamiento productivo
              p.mb-0 Conjunto de agentes económicos, como productores, transformadores, comercializadores y consumidores, que participan en la producción, transformación y venta de productos agropecuarios.
        .py-3.py-md-4(titulo="Circuitos cortos de comercialización (CCC)")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img13.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Circuitos cortos de comercialización (CCC)
              p.mb-0 Formas de comercio basadas en la proximidad geográfica o la reducción de intermediarios, como los mercados campesinos y las compras públicas locales.
        .py-3.py-md-4(titulo="Mercados verdes")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img14.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Mercados verdes
              p.mb-0 Comercialización de bienes o servicios ambientales que favorecen la conservación de la biodiversidad, la reducción de emisiones y el uso sostenible de recursos, como los cafés especiales con certificación socioambiental.
        .py-3.py-md-4(titulo="Redes de valor en agroforestería")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img15.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Redes de valor en agroforestería
              p.mb-0 Articulan sistemas agroforestales y silvopastoriles que combinan árboles o arbustos con cultivos o ganadería, optimizando las interacciones ecológicas y generando valor ambiental y económico.
      p.mb-5 La agroforestería genera beneficios ambientales que contribuyen a la sostenibilidad productiva:
      TabsC.color-acento-contenido(data-aos="zoom-in").mb-5
        .py-3.py-md-4(titulo="Beneficios ecológicos")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img16.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Beneficios ecológicos
              p.mb-0 La hojarasca mejora la fertilidad del suelo, reduce la necesidad de fertilizantes químicos, conserva la biodiversidad y contribuye a mitigar el cambio climático mediante la captura de carbono.
        .py-3.py-md-4(titulo="Resiliencia climática")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img17.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Resiliencia climática
              p.mb-0 Los árboles regulan el microclima de las fincas, favorecen la retención de humedad y protegen los cultivos frente a sequías extremas y vientos fuertes.
      p.mb-5 La agroforestería dinamiza la economía mediante mecanismos de producción diversificada y aprovechamiento de recursos:
      .row.justify-content-center.mb-0
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t3/img18.png', alt="" ).m-auto
              h4.text-center Ingresos escalonados
              .caja-2_p
                p.mb-0.text-center Genera ingresos a corto plazo (hortalizas y maíz), mediano plazo (frutas y café) y largo plazo (madera fina), favoreciendo diferentes flujos de caja.
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t3/img19.png', alt="" ).m-auto
              h4.text-center Reducción de costos externos
              .caja-2_p
                p.mb-0.text-center El reciclaje de nutrientes y las leguminosas fijadoras de nitrógeno disminuyen la necesidad de adquirir insumos químicos costosos.
        .col-xl-4.col-md-9(data-aos="fade-left")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t3/img20.png', alt="" ).m-auto
              h4.text-center Mitigación de riesgos de mercado
              .caja-2_p
                p.mb-0.text-center La diversificación permite compensar las caídas de precios de un cultivo principal, como el café, mediante otros productos: leña, frutas o animales.
      Separador
      #t_3_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.4 Identificación y tipificación de conflictos territoriales
      .caja-1.color-1(data-aos="zoom-in").mb-5
        p.mb-0 Los conflictos territoriales son disputas entre Estados, comunidades, grupos étnicos o particulares por el control, la delimitación, la soberanía o el uso de un territorio. Surgen cuando convergen intereses sociales, económicos y ambientales que generan tensiones por el aprovechamiento de los recursos y las decisiones sobre el espacio territorial.
      p.mb-5 Los principales factores que generan tensiones territoriales son:
      TabsC.color-acento-contenido(data-aos="zoom-in").mb-5
        .py-3.py-md-4(titulo="Conflictos por uso del suelo")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img21.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Conflictos por uso del suelo
              p.mb-0 Se presentan por subutilización, como la ganadería extensiva en tierras fértiles, o sobreutilización, como los cultivos y la ganadería en áreas de protección o páramos.
        .py-3.py-md-4(titulo="Conflictos por acceso a recursos naturales")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img22.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Conflictos por acceso a recursos naturales
              p.mb-0 Comprenden disputas por concesiones de agua, contaminación y prioridades de uso entre consumo humano y riego agroindustrial. También incluyen deforestación, expansión de la frontera agrícola, acaparamiento de tierras y aprovechamiento de productos forestales.
        .py-3.py-md-4(titulo="Asimetrías de mercado")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img23.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Asimetrías de mercado
              p.mb-0 Surgen por desequilibrios de poder entre pequeños productores e intermediarios o compradores dominantes, asociados con baja capacidad de negociación, precios inestables y limitaciones de infraestructura de transporte.
      p.mb-5 La tipificación de los conflictos territoriales comprende las siguientes categorías:
      .row.align-items-center.mb-3
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t3/img24.png", alt="" style="width: 250px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Conflictos por delimitación o soberanía estatal").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Disputas entre países o regiones por fronteras terrestres, insulares o marítimas, relacionadas con límites imprecisos o antecedentes históricos, como el conflicto del Esequibo entre Venezuela y Guyana.
            .row(titulo="Conflictos socioambientales y por recursos naturales").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Enfrentamientos relacionados con la explotación o protección de recursos como agua, petróleo, minerales y bosques. Se presentan, por ejemplo, en proyectos mineros y cuencas hídricas.
            .row(titulo="Conflictos agrarios y de tenencia de la tierra").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Disputas por propiedad, uso productivo o restitución de tierras rurales, asociadas con desplazamiento forzado, concentración de la propiedad o titulación irregular.
      .row.align-items-center.mb-0
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-right")
            .row(titulo="Conflictos interculturales e interétnicos").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Tensiones entre las visiones territoriales de comunidades indígenas, afrodescendientes o campesinas y las normas estatales, proyectos de desarrollo o superposición de resguardos y títulos colectivos.
            .row(titulo="Conflictos por economías ilícitas").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Disputas por el control territorial de actores armados o redes criminales sobre cultivos de uso ilícito, minería ilegal o corredores de tráfico.
            .row(titulo="Conflictos por modelos de desarrollo o uso del suelo").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Tensiones entre la planificación urbana y rural, los megaproyectos de infraestructura, como vías, puertos e hidroeléctricas, y los usos tradicionales o ambientales del territorio.
        .col-xl-auto(data-aos="fade-left")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t3/img25.png", alt="" style="width: 250px").m-auto
      Separador
      #t_3_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.5 Métodos de recolección de información primaria y secundaria
      p.mb-5 La recolección de información permite obtener datos para el análisis de las condiciones sociales y territoriales. Según su procedencia, la información se clasifica en primaria, cuando se obtiene directamente de la fuente, y secundaria, cuando proviene de documentos, investigaciones o registros existentes. Cada tipo requiere métodos y herramientas específicos. Los principales métodos de recolección de información primaria son:
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t3/img26.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img27.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Encuestas y cuestionarios
                    p.mb-0.text-center Preguntas estructuradas, impresas o digitales, aplicadas a una población o muestra para recopilar datos cuantitativos o cualitativos.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img28.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Entrevistas
                    p.mb-0.text-center Conversaciones estructuradas, semiestructuradas o abiertas para obtener información de las personas participantes.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img29.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Grupos focales
                    p.mb-0.text-center Debates guiados con grupos de 6 a 12 personas para explorar opiniones, percepciones y actitudes.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img30.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Observación
                    p.mb-0.text-center Registro sistemático de comportamientos o fenómenos en entornos reales o de laboratorio, mediante técnicas participantes o no participantes.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img31.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Experimentos y pruebas A/B
                    p.mb-0.text-center Manipulación controlada de variables para medir sus efectos en condiciones específicas, como pruebas científicas o comerciales.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img32.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Etnografía
                    p.mb-0.text-center Inmersión prolongada del investigador en la comunidad o entorno natural del grupo estudiado.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img33.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Estudios de caso
                    p.mb-0.text-center Análisis detallado de una persona, empresa, unidad o situación particular.
      p.mb-5 La información secundaria se obtiene mediante los siguientes métodos:
      .bg-slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Revisión bibliográfica y documental
                  p.mb-0 Consulta de libros, tesis, monografías y artículos científicos publicados en revistas especializadas.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t3/img34.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Bases de datos y estadísticas oficiales
                  p.mb-0 Consulta de censos, registros gubernamentales e informes de entidades públicas o privadas, como el DANE y organismos internacionales.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t3/img35.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Artículos periodísticos y medios de comunicación
                  p.mb-0 Consulta de noticias, reportajes e informes sobre acontecimientos y situaciones de interés.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t3/img36.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Informes técnicos e históricos
                  p.mb-0 Revisión de documentos empresariales, memorias institucionales, auditorías y archivos históricos.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t3/img37.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Metaanálisis y síntesis de estudios previos
                  p.mb-0 Análisis estadístico o cualitativo de resultados procedentes de investigaciones anteriores.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t3/img38.png', alt='' style="max-width: 500px").m-auto
      p.mb-5 Algunas herramientas permiten recopilar información útil para los diagnósticos territoriales:
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 3.
            span Métodos de recolección de información y su aplicación territorial
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Tipo de información
                  th.ajuste-border-tabla.texto-left Método o herramienta
                  th.texto-left Aplicación
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Primaria
                  td.ajuste-border-tabla.texto-left Encuestas semiestructuradas
                  td.texto-left Cuestionarios con preguntas abiertas y cerradas para recopilar información cuantitativa y cualitativa de hogares rurales.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Primaria
                  td.ajuste-border-tabla.texto-left Entrevistas a informantes clave
                  td.texto-left Conversaciones con líderes comunitarios, sabedores, extensionistas o presidentes de juntas de acción comunal (JAC).
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Secundaria
                  td.ajuste-border-tabla.texto-left Planes de Desarrollo Municipal (PDM)
                  td.texto-left Consulta de metas, inversiones, diagnósticos oficiales y líneas estratégicas del municipio.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Secundaria
                  td.ajuste-border-tabla.texto-left EOT, PBOT, POT y esquemas locales
                  td.texto-left Consulta de instrumentos de ordenamiento territorial para identificar zonificación ambiental, vocación del suelo y áreas de riesgo.

</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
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
