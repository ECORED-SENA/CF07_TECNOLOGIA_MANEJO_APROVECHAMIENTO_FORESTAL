<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 2
        h1 Técnicas de mapeo de actores clave (MAC)
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p El mapeo de actores clave (MAC) es una herramienta de análisis social que permite identificar a las personas, organizaciones e instituciones vinculadas con un proyecto o territorio. Facilita el reconocimiento de sus intereses, niveles de influencia y relaciones de poder, proporcionando información para orientar decisiones y estrategias de articulación territorial.
      p.mb-5 La identificación de actores se realiza mediante diferentes técnicas participativas:
      .row.justify-content-center.mb-5
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t2/img2.png', alt="" ).m-auto
              h4.text-center Lluvia de ideas
              .caja-2_p
                p.mb-0.text-center Permite reconocer colectivamente a las personas, organizaciones e instituciones relacionadas con una problemática territorial.
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t2/img3.png', alt="" ).m-auto
              h4.text-center Entrevistas a informantes clave
              .caja-2_p
                p.mb-0.text-center Recopilan información de personas que conocen las dinámicas y los actores del territorio.
        .col-xl-4.col-md-9(data-aos="fade-left")
          .caja-2.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t2/img4.png', alt="" ).m-auto
              h4.text-center Revisión de antecedentes
              .caja-2_p
                p.mb-0.text-center Facilita la identificación de actores locales, institucionales, gubernamentales y privados relacionados con el proyecto.
      p.mb-5 El proceso de mapeo (MAC) comprende las siguientes actividades iniciales:
      .bg-1
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Clasificación inicial de actores
                    p.mb-0 Identificar y clasificar a las personas, grupos, organizaciones, instituciones y entidades públicas o privadas vinculadas con el territorio o proyecto.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img5.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img6.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Determinación de roles y funciones
                    p.mb-0 Establecer las funciones, la misión y el papel que desempeña cada actor frente a la problemática o iniciativa.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Análisis cualitativo del perfil
                    p.mb-0 Reconocer los objetivos, recursos, necesidades y posturas de cada actor, identificando si se encuentra a favor, en contra o mantiene una posición neutral.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img7.png', alt='' style="width: 300px").m-auto
      p.mb-5 La matriz de interés y poder permite clasificar a los actores según su influencia e interés en el proceso:
      .row.justify-content-center.mb-5
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 1.
            span Matriz de interés y poder
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Nivel de poder
                  th.ajuste-border-tabla.texto-left Interés alto
                  th.texto-left Interés bajo
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Alto
                  td.ajuste-border-tabla.texto-left Gestionar de cerca a los aliados clave.
                  td.texto-left Mantener satisfechos para evitar oposición.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Bajo
                  td.ajuste-border-tabla.texto-left Mantener informados y potenciar su participación.
                  td.texto-left Monitorear con esfuerzo mínimo.
      p.mb-5 Otras herramientas permiten representar las relaciones entre los actores territoriales:
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Diagramas de Venn institucionales")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img8.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Diagramas de Venn institucionales
              p.mb-0 Utilizan círculos de diferentes tamaños para representar la importancia o los recursos de las instituciones. Las distancias entre ellos indican su cercanía o relación con la comunidad.
        .py-3.py-md-4(titulo="Sociogramas de redes territoriales")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img9.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Sociogramas de redes territoriales
              p.mb-0 Emplean nodos y líneas para representar interacciones, alianzas, flujos de recursos y conflictos entre los actores de una red.
      p.mb-5 El mapeo de actores presenta ventajas y limitaciones que deben considerarse:
      TabsC.color-acento-contenido.mb-0(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Ventajas")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img10.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Ventajas
              p.mb-0 Identifica dinámicas poco evidentes, liderazgos informales y posibles conflictos. Además, facilita la construcción de consensos y el diseño de estrategias adaptadas al territorio.
        .py-3.py-md-4(titulo="Limitaciones")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img11.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Limitaciones
              p.mb-0 Representa las relaciones en un momento específico, por lo que requiere actualización. También puede simplificar las diferencias internas de los grupos y organizaciones.
      Separador
      #t_2_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.1 Metodología de cartografía social
      .caja-1.color-2(data-aos="zoom-in").mb-5
        p.mb-0 La cartografía social es una herramienta de diálogo y construcción colectiva que permite representar el territorio a partir de los conocimientos y experiencias de sus habitantes. Mediante la elaboración participativa de mapas, las comunidades reconocen su historia, identifican las condiciones actuales y plantean escenarios futuros para orientar decisiones territoriales.
      p.mb-5 La cartografía social permite construir tres tipos de mapas según su enfoque temporal:
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Mapas del pasado (retrospectivos)")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img12.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Mapas del pasado (retrospectivos)
              p.mb-0 Reconstruyen la historia territorial, los usos anteriores de los recursos naturales y los acontecimientos que transformaron la región, como desastres, bonanzas económicas o conflictos. Ayudan a comprender el origen de las tensiones actuales.
        .py-3.py-md-4(titulo="Mapas del presente (actuales)")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img13.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Mapas del presente (actuales)
              p.mb-0 Representan viviendas, fuentes hídricas, infraestructura, zonas productivas, áreas degradadas y conflictos socioeconómicos relacionados, entre otros aspectos, con la tenencia de la tierra y el acceso al agua.
        .py-3.py-md-4(titulo="Mapas del futuro (prospectivos)")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img14.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Mapas del futuro (prospectivos)
              p.mb-0 Representan los escenarios deseados por la comunidad y los riesgos o amenazas previstos. Contribuyen a la planificación territorial y la toma de decisiones estratégicas.
      p.mb-5 La metodología de cartografía social se desarrolla en tres fases:
      .bg-1
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Planificación y diseño
                    p.mb-0 Se delimita el territorio y la comunidad participante, se establecen los objetivos de investigación y se identifican los temas de interés, como recursos hídricos, conflictos ambientales o memoria histórica. También se convoca a los actores locales y se preparan los talleres participativos.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img15.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img16.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Construcción colectiva
                    p.mb-0 Los participantes acuerdan los símbolos, colores y convenciones del mapa. Posteriormente, representan el territorio en papel o mediante herramientas digitales, incorporando recursos naturales, actores sociales, rutas de movilidad, zonas de conflicto y áreas de cuidado, según sus experiencias.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Análisis, socialización y devolución
                    p.mb-0 La comunidad y el equipo facilitador interpretan conjuntamente la información del mapa, identifican relaciones y formulan propuestas de transformación. Finalmente, los resultados se comparten con la comunidad y las entidades pertinentes para fortalecer la planificación territorial.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img17.png', alt='' style="width: 300px").m-auto
      .bg-1
        .px-5
          p.mb-5 La elaboración de mapas participativos puede apoyarse en los siguientes materiales y herramientas:
          .row.justify-content-center.mb-5
            .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
              .caja-2.h-100
                .row.justify-content-center.mb-3
                  .col-12
                    figure.mb-4
                      img(src='@/assets/curso/temas/t2/img18.png', alt="" ).m-auto
                  h4.text-center Materiales y herramientas físicas
                  .caja-2_p
                    p.mb-0.text-center Papel bond, cartulinas, marcadores, lápices, cintas y notas adhesivas para representar colectivamente el territorio.
            .col-xl-4.col-md-9(data-aos="fade-left")
              .caja-2.h-100
                .row.justify-content-center.mb-3
                  .col-12
                    figure.mb-4
                      img(src='@/assets/curso/temas/t2/img19.png', alt="" ).m-auto
                  h4.text-center Herramientas digitales
                  .caja-2_p
                    p.mb-0.text-center OpenStreetMap, QGIS y uMap, que permiten complementar los mapas comunitarios mediante herramientas de representación geográfica.
          p.mb-5 Se invita a reproducir el siguiente video para comprender las fases de la cartografía social y su aporte a la construcción participativa de mapas territoriales:
          figure(data-aos="zoom-in")
            .video
              iframe(width="560" height="315" src="https://www.youtube.com/embed/2L91WMqw96A" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
            figcaption Video. “Cartografía social: fases para la construcción participativa de mapas territoriales”
      Separador
      #t_2_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.2 Técnicas de moderación de talleres participativos y manejo de dinámicas de grupo en contextos de extensión rural
      p.mb-5 La moderación de talleres participativos en contextos rurales requiere sensibilidad cultural, empatía y técnicas que garanticen la participación equitativa de hombres, mujeres, jóvenes y personas mayores. Estas herramientas permiten organizar el trabajo colectivo, facilitar el intercambio de conocimientos y gestionar las relaciones entre los participantes. Las principales técnicas de moderación y manejo de grupos comprenden:
      .row.align-items-center.mb-0
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t2/img20.png", alt="" style="width: 250px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Diseño metodológico del taller").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Organiza la sesión en cuatro momentos: apertura con actividades de integración y encuadre; diagnóstico o análisis mediante mesas de trabajo o plenarias; validación de resultados; y cierre para establecer acuerdos y compromisos.
            .row(titulo="Herramientas de facilitación visual y participativa").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Incluyen el tarjeteo (método ZOPP), que permite expresar ideas mediante textos o dibujos cuando existen dificultades de expresión oral. También se utilizan matrices de priorización participativa y técnicas de plenario dinámico.
            .row(titulo="Manejo de conflictos y dinámicas de grupo").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Comprende estrategias para equilibrar las relaciones de poder, evitar que determinados líderes monopolicen la palabra y mediar tensiones entre participantes. Promueve el respeto, el diálogo y la construcción colectiva de acuerdos.

</template>

<script>
export default {
  name: 'Tema2',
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
