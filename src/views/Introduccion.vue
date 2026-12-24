<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      p La articulación de actores agroeconómicos es esencial para promover el desarrollo rural sostenible conforme a la identidad y vocación de cada territorio. Mediante herramientas de promotoría comunitaria y dinamización social, se conectan productores, comercializadores, instituciones públicas y organizaciones locales. Esta vinculación fortalece redes colaborativas sustentadas en el diálogo de saberes, la equidad socioeconómica y la solidaridad.
      .row.justify-content-center.align-items-center.mb-0
        .col-xl.mb-4.mb-lg-0
          .caja-1(data-aos="fade-right").mb-3
            p.mb-0 La articulación trasciende el intercambio comercial. Las metodologías participativas y los diagnósticos territoriales permiten identificar necesidades compartidas, reconocer fortalezas colectivas y consolidar cadenas de valor eficientes, inclusivas y resilientes frente a las dinámicas del mercado global. Estos procesos requieren comprender las condiciones sociales, productivas y ambientales de las comunidades que participan.
          p.mb-0 Cada proyecto agroecológico presenta características particulares según sus metas productivas, la restauración de ecosistemas y el fortalecimiento de la soberanía alimentaria. Por ello, las estrategias de vinculación deben adaptarse al contexto socioambiental, preservar el patrimonio natural y valorar los conocimientos ancestrales del campesinado. Así se promueven modelos socioproductivos sostenibles, economías locales fortalecidas y mayor bienestar comunitario.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/intro/img1.png', alt='' style="max-width: 400px").m-auto

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
