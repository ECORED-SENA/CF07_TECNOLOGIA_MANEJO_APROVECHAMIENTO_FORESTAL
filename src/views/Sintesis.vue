<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      p La síntesis integra los conceptos principales desarrollados en el componente formativo: .
      .row.justify-content-center
        .col-lg-10.mb-5.bgs.p-4.brad
          figure
            img(src="@/assets/curso/sintesis.svg", alt="La articulación de actores y redes territoriales en agroforestería se fundamenta en tres ejes principales. Las redes territoriales integran comunidades, actores sociales, liderazgo y diálogo de saberes para fortalecer la cooperación y la participación colectiva. Las técnicas de mapeo de actores clave permiten identificar, clasificar y analizar las relaciones e influencias de quienes intervienen en el territorio, mediante herramientas como la cartografía social. Por su parte, las metodologías participativas incorporan la protección de datos personales, el enfoque diferencial, la dinamización económica rural, la identificación de conflictos territoriales y la recolección de información primaria y secundaria. Estos elementos se relacionan para favorecer el diagnóstico territorial, la construcción colectiva del conocimiento y la toma de decisiones orientadas al desarrollo sostenible de los sistemas agroforestales.")
        .col-auto
          a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
            .anexo__icono
              img(src="@/assets/bullets/icono-pdf.svg")
            .anexo__texto
              p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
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
