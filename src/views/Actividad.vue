<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Cuestionario sobre articulación de actores y metodologías participativas territoriales',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> verificar la apropiación de conocimientos sobre redes territoriales, mapeo de actores clave, cartografía social y metodologías participativas para la articulación de actores en proyectos de agroforestería.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto: '¿Qué caracteriza a una red territorial formal?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Se organiza por convenios familiares sin normas establecidas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Se articula mediante intercambios ocasionales entre familias.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Se estructura con normas, funciones y objetivos establecidos.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Se sostiene solamente en relaciones espontáneas de confianza.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto: '¿Cuál es la función de un nodo de comunicación territorial?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Recopilar, procesar y redistribuir información entre actores.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Concentrar las decisiones sin consultar a los demás sectores.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Sustituir las organizaciones que participan en el territorio.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Restringir el intercambio de información a un solo dirigente.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto: '¿En qué se fundamentan las redes territoriales informales?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'En normas redactadas que asignan funciones institucionales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'En registros legales que formalizan objetivos obligatorios.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'En contratos técnicos que fijan las decisiones productivas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'En las relaciones de vecindad, confianza y ayuda recíproca.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto: '¿Qué distingue a un actor social dentro de la comunidad?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Su presencia habitual sin intervenir en decisiones locales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Su capacidad de actuar, decidir e influir en el territorio.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Su asistencia ocasional sin participar en procesos comunes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Su interés individual sin movilizar recursos territoriales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto: '¿Qué promueve el liderazgo participativo o democrático?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La concentración de decisiones en una sola autoridad local.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La imposición de decisiones sin un intercambio comunitario.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La asignación de tareas sin participación de otros actores.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La toma de decisiones compartidas mediante consenso amplio.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto: '¿En qué consiste el diálogo de saberes?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'En imponer conocimientos técnicos sobre costumbres locales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'En intercambiar conocimientos técnicos y prácticas locales.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'En reemplazar experiencias rurales por información externa.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'En mantener separados los saberes de los distintos actores.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto: '¿Para qué se emplea la cartografía social?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Para construir mapas colectivos sobre el territorio vivido.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Para sustituir los relatos comunitarios por datos aislados.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Para definir fronteras sin intervención de las comunidades.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Para registrar únicamente disposiciones de entes oficiales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto: '¿Cuál es el propósito del mapeo de actores clave (MAC)?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Medir la productividad de diversos cultivos en una región.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Clasificar especies agroforestales por su valor comercial.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Identificar actores, intereses, influencia y sus vínculos.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Calcular los costos del proyecto sin participación social.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto: '¿Qué permite analizar la matriz de interés y poder?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La cantidad total de cultivos y su ubicación geográfica.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La influencia de los actores y su interés en el proceso.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'La productividad del terreno y sus propiedades químicas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La disponibilidad de insumos y herramientas productivas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto: '¿Qué información aportan los mapas retrospectivos?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Los recursos que la comunidad espera tener en el futuro.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Las zonas rurales que existen actualmente en la comarca.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Los acuerdos que aún no se han aprobado en la comunidad.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Los usos antiguos del territorio y sus transformaciones.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto: '¿Qué representan los mapas del presente?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Los usos actuales del territorio y sus recursos hídricos.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Las metas futuras de producción y restauración ecológica.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Las memorias de episodios que transformaron la comunidad.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Las expectativas de futuros servicios para el territorio.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto: '¿Cuál es la finalidad de los mapas prospectivos?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Describir exclusivamente daños ocurridos en épocas pasadas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Localizar únicamente viviendas y cultivos hoy establecidos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Proponer escenarios deseados y anticipar probables riesgos.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Recopilar solo informes elaborados por organismos externos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto: '¿Qué favorece la moderación de talleres participativos?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La intervención exclusiva de personas que poseen autoridad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El predominio de intervinientes con mayor poder financiero.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Una sustitución del diálogo por decisiones institucionales.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La participación equitativa y el respeto entre integrantes.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto: '¿Qué exige el tratamiento de datos personales en campo?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Obtener autorización previa, expresa e informada del titular.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Exponer los nombres sin informar a sus respectivos titulares.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Difundir los datos de encuestas sin informar a participantes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Guardar fotografías sin explicar su finalidad a las personas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto: '¿Cuál es el propósito del enfoque diferencial?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Uniformar las intervenciones y evitar ajustes a cada sector.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Identificar desigualdades y atender necesidades específicas.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Priorizar un solo grupo sin considerar la diversidad social.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Aplicar idénticas medidas a todas las poblaciones del lugar.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto: '¿Qué caracteriza a los circuitos cortos de comercialización?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Incrementar los intermediarios entre el campo y los compradores.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Concentrar el comercio en mercados exteriores de gran distancia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Conectar a agricultores y consumidores con menos intermediarios.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Cancelar toda venta directa de productos en mercados campesinos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto: '¿Qué beneficio ecológico se atribuye a la agroforestería?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Conservar la biodiversidad y fomentar la fertilidad del suelo.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Sustituir la cobertura vegetal por producción sin más árboles.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Reducir la materia orgánica y el aporte de hojarasca al suelo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Disminuir la diversidad de especies en cada unidad productiva.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto: '¿Qué situación corresponde a un conflicto por uso del suelo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El registro de ingresos y egresos de los mercados campesinos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La colaboración entre instituciones durante la jornada común.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La comercialización inmediata de cosechas de una cooperativa.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La expansión de cultivos sobre áreas destinadas a protección.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto:
            '¿Cuál de las siguientes es una fuente de información primaria?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Un informe histórico elaborado años atrás por una institución.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Una entrevista realizada directamente a un vocero comunitario.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Un artículo técnico publicado sobre el desarrollo territorial.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Un registro de población ya procesado por una entidad oficial.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto: '¿Cuál es un ejemplo de información secundaria?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Una entrevista que se realiza a agricultores de una vereda.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Una encuesta aplicada a familias de la región agroforestal.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Un informe institucional previamente elaborado y publicado.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Una conversación grupal registrada durante un taller rural.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
