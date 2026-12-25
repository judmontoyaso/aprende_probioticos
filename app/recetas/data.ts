// Archivo de datos para las recetas probióticas
// En un entorno de producción, estos datos podrían venir de una API o CMS

export interface RecetaData {
  titulo: string;
  descripcion: string;
  imagenPrincipal: {
    src: string;
    alt: string;
  };
  fechaPublicacion: string;
  tiempoPreparacion: string;
  dificultad: 'Fácil' | 'Media' | 'Difícil';
  porciones: number;
  introduccion: string;
  ingredientes: {
    nombre: string;
    cantidad: string;
    nota?: string;
  }[];
  materialesRequeridos?: string[];
  instrucciones: {
    paso: string;
    descripcion: string;
    imagen?: {
      src: string;
      alt: string;
    };
  }[];
  consejos?: string[];
  beneficios: {
    titulo: string;
    descripcion: string;
  }[];
  probioticosPresentes: {
    nombre: string;
    descripcion: string;
  }[];
  variaciones?: {
    titulo: string;
    descripcion: string;
  }[];
  faq: {
    pregunta: string;
    respuesta: string;
  }[];
  notas?: string;
  beneficiosPrincipales?: string[];
}

interface RecetasData {
  [key: string]: RecetaData;
}

export const recetasData: RecetasData = {
  'yogur-casero': {
    titulo: 'Yogur casero para empezar',
    descripcion: 'Leche y un par de cucharadas de otro yogur. Es la mejor receta para empezar a fermentar.',
    imagenPrincipal: {
      src: '/images/yogurt-recetas.webp',
      alt: 'Yogur casero para principiantes en recipiente de vidrio con frutas frescas'
    },
    fechaPublicacion: '2024-05-12T00:00:00+00:00',
    tiempoPreparacion: '12-24 horas',
    dificultad: 'Fácil',
    porciones: 4,
    introduccion: `
      <p>Para hacer yogur basta leche y un par de cucharadas de otro yogur. Las bacterias del primero convierten la leche en más yogur mientras se mantiene tibia.</p><p>Lo único delicado es la temperatura: si la leche está demasiado caliente mata el cultivo, y si está fría no cuaja. Con un termómetro sale a la primera.</p>
    `,
    ingredientes: [
      {
        nombre: 'leche entera',
        cantidad: '1 litro',
        nota: 'preferiblemente orgánica'
      },
      {
        nombre: 'yogur natural con cultivos vivos',
        cantidad: '2 cucharadas',
        nota: 'como cultivo iniciador'
      }
    ],
    materialesRequeridos: [
      'Olla de acero inoxidable o esmaltada',
      'Termómetro de cocina',
      'Recipiente hermético de vidrio de 1 litro con tapa',
      'Manta o toalla gruesa',
      'Cuchara de madera o silicona'
    ],
    instrucciones: [
      {
        paso: 'Esterilizar el recipiente',
        descripcion: 'Lava bien el recipiente hermético de vidrio de 1 litro y su tapa. Esterilízalo sumergiéndolo en agua hirviendo durante 5 minutos, o pasándolo por el lavavajillas en ciclo caliente. Déjalo secar boca abajo sobre un paño limpio.',
        imagen: {
          src: '/images/frasco-esterilizado.webp',
          alt: 'Recipiente hermético de vidrio siendo esterilizado'
        }
      },
      {
        paso: 'Calentar la leche',
        descripcion: 'Vierte la leche en una olla y caliéntala a fuego medio-bajo hasta alcanzar 85°C (185°F). Mantén esta temperatura durante 5-10 minutos, removiendo ocasionalmente. Este paso desnaturaliza las proteínas de la leche, lo que resultará en un yogur más espeso.',
        imagen: {
          src: '/images/leche-en-estufa.webp',
          alt: 'Leche calentándose en una olla'
        }
      },
      {
        paso: 'Enfriar la leche',
        descripcion: 'Retira la olla del fuego y deja que la leche se enfríe hasta 43-46°C (110-115°F). Para acelerar este proceso, puedes sumergir parcialmente la olla en un baño de agua fría, removiendo constantemente.',
      },
      {
        paso: 'Añadir el cultivo iniciador',
        descripcion: 'Una vez que la leche alcance la temperatura adecuada, añade las 2 cucharadas de yogur natural. Mezcla suavemente hasta que esté completamente incorporado.',
        imagen: {
          src: '/images/cultivo-en-leche.webp',
          alt: 'Añadiendo cultivo iniciador a la leche'
        }
      },
      {
        paso: 'Transferir al recipiente hermético',
        descripcion: 'Vierte toda la mezcla en el recipiente hermético de vidrio de 1 litro. Cierra la tapa firmemente pero no excesivamente apretada para permitir que escape cualquier gas que se pueda formar durante la fermentación.'
      },
      {
        paso: 'Incubación',
        descripcion: 'Envuelve el recipiente en una manta o toalla gruesa y colócalo en un lugar cálido y sin corrientes de aire. Puedes usar el horno apagado con la luz encendida, una yogurtera, o simplemente un rincón cálido de tu cocina. Mantén la temperatura entre 38-45°C durante 6-12 horas.',
      },
      {
        paso: 'Verificar y refrigerar',
        descripcion: 'Después de 6-8 horas, verifica la consistencia del yogur. Debe tener una textura firme y un sabor ligeramente ácido. Si prefieres un sabor más fuerte, déjalo fermentar por 2-4 horas adicionales. Una vez listo, refrigera inmediatamente.',
      }
    ],
    consejos: [
      'Reserva 2 cucharadas de tu yogur casero para usar como cultivo iniciador en tu próximo lote.',
      'Para obtener un yogur más espeso, puedes filtrar el producto final a través de una gasa o un paño de muselina.',
      'Evita mezclar o agitar el yogur durante la incubación para no interrumpir el proceso de fermentación.',
      'Si prefieres un yogur más dulce, puedes añadir miel, frutas o mermelada casera al servirlo, no durante la fermentación.',
      'El recipiente hermético facilita el almacenamiento y permite servir directamente desde el mismo contenedor.'
    ],
    beneficios: [
      {
        titulo: 'Proteína y calcio',
        descripcion: 'Los mismos que la leche con la que lo haces.'
      },
      {
        titulo: 'Se digiere mejor que la leche',
        descripcion: 'Las bacterias gastan parte de la lactosa y, ya en el intestino, ayudan a digerir la que queda.'
      },
      {
        titulo: 'Sin azúcar añadido',
        descripcion: 'Lleva solo leche y cultivo. Lo endulzas tú, si quieres.'
      }
    ],
    probioticosPresentes: [
      {
        nombre: 'Lactobacillus bulgaricus',
        descripcion: 'Da la acidez y buena parte del aroma.'
      },
      {
        nombre: 'Streptococcus thermophilus',
        descripcion: 'Arranca la fermentación y ayuda a espesar.'
      },
      {
        nombre: 'Otros, según el yogur que uses',
        descripcion: 'Algunos yogures llevan bifidobacterias u otros cultivos añadidos. Pueden pasar a tu lote, pero no sabrás en qué cantidad.'
      }
    ],
    variaciones: [
      {
        titulo: 'Yogur griego casero',
        descripcion: 'Después de la fermentación, coloca el yogur en un colador forrado con tela de algodón o filtro de café y déjalo drenar en la nevera durante 2-4 horas. El líquido que se separa (suero) puede utilizarse en batidos o para fermentar otros alimentos.'
      },
      {
        titulo: 'Yogur de coco',
        descripcion: 'Sustituye la leche de vaca por leche de coco (preferiblemente alta en grasa). Ten en cuenta que necesitarás usar un cultivo iniciador más potente, ya que la fermentación puede ser más lenta.'
      },
      {
        titulo: 'Yogur de baja temperatura',
        descripcion: 'Fermenta a 38-40°C durante más tiempo, de 10 a 14 horas. Suele quedar más cremoso y suelta menos suero.'
      }
    ],
    faq: [
      {
        pregunta: '¿Por qué mi yogur quedó muy líquido?',
        respuesta: 'Esto puede deberse a varias razones: la leche no se calentó lo suficiente para desnaturalizar las proteínas, el cultivo iniciador no estaba activo, la temperatura de incubación fue demasiado alta o baja, o el tiempo de incubación fue insuficiente. Asegúrate de seguir cuidadosamente cada paso de la receta.'
      },
      {
        pregunta: '¿Puedo usar leche descremada o semidescremada?',
        respuesta: 'Sí, puedes usar cualquier tipo de leche, pero ten en cuenta que el contenido de grasa afectará la cremosidad del yogur. La leche entera producirá un yogur más cremoso y rico, mientras que la leche descremada resultará en un yogur más ligero y posiblemente menos espeso.'
      },
      {
        pregunta: '¿Cuánto tiempo dura el yogur casero en la nevera?',
        respuesta: 'El yogur casero generalmente se mantiene en buen estado durante 1-2 semanas en la nevera. Sin embargo, su acidez aumentará gradualmente con el tiempo. Conserva siempre el yogur en recipientes limpios y sellados, y desecha cualquier porción que muestre signos de moho o tenga un olor desagradable.'
      },
      {
        pregunta: '¿Puedo usar yogur comercial como cultivo iniciador?',
        respuesta: 'Sí, pero asegúrate de que el yogur contenga cultivos vivos y activos. Busca en la etiqueta frases como "contiene cultivos vivos" o "con cultivos activos". Evita yogures con muchos aditivos o tratados térmicamente después de la fermentación, ya que pueden contener menos bacterias viables.'
      },
      {
        pregunta: '¿Cuándo debería considerar usar cultivos puros en lugar de yogur comercial?',
        respuesta: 'Cuando hagas yogur a menudo y quieras que siempre salga igual. Sabrás qué bacterias lleva, pero hay que medir mejor la temperatura.'
      },
      {
        pregunta: '¿Por qué usar un solo recipiente hermético en lugar de varios frascos pequeños?',
        respuesta: 'Un recipiente de 1 litro es más práctico para principiantes: es más fácil de manejar, mantener limpio, y permite mejor control de temperatura durante la fermentación. Además, facilita el almacenamiento y permite servir directamente desde el mismo contenedor.'
      }
    ],
    notas: `Cuando la leche o la temperatura cambian, el resultado también. Anota qué hiciste en cada lote y repite el que más te guste.`,
    beneficiosPrincipales: ['Fácil', 'Proteína y calcio', 'Sin azúcar añadido']
  },

  'kefir-leche': {
    titulo: 'Kéfir de leche casero',
    descripcion: 'Leche, gránulos y un día de espera. Es el fermento más fácil de mantener, y los gránulos duran años.',
    imagenPrincipal: {
      src: '/images/kefir_photo.webp',
      alt: 'Vaso de kéfir de leche con gránulos en una cuchara de madera'
    },
    fechaPublicacion: '2026-12-25T00:00:00+00:00',
    tiempoPreparacion: '18-24 horas',
    dificultad: 'Fácil',
    porciones: 2,
    introduccion: `
      <p>El kéfir de leche se hace con unos gránulos blancos parecidos a la coliflor, que en Colombia y México se conocen como búlgaros. Son bacterias y levaduras que viven juntas y se alimentan de la lactosa.</p>
      <p>No hace falta calentar la leche ni controlar la temperatura con precisión. Si no tienes gránulos, mira <a href="/blog/donde-conseguir-granulos-kefir-scoby">dónde conseguirlos</a>.</p>
    `,
    ingredientes: [
      { nombre: 'gránulos de kéfir de leche', cantidad: '2 cucharadas', nota: 'vivos; los de agua no sirven' },
      { nombre: 'leche entera pasteurizada', cantidad: '500 ml', nota: 'mejor que no sea UHT' }
    ],
    materialesRequeridos: [
      'Frasco de vidrio de al menos 750 ml',
      'Tela fina o filtro de café y una banda elástica',
      'Colador de malla fina',
      'Cuchara de madera o silicona',
      'Botella limpia para guardarlo'
    ],
    instrucciones: [
      {
        paso: 'Lavar el material',
        descripcion: 'Lava el frasco, el colador y la cuchara con agua caliente y jabón. Aclara bien: los restos de jabón dañan los gránulos.'
      },
      {
        paso: 'Mezclar',
        descripcion: 'Pon los gránulos en el frasco y añade la leche. Deja un par de dedos libres arriba, porque sube un poco.'
      },
      {
        paso: 'Tapar y esperar',
        descripcion: 'Cubre con la tela y la banda. Déjalo entre 18 y 29 °C, lejos del sol, de 18 a 24 horas. Muévelo con suavidad una o dos veces.'
      },
      {
        paso: 'Comprobar',
        descripcion: 'Está listo cuando ha espesado y huele ácido, como un yogur líquido. Si ves suero amarillento separado, ha fermentado de más: se puede tomar, pero estará más ácido.'
      },
      {
        paso: 'Colar',
        descripcion: 'Pasa el kéfir por el colador, moviendo con la cuchara hasta que solo queden los gránulos. No hace falta lavarlos.'
      },
      {
        paso: 'Guardar y repetir',
        descripcion: 'Lleva el kéfir a la nevera y tómalo en una semana. Pon los gránulos en leche nueva para empezar otro lote.'
      }
    ],
    consejos: [
      'Los dos o tres primeros lotes con gránulos nuevos suelen salir flojos: tíralos y sigue.',
      'Con calor va más rápido. Empieza a mirarlo a las 12 horas.',
      'Si te sobra leche fermentada demasiado pronto, usa menos gránulos.',
      'Para un descanso de hasta dos semanas, guarda los gránulos en leche dentro de la nevera.',
      'Los gránulos crecen. Regala los que te sobren o añádelos a un batido.'
    ],
    beneficios: [
      { titulo: 'Proteína y calcio', descripcion: 'Los mismos que la leche con la que lo haces.' },
      { titulo: 'Menos lactosa que la leche', descripcion: 'Los gránulos gastan una parte. A algunas personas con intolerancia les sienta bien; prueba con poca cantidad.' },
      { titulo: 'Muy útil en la cocina', descripcion: 'Sirve en batidos, aderezos, marinados y masas en lugar del yogur líquido.' }
    ],
    probioticosPresentes: [
      { nombre: 'Lactobacilos y otras bacterias lácticas', descripcion: 'Acidifican y espesan la leche. Las especies cambian de unos gránulos a otros.' },
      { nombre: 'Levaduras', descripcion: 'Aportan un poco de gas, aroma y una cantidad muy pequeña de alcohol.' }
    ],
    variaciones: [
      { titulo: 'Más espeso', descripcion: 'Cuélalo en un paño limpio dentro de la nevera durante unas horas. Queda como un queso para untar.' },
      { titulo: 'Con fruta', descripcion: 'Bate el kéfir ya colado con fruta. Nunca añadas fruta con los gránulos dentro.' },
      { titulo: 'Con gas', descripcion: 'Una vez colado, déjalo en una botella cerrada a temperatura ambiente unas 12 horas y luego a la nevera. Ábrela con cuidado.' }
    ],
    faq: [
      { pregunta: '¿Puedo usar leche vegetal?', respuesta: 'Los gránulos necesitan lactosa. Aguantan algún lote en leche de coco, pero se debilitan: devuélvelos a leche de vaca, cabra u oveja entre uno y otro. Si no tomas lácteos, haz kéfir de agua, que usa otros gránulos.' },
      { pregunta: '¿Se puede usar metal?', respuesta: 'Un colador o una cuchara de acero inoxidable no dañan los gránulos por un contacto breve. Evita el aluminio y el cobre, y no fermentes en recipientes de metal.' },
      { pregunta: '¿Cómo sé si se ha estropeado?', respuesta: 'Por moho con pelusa de cualquier color, manchas rosas o un olor a podrido. En ese caso tira también los gránulos. Que esté muy ácido o se separe el suero es normal.' },
      { pregunta: '¿Cuánto puedo tomar?', respuesta: 'Empieza con medio vaso al día y sube si te sienta bien. Es normal notar algo más de gases los primeros días.' }
    ],
    notas: `Usa siempre leche pasteurizada. Si estás en el embarazo o tienes las defensas bajas, consulta antes de tomar fermentados caseros.`,
    beneficiosPrincipales: ['Fácil de mantener', 'Proteína y calcio', 'Listo en un día']
  },

  'kefir-agua': {
    titulo: 'Kéfir de agua con panela',
    descripcion: 'Una bebida con gas y sin lácteos, hecha con aguapanela y gránulos de kéfir de agua.',
    imagenPrincipal: {
      src: '/images/kefir_recetas.webp',
      alt: 'Kéfir de agua con aguapanela en botella de vidrio con limón'
    },
    fechaPublicacion: '2024-05-15T00:00:00+00:00',
    tiempoPreparacion: '48-72 horas',
    dificultad: 'Fácil',
    porciones: 6,
    introduccion: `
      <p>El kéfir de agua es una bebida fermentada sin lácteos, ligera y con gas. Se hace con gránulos, también llamados tibicos, que se alimentan de azúcar.</p><p>Esta versión usa panela. Además de dulzor, aporta minerales que a los gránulos les vienen bien, y deja un sabor tostado muy distinto al del azúcar blanco.</p>
    `,
    ingredientes: [
      {
        nombre: 'agua filtrada',
        cantidad: '1 litro',
        nota: 'libre de cloro, a temperatura ambiente'
      },
      {
        nombre: 'gránulos de kéfir de agua',
        cantidad: '3-4 cucharadas',
        nota: 'hidratados y activos'
      },
      {
        nombre: 'panela rallada o en polvo',
        cantidad: '3-4 cucharadas',
        nota: 'aguapanela tradicional, fuente de minerales'
      },
      {
        nombre: 'limón criollo',
        cantidad: '1/2 unidad',
        nota: 'preferiblemente orgánico, para acidez natural'
      },
      {
        nombre: 'jengibre fresco (opcional)',
        cantidad: '1 rodaja pequeña',
        nota: 'para sabor y propiedades digestivas'
      },
      {
        nombre: 'higos secos o dátiles',
        cantidad: '2-3 unidades',
        nota: 'opcional, aportan minerales adicionales'
      }
    ],
    materialesRequeridos: [
      'Frasco de vidrio de 1.5 litros',
      'Colador de plástico o acero inoxidable',
      'Cuchara de madera o plástico',
      'Tela o filtro de café',
      'Banda elástica',
      'Botellas de vidrio con tapa hermética'
    ],
    instrucciones: [
      {
        paso: 'Preparar agua de panela',
        descripcion: 'Disuelve completamente la panela rallada en el agua filtrada a temperatura ambiente. Revuelve bien hasta que no queden grumos. La panela se disuelve más lentamente que el azúcar, así que ten paciencia. El agua debe quedar con un color dorado claro y sabor dulce suave.',
        imagen: {
          src: '/images/aguapanela-kefir.webp',
          alt: 'Disolviendo panela en agua para kéfir'
        }
      },
      {
        paso: 'Añadir gránulos y saborizantes',
        descripcion: 'Coloca los gránulos de kéfir en el frasco con el agua de panela. Añade el medio limón (exprímelo ligeramente), la rodaja de jengibre si la usas, y los higos secos o dátiles. Estos ingredientes aportan acidez natural y minerales que nutren los gránulos.',
        imagen: {
          src: '/images/kefir-frasco.webp',
          alt: 'Gránulos de kéfir de agua en agua de panela'
        }
      },
      {
        paso: 'Cubrir y fermentar primera fase',
        descripcion: 'Cubre el frasco con una tela transpirable o filtro de café asegurado con banda elástica. La aguapanela fermentará más vigorosamente que el azúcar común. Fermenta a temperatura ambiente (20-25°C) durante 24-48 horas. Notarás burbujas y un aroma ligeramente dulce-ácido.',
      },
      {
        paso: 'Colar y evaluar fermentación',
        descripcion: 'Cuela el kéfir a través del colador, separando cuidadosamente los gránulos del líquido fermentado. El líquido debe tener un sabor ligeramente ácido, efervescente y menos dulce que al inicio. Reserva los gránulos para el siguiente lote - estarán más activos gracias a los minerales de la panela.',
      },
      {
        paso: 'Segunda fermentación para carbonatación',
        descripcion: 'Embotella el kéfir en botellas de vidrio hermético. Puedes añadir una pizca más de panela o frutas para saborizar. Fermenta 12-24 horas adicionales a temperatura ambiente para mayor carbonatación, luego refrigera. El kéfir con aguapanela desarrolla una efervescencia natural muy agradable.',
      }
    ],
    consejos: [
      'La panela se disuelve más lentamente que el azúcar refinado - revuelve bien y ten paciencia.',
      'Los gránulos prosperan mejor con panela debido a su contenido mineral natural.',
      'Si los gránulos se multiplican (cosa común con aguapanela), compártelos con amigos.',
      'Para conservar gránulos, mantenlos en agua con panela en la nevera hasta por 2 semanas.',
      'El jengibre fresco añade propiedades digestivas y un toque picante muy agradable.',
      'Prueba panelas de diferentes regiones - cada una aporta sabores únicos.',
      'El kéfir con aguapanela fermenta más rápido en clima tropical - vigila los tiempos.'
    ],
    beneficios: [
      {
        titulo: 'Una alternativa a los refrescos',
        descripcion: 'Tiene gas y sabor. Queda parte del azúcar que pusiste: cuanto más fermenta, menos dulce.'
      },
      {
        titulo: 'Sin lactosa ni ingredientes animales',
        descripcion: 'Sirve si no tomas leche.'
      },
      {
        titulo: 'Siempre hay para otro lote',
        descripcion: 'Los gránulos se reutilizan y crecen con el tiempo.'
      }
    ],
    probioticosPresentes: [
      {
        nombre: 'Bacterias lácticas',
        descripcion: 'Varias especies de lactobacilos, que dan la acidez. Cuáles, depende de tus gránulos.'
      },
      {
        nombre: 'Bacterias acéticas',
        descripcion: 'Aportan un punto parecido al vinagre.'
      },
      {
        nombre: 'Levaduras, como Saccharomyces cerevisiae',
        descripcion: 'Producen el gas y un poco de alcohol.'
      }
    ],
    variaciones: [
      {
        titulo: 'Kéfir de agua de coco',
        descripcion: 'Sustituye el agua normal por agua de coco natural. Reduce el azúcar a 1-2 cucharadas ya que el agua de coco ya contiene azúcares naturales. El resultado es más rico en electrolitos.'
      },
      {
        titulo: 'Kéfir sabor jengibre-limón',
        descripcion: 'En la segunda fermentación, añade rodajas de jengibre fresco y limón. Fermenta 12-24 horas para desarrollar un sabor picante y refrescante con propiedades adicionales antiinflamatorias.'
      },
      {
        titulo: 'Kéfir de frutas estacionales',
        descripcion: 'Durante la segunda fermentación, añade frutas de temporada como fresas, duraznos o arándanos. Machácalas ligeramente para liberar sus jugos y sabores naturales.'
      }
    ],
    faq: [
      {
        pregunta: '¿Dónde puedo conseguir gránulos de kéfir de agua?',
        respuesta: 'Los gránulos se pueden obtener de otros cultivadores (comunidades en línea los comparten), tiendas especializadas en fermentación, o puedes comprarlos deshidratados en línea. Una vez que tengas gránulos saludables, se multiplicarán y tendrás una fuente continua.'
      },
      {
        pregunta: '¿Cómo sé si mis gránulos están saludables?',
        respuesta: 'Los gránulos saludables son de color blanco translúcido, tienen una textura firme pero gelatinosa, y producen una fermentación activa con burbujas visibles. Si se vuelven marrones, blandos o no producen burbujas después de 48 horas, pueden estar dañados.'
      },
      {
        pregunta: '¿Puedo usar azúcar blanca regular?',
        respuesta: 'Sí, aunque el azúcar orgánico o de caña es preferible. Evita edulcorantes artificiales, miel (tiene propiedades antibacterianas) o azúcar con aditivos. Los gránulos necesitan azúcar real para alimentarse y mantener su vitalidad.'
      },
      {
        pregunta: '¿Qué hago si mi kéfir tiene moho?',
        respuesta: 'Si ves moho peludo (generalmente verde, azul o negro) en la superficie, desecha todo el lote incluyendo los gránulos. El moho indica contaminación y puede ser peligroso. Esteriliza todos los utensilios antes de comenzar con gránulos nuevos.'
      },
      {
        pregunta: '¿Por qué usar aguapanela en lugar de azúcar común?',
        respuesta: 'La aguapanela aporta minerales naturales (hierro, calcio, potasio) que les vienen bien a los gránulos, y la fermentación suele ser más activa. Además, conecta con tradiciones alimentarias latinoamericanas y tiene un sabor más complejo y agradable.'
      },
      {
        pregunta: '¿Dónde consigo panela de buena calidad?',
        respuesta: 'Busca panela orgánica en tiendas naturistas, mercados campesinos o supermercados en la sección de productos naturales. La panela artesanal de trapiche tradicional es ideal. Evita panelas muy refinadas o con aditivos.'
      }
    ],
    notas: `Lleva algo de alcohol, que sube con el calor, el azúcar y el tiempo en botella cerrada. Abre las botellas con cuidado y a diario durante la segunda fermentación.`,
    beneficiosPrincipales: ['Sin lácteos', 'Con gas natural', 'Los gránulos se reutilizan']
  },

  'chucrut-casero': {
    titulo: 'Chucrut casero tradicional',
    descripcion: 'Repollo, sal y tres o cuatro semanas. Crujiente, ácido y muy barato.',
    imagenPrincipal: {
      src: '/images/churcrut-recetas.webp',
      alt: 'Chucrut casero en frasco de vidrio con repollo fresco'
    },
    fechaPublicacion: '2024-05-18T00:00:00+00:00',
    tiempoPreparacion: '3-4 semanas',
    dificultad: 'Media',
    porciones: 8,
    introduccion: `
      <p>Repollo, sal y tiempo. La sal saca el agua del repollo y las bacterias que ya vivían en sus hojas hacen el resto: producen ácido, lo conservan y le dan su sabor.</p><p>Hay dos reglas que no se negocian: pesar la sal y mantener el repollo siempre bajo el líquido.</p>
    `,
    ingredientes: [
      {
        nombre: 'repollo blanco fresco',
        cantidad: '1 cabeza grande (2-3 kg)',
        nota: 'orgánico preferiblemente'
      },
      {
        nombre: 'sal marina sin refinar',
        cantidad: '2-3 cucharadas',
        nota: 'sin yodo ni aditivos'
      },
      {
        nombre: 'semillas de comino',
        cantidad: '1 cucharadita',
        nota: 'opcional, para sabor tradicional'
      },
      {
        nombre: 'bayas de enebro',
        cantidad: '3-4 unidades',
        nota: 'opcional, sabor tradicional alemán'
      }
    ],
    materialesRequeridos: [
      'Cuchillo grande y afilado',
      'Tabla de cortar amplia',
      'Rallador o mandolina (opcional)',
      'Tazón grande para mezclar',
      'Frascos de vidrio de boca ancha',
      'Peso de fermentación o piedra limpia',
      'Tela o filtro de café',
      'Banda elástica'
    ],
    instrucciones: [
      {
        paso: 'Preparar el repollo',
        descripcion: 'Retira las hojas exteriores del repollo y reserva 2-3 hojas enteras y limpias. Corta el repollo en cuartos, retira el corazón duro y córtalo en tiras finas de 2-3mm. La consistencia debe ser uniforme para una fermentación pareja.',
        imagen: {
          src: '/images/chucrtu-cortar.webp',
          alt: 'Repollo cortado en tiras finas para chucrut'
        }
      },
      {
        paso: 'Salar y masajear',
        descripcion: 'Coloca el repollo cortado en un tazón grande y espolvorea con sal. Masajea vigorosamente con las manos durante 5-10 minutos hasta que el repollo libere su jugo natural y se ablande considerablemente. Debe formar su propia salmuera.',
        imagen: {
          src: '/images/chucrut-masajear.webp',
          alt: 'Masajeando repollo con sal para extraer jugos'
        }
      },
      {
        paso: 'Añadir especias',
        descripcion: 'Si usas especias como comino o bayas de enebro, mézclalas uniformemente con el repollo salado. Estas especias no solo añaden sabor sino que también tienen propiedades antimicrobianas que ayudan en la fermentación.',
      },
      {
        paso: 'Empacar en frascos',
        descripcion: 'Transfiere el repollo y todo su líquido a frascos de vidrio limpios. Presiona firmemente con un utensilio limpio para eliminar burbujas de aire y asegurar que el repollo esté completamente cubierto por su propia salmuera. Deja 3-5cm de espacio en la parte superior.',
      },
      {
        paso: 'Crear sello anaeróbico',
        descripcion: 'Coloca una hoja de repollo reservada sobre la superficie para cubrir completamente el repollo cortado. Coloca un peso limpio (puede ser una piedra hervida, un frasco pequeño con agua, o un peso específico de fermentación) para mantener todo sumergido bajo la salmuera.',
      },
      {
        paso: 'Cubrir y fermentar',
        descripcion: 'Cubre con tela o filtro de café asegurado con banda elástica. Fermenta a temperatura ambiente (20-24°C) durante 3-4 semanas. Los primeros días revisita diariamente para presionar hacia abajo si es necesario y asegurar que permanezca sumergido.',
      },
      {
        paso: 'Probar y refrigerar',
        descripcion: 'Después de 3 semanas, prueba el chucrut. Debe tener un sabor ácido agradable y textura crujiente. Cuando alcance el sabor deseado, retira los pesos y hojas superiores, y refrigera para ralentizar la fermentación.',
      }
    ],
    consejos: [
      'El repollo debe estar siempre cubierto por salmuera para prevenir moho. Si se evapora, añade salmuera (1 cucharada de sal por taza de agua).',
      'No uses sal con yodo o aditivos antiaglomerantes, pueden inhibir la fermentación.',
      'Un poco de espuma blanca en la superficie es normal, pero moho peludo indica contaminación.',
      'La temperatura ambiente afecta la velocidad: más frío = más lento, más cálido = más rápido.',
      'El chucrut estará listo cuando tenga el sabor ácido deseado y mantenga cierta textura crujiente.',
      'Mantén utensilios limpios pero no necesitas esterilizar - las bacterias naturales del repollo harán el trabajo.'
    ],
    beneficios: [
      {
        titulo: 'Fibra y vitamina C',
        descripcion: 'Las del repollo. Parte de la vitamina C se pierde con el tiempo.'
      },
      {
        titulo: 'Llega vivo a la mesa',
        descripcion: 'Si no lo calientas. El de lata o frasco a temperatura ambiente está pasteurizado.'
      },
      {
        titulo: 'Dura meses',
        descripcion: 'En la nevera y cubierto por su líquido.'
      }
    ],
    probioticosPresentes: [
      {
        nombre: 'Leuconostoc mesenteroides',
        descripcion: 'Empieza la fermentación los primeros días y produce gas.'
      },
      {
        nombre: 'Lactobacillus brevis',
        descripcion: 'Toma el relevo cuando sube la acidez.'
      },
      {
        nombre: 'Lactobacillus plantarum',
        descripcion: 'Termina el trabajo y deja el sabor ácido final.'
      }
    ],
    variaciones: [
      {
        titulo: 'Chucrut rojo',
        descripcion: 'Usa repollo morado en lugar de blanco. Queda de un color rosa intenso.'
      },
      {
        titulo: 'Chucrut con zanahorias',
        descripcion: 'Añade zanahorias ralladas (10-15% del peso del repollo) para color, dulzor natural y beta-caroteno adicional.'
      },
      {
        titulo: 'Chucrut picante',
        descripcion: 'Incorpora chiles jalapeños cortados finos o hojuelas de chile rojo para una versión con patada picante y beneficios adicionales del capsicum.'
      },
      {
        titulo: 'Chucrut con manzana',
        descripcion: 'Añade manzanas cortadas en juliana para un sabor más dulce y complejo. Las manzanas aportan pectina natural que puede mejorar la textura.'
      }
    ],
    faq: [
      {
        pregunta: '¿Cómo sé si mi chucrut se está fermentando correctamente?',
        respuesta: 'Deberías ver burbujas pequeñas subiendo después de 1-3 días, el líquido se volverá turbio, desarrollará un aroma ácido agradable, y el color del repollo se volverá más apagado. Estos son signos normales de fermentación activa.'
      },
      {
        pregunta: '¿Qué hago si aparece moho en mi chucrut?',
        respuesta: 'Si ves moho peludo (verde, azul, negro) en la superficie, desecha todo el lote. El moho indica contaminación peligrosa. Para prevenir: mantén todo sumergido, usa sal suficiente, y mantén utensilios limpios.'
      },
      {
        pregunta: '¿Puedo hacer chucrut sin sal?',
        respuesta: 'No se recomienda. La sal es esencial para extraer agua del repollo, crear un ambiente seguro para fermentación, e inhibir bacterias dañinas. Sin sal adecuada, el riesgo de contaminación aumenta significativamente.'
      },
      {
        pregunta: '¿Cuánto tiempo dura el chucrut en la nevera?',
        respuesta: 'El chucrut bien fermentado puede durar 6 meses o más en refrigeración. Su acidez lo preserva naturalmente. Con el tiempo puede volverse más ácido y perder algo de textura, pero sigue siendo seguro y nutritivo.'
      },
      {
        pregunta: '¿Debo hervir el chucrut antes de comerlo?',
        respuesta: 'No hace falta. El calor mata las bacterias. Puedes comerlo crudo como condimento o añadirlo a platos calientes al final de la cocción.'
      }
    ],
    notas: `Lleva bastante sal: tómalo como acompañamiento, no como plato. Si aparece moho con pelusa o la textura es babosa, tira el lote.`,
    beneficiosPrincipales: ['Fibra y vitamina C', 'Llega vivo a la mesa', 'Dura meses']
  },

  'kombucha-casa': {
    titulo: 'Kombucha casera',
    descripcion: 'Té dulce que se vuelve ácido y con gas gracias a un SCOBY, en una o dos semanas.',
    imagenPrincipal: {
      src: '/images/kombucha-recetas.webp',
      alt: 'Kombucha casera en botella de vidrio con SCOBY flotando'
    },
    fechaPublicacion: '2024-05-20T00:00:00+00:00',
    tiempoPreparacion: '7-14 días',
    dificultad: 'Media',
    porciones: 8,
    introduccion: `
      <p>La kombucha es té azucarado que fermenta gracias a un SCOBY, una película donde conviven bacterias y levaduras. En una o dos semanas el té dulce se vuelve ácido y con algo de gas.</p><p>El punto lo decides tú: a los siete días es más dulce y a los catorce se acerca al vinagre.</p>
    `,
    ingredientes: [
      {
        nombre: 'agua filtrada',
        cantidad: '1 litro',
        nota: 'libre de cloro'
      },
      {
        nombre: 'té negro o verde',
        cantidad: '4 bolsitas o 2 cucharadas',
        nota: 'orgánico preferiblemente'
      },
      {
        nombre: 'azúcar blanca o de caña',
        cantidad: '4 cucharadas',
        nota: 'alimento para el SCOBY'
      },
      {
        nombre: 'SCOBY saludable',
        cantidad: '1 unidad',
        nota: 'con líquido iniciador'
      },
      {
        nombre: 'kombucha sin pasteurizar',
        cantidad: '200ml',
        nota: 'líquido iniciador ácido'
      }
    ],
    materialesRequeridos: [
      'Frasco de vidrio de boca ancha (1.5L)',
      'Tela transpirable o filtro de café',
      'Banda elástica',
      'Colador de plástico',
      'Botellas de vidrio hermético',
      'Embudo',
      'Utensilios no metálicos'
    ],
    instrucciones: [
      {
        paso: 'Preparar té endulzado',
        descripcion: 'Hierve el agua y prepara un té fuerte con las bolsitas o té suelto durante 10-15 minutos. Disuelve completamente el azúcar mientras el té está caliente. Deja enfriar completamente a temperatura ambiente - el calor puede dañar el SCOBY.',
        imagen: {
          src: '/images/azucar-kombucha.webp',
          alt: 'Preparando té endulzado para kombucha'
        }
      },
      {
        paso: 'Añadir SCOBY y líquido iniciador',
        descripcion: 'Con las manos limpias o pinzas no metálicas, coloca el SCOBY en el frasco con el té frío. Añade el líquido iniciador (kombucha sin pasteurizar). Este líquido ácido protege la nueva fermentación de bacterias dañinas.',
        imagen: {
          src: '/images/scoby-kombucha.webp',
          alt: 'SCOBY flotando en té para kombucha'
        }
      },
      {
        paso: 'Cubrir y fermentar',
        descripcion: 'Cubre el frasco con tela transpirable asegurada con banda elástica. El SCOBY necesita oxígeno pero debe estar protegido de contaminantes. Fermenta en lugar cálido (22-26°C) alejado de luz directa durante 7-14 días.',
      },
      {
        paso: 'Probar y decidir',
        descripcion: 'Después de 5-7 días, prueba con una pajita o cuchara limpia no metálica. Debe tener equilibrio entre dulce y ácido, con ligera efervescencia. Continúa fermentando hasta alcanzar el sabor deseado.',
      },
      {
        paso: 'Cosechar y preparar segunda fermentación',
        descripcion: 'Reserva el SCOBY y 200ml de kombucha para el próximo lote. Cuela el resto y embotella en frascos hermético. Para segunda fermentación (más carbonatación), deja 24-48 horas a temperatura ambiente antes de refrigerar.',
      },
      {
        paso: 'Saborizar (opcional)',
        descripcion: 'En la segunda fermentación puedes añadir frutas, hierbas, especias o jugos naturales. Jengibre, frutas del bosque, limón, o hibisco son opciones populares. Experimenta con pequeñas cantidades.',
      }
    ],
    consejos: [
      'Nunca uses utensilios de metal en contacto directo con el SCOBY - puede dañarlo.',
      'Un SCOBY saludable flota, se hunde parcialmente, o forma uno nuevo en la superficie.',
      'Manchas marrones en el SCOBY son normales; moho peludo indica contaminación.',
      'Guarda SCOBYs extra en "hotel SCOBY" - frasco con kombucha fuerte en la nevera.',
      'La temperatura ambiente afecta la fermentación: más cálido = más rápido.',
      'Mantén un pH entre 2.5-3.5 para seguridad - usa tiras de pH si tienes dudas.'
    ],
    beneficios: [
      {
        titulo: 'Una alternativa a los refrescos',
        descripcion: 'Ácida, con gas y con menos azúcar que la mayoría si la dejas fermentar lo suficiente.'
      },
      {
        titulo: 'Compuestos del té',
        descripcion: 'Conserva parte de los polifenoles, y también la cafeína.'
      },
      {
        titulo: 'Barata',
        descripcion: 'Un lote cuesta poco más que el té y el azúcar.'
      }
    ],
    probioticosPresentes: [
      {
        nombre: 'Bacterias acéticas',
        descripcion: 'Komagataeibacter, que forma el SCOBY, y Gluconobacter. Dan la acidez.'
      },
      {
        nombre: 'Levaduras',
        descripcion: 'Convierten el azúcar en gas y un poco de alcohol, que las bacterias transforman en ácido.'
      },
      {
        nombre: 'Lactobacilos',
        descripcion: 'Aparecen en algunas kombuchas y en otras no.'
      }
    ],
    variaciones: [
      {
        titulo: 'Kombucha de té verde',
        descripcion: 'Usa solo té verde para una kombucha más suave, rica en EGCG y con color más claro. El SCOBY puede volverse más claro con el tiempo.'
      },
      {
        titulo: 'Kombucha de hierbas',
        descripcion: 'Combina té base (negro/verde) con hierbas como rooibos, hibisco, o manzanilla. Máximo 25% de hierbas para mantener nutrientes para el SCOBY.'
      },
      {
        titulo: 'Jun (kombucha de miel)',
        descripcion: 'Variación tradicional que usa miel cruda en lugar de azúcar y té verde. Requiere cultivo específico de Jun y produce sabor más delicado.'
      },
      {
        titulo: 'Kombucha continua',
        descripcion: 'Sistema donde cosechas parte de la kombucha regularmente y añades té fresco, manteniendo fermentación continua sin interrupciones.'
      }
    ],
    faq: [
      {
        pregunta: '¿Dónde puedo conseguir un SCOBY?',
        respuesta: 'Puedes obtener SCOBYs de otros cultivadores (comunidades en línea), comprarlos deshidratados, o cultivar uno desde kombucha comercial sin pasteurizar dejándola fermentar en un frasco cubierto durante 2-4 semanas.'
      },
      {
        pregunta: '¿Es normal que mi SCOBY cambie de forma o color?',
        respuesta: 'Sí, los SCOBYs son organismos vivos que cambian constantemente. Pueden volverse más gruesos, cambiar de color según el té usado, desarrollar hebras marrones, o formar capas múltiples. Mientras no tengan moho peludo, son normales.'
      },
      {
        pregunta: '¿Cuánto alcohol contiene la kombucha casera?',
        respuesta: 'La kombucha casera típicamente contiene 0.5-3% de alcohol, similar a algunos productos comerciales. Fermentaciones más largas o segundas fermentaciones pueden aumentar ligeramente el contenido alcohólico.'
      },
      {
        pregunta: '¿Puedo usar edulcorantes artificiales o miel?',
        respuesta: 'No uses edulcorantes artificiales - el SCOBY no puede procesarlos y morirá. La miel cruda tiene propiedades antibacterianas que pueden dañar el SCOBY. Usa azúcar blanca, de caña, o azúcar de coco para mejores resultados.'
      },
      {
        pregunta: '¿Qué hago si mi kombucha está demasiado ácida?',
        respuesta: 'Kombucha muy ácida indica sobre-fermentación. Puedes usarla como vinagre, diluirla con agua o té frío, o usar menos líquido iniciador y fermentar menos tiempo en futuros lotes.'
      }
    ],
    notas: `No la recomendamos en el embarazo, en niños ni con las defensas bajas: lleva algo de alcohol y no está pasteurizada. Para el resto, medio vaso al día es una buena cantidad para empezar.`,
    beneficiosPrincipales: ['Menos dulce que un refresco', 'Con gas natural', 'Barata']
  },

  'miso-casero': {
    titulo: 'Miso casero de soya',
    descripcion: 'Una pasta japonesa de soya, sal y koji. Se prepara en una tarde y madura durante meses.',
    imagenPrincipal: {
      src: '/images/miso-recetas.webp',
      alt: 'Miso casero en recipiente de bambú con soya fermentada'
    },
    fechaPublicacion: '2024-05-22T00:00:00+00:00',
    tiempoPreparacion: '6-12 meses',
    dificultad: 'Difícil',
    porciones: 20,
    introduccion: `
      <p>El miso es una pasta de soya, sal y koji, un arroz cultivado con el hongo <em>Aspergillus oryzae</em>. Se prepara en una tarde y se olvida durante meses.</p><p>En ese tiempo el koji rompe las proteínas de la soya y aparece el umami. Es el proyecto más largo de esta página y uno de los más fáciles de guardar: dura años.</p>
    `,
    ingredientes: [
      {
        nombre: 'soya amarilla seca',
        cantidad: '500g',
        nota: 'orgánica, remojada 12-24 horas'
      },
      {
        nombre: 'koji (Aspergillus oryzae)',
        cantidad: '250g',
        nota: 'arroz inoculado con koji'
      },
      {
        nombre: 'sal marina sin refinar',
        cantidad: '125g',
        nota: 'aproximadamente 12-13% del peso total'
      },
      {
        nombre: 'líquido de cocción de soya',
        cantidad: '200-300ml',
        nota: 'según necesidad de humedad'
      }
    ],
    materialesRequeridos: [
      'Olla grande para cocinar soya',
      'Procesador de alimentos o machacador',
      'Recipiente de fermentación (cerámica, vidrio o plástico grado alimentario)',
      'Papel film o tapa hermética',
      'Peso para prensar',
      'Termómetro',
      'Balanza de cocina'
    ],
    instrucciones: [
      {
        paso: 'Preparar la soya',
        descripcion: 'Remoja las soyas secas en abundante agua durante 12-24 horas. Deben triplicar su tamaño. Cocina en olla a presión durante 45 minutos o hierve durante 3-4 horas hasta que estén muy blandas - deben aplastarse fácilmente con los dedos.',
        imagen: {
          src: '/images/soya-seca.webp',
          alt: 'Soyas cocidas muy blandas para miso'
        }
      },
      {
        paso: 'Enfriar y machacar',
        descripcion: 'Escurre las soyas reservando el líquido de cocción. Deja enfriar a temperatura corporal (37°C). Machaca completamente hasta obtener una pasta uniforme. Puedes usar procesador de alimentos, pero la textura tradicional incluye algunos trozos pequeños.',
      },
      {
        paso: 'Preparar mezcla de sal y koji',
        descripcion: 'Mezcla íntimamente el koji con la sal hasta que esté uniformemente distribuida. Esta mezcla se llama "shio-koji" y es fundamental para una fermentación exitosa.',
        imagen: {
          src: '/images/koji-sal.webp',
          alt: 'Koji mezclado con sal para miso'
        }
      },
      {
        paso: 'Combinar ingredientes',
        descripcion: 'Mezcla la pasta de soya con la mezcla de koji y sal. Añade líquido de cocción gradualmente hasta obtener consistencia de masa moldeable - debe mantenerse unida pero no estar líquida. La textura debe ser similar a plastilina húmeda.',
      },
      {
        paso: 'Formar y empacar',
        descripcion: 'Forma bolas del tamaño de un puño con la mezcla y láncalas vigorosamente contra el fondo del recipiente de fermentación para eliminar bolsas de aire. Presiona firmemente para crear una superficie uniforme. Aplana la superficie y crea una depresión ligera en el centro.',
      },
      {
        paso: 'Cubrir y pesar',
        descripcion: 'Cubre la superficie directamente con papel film presionando para eliminar aire. Coloca un peso uniforme (2-3 kg) sobre toda la superficie. Esto previene oxidación y mantiene ambiente anaeróbico ideal.',
      },
      {
        paso: 'Fermentar pacientemente',
        descripcion: 'Fermenta en lugar fresco (15-20°C) y oscuro durante 6-12 meses mínimo. Miso más joven (6 meses) es más dulce; miso más viejo (1-3 años) desarrolla sabores más complejos y profundos. Revisa ocasionalmente por moho superficial.',
      },
      {
        paso: 'Cosechar y usar',
        descripcion: 'Después del tiempo mínimo, prueba el miso. Debe tener aroma rico, color más oscuro, y sabor complejo salado-dulce. Transfiere a recipientes más pequeños y refrigera para uso diario.',
      }
    ],
    consejos: [
      'El koji es esencial - búscalo en tiendas asiáticas especializadas o proveedores en línea.',
      'Mantén todo muy limpio pero no esterilizado - necesitas las bacterias naturales.',
      'Un poco de líquido marrón en la superficie (tamari) es normal y delicioso.',
      'Si aparece moho blanco peludo, retíralo cuidadosamente - moho negro o verde requiere descartar todo.',
      'La temperatura ambiente afecta dramáticamente el sabor final del miso.',
      'Tradicionales recipientes de madera (cedar) dan mejor sabor, pero cerámica o vidrio funcionan bien.',
      'Paciencia es clave - miso verdaderamente excelente toma años, no meses.'
    ],
    beneficios: [
      {
        titulo: 'Mucho sabor con poca cantidad',
        descripcion: 'Una cucharadita sazona un plato y puedes quitar otra sal.'
      },
      {
        titulo: 'Proteína de soya',
        descripcion: 'En la cantidad que se usa, aporta poca.'
      },
      {
        titulo: 'Se conserva mucho tiempo',
        descripcion: 'La sal lo protege durante meses o años en la nevera.'
      }
    ],
    probioticosPresentes: [
      {
        nombre: 'Aspergillus oryzae',
        descripcion: 'El hongo del koji. Hace el trabajo al principio, con sus enzimas.'
      },
      {
        nombre: 'Tetragenococcus halophilus',
        descripcion: 'Bacteria que soporta mucha sal y añade acidez.'
      },
      {
        nombre: 'Levaduras resistentes a la sal',
        descripcion: 'Dan aroma durante la maduración.'
      }
    ],
    variaciones: [
      {
        titulo: 'Miso blanco (Shiro Miso)',
        descripcion: 'Usa más koji y menos sal (8-10%). Fermenta solo 6 meses para sabor más dulce y suave. Color más claro y textura más cremosa.'
      },
      {
        titulo: 'Miso de cebada (Mugi Miso)',
        descripcion: 'Sustituye parte del koji de arroz por koji de cebada. Produce sabor más rústico y textura ligeramente más gruesa.'
      },
      {
        titulo: 'Miso oscuro (Aka Miso)',
        descripcion: 'Usa más sal (15-18%) y fermenta 2-3 años. Desarrolla color muy oscuro y sabor intensamente complejo y salado.'
      },
      {
        titulo: 'Miso de garbanzos',
        descripcion: 'Alternativa libre de soya usando garbanzos. El proceso es similar pero el sabor resultante es diferente - más suave y menos umami.'
      }
    ],
    faq: [
      {
        pregunta: '¿Dónde puedo conseguir koji starter?',
        respuesta: 'Busca en tiendas asiáticas especializadas, proveedores de fermentación en línea, o tiendas de ingredientes japoneses. También puedes hacer koji casero inoculando arroz cocido con esporas de Aspergillus oryzae, pero requiere equipo especializado.'
      },
      {
        pregunta: '¿Qué hago si aparece moho en mi miso?',
        respuesta: 'Moho blanco peludo en la superficie puede removerse cuidadosamente con cuchara limpia. Moho negro, verde, o cualquier color inusual indica contaminación severa y requiere descartar todo el lote por seguridad.'
      },
      {
        pregunta: '¿Puedo acelerar el proceso de fermentación?',
        respuesta: 'Temperaturas más altas aceleran la fermentación pero cambian dramáticamente el sabor final. Miso tradicional requiere tiempo para desarrollar complejidad. Ten paciencia - los mejores sabores vienen con tiempo.'
      },
      {
        pregunta: '¿Cómo sé cuándo mi miso está listo?',
        respuesta: 'Miso joven (6 meses) es comestible pero suave. Miso maduro tiene color más oscuro, aroma rico y complejo, sabor balanceado salado-dulce, y textura uniforme. Prueba pequeñas cantidades durante el proceso.'
      },
      {
        pregunta: '¿Debo pasteurizar mi miso casero?',
        respuesta: 'No es necesario ni recomendado. La alta salinidad y acidez del miso maduro lo preservan naturalmente. Pasteurizarlo mataría los microorganismos vivos.'
      }
    ],
    notas: `Lleva mucha sal. Para que lleguen vivos sus microorganismos, añádelo con la sopa ya fuera del fuego.`,
    beneficiosPrincipales: ['Mucho umami', 'Dura años', 'Poca mano de obra']
  },

  'yogur-cultivos-puros': {
    titulo: 'Yogur con cultivo liofilizado',
    descripcion: 'Yogur con un cultivo en polvo en vez de otro yogur: sabes qué bacterias lleva y cada lote sale parecido.',
    imagenPrincipal: {
      src: '/images/yogurt-cultivos.webp',
      alt: 'Yogur casero hecho con cultivos puros en frascos de vidrio'
    },
    fechaPublicacion: '2024-06-15T00:00:00+00:00',
    tiempoPreparacion: '24-48 horas',
    dificultad: 'Media',
    porciones: 6,
    introduccion: `
      <p>En vez de usar otro yogur, aquí empiezas con un cultivo en polvo. Sabes qué bacterias lleva y cada lote sale parecido al anterior.</p><p>Compensa si haces yogur a menudo o buscas una textura concreta. Si es tu primera vez, empieza por el <a href="/recetas/yogur-casero">yogur casero sencillo</a>.</p>
    `,
    ingredientes: [
      {
        nombre: 'leche entera',
        cantidad: '1.5 litros',
        nota: 'preferiblemente orgánica, sin pasteurizar UHT'
      },
      {
        nombre: 'cultivo iniciador liofilizado',
        cantidad: '1 sobre (1/8 cucharadita)',
        nota: 'L. bulgaricus + S. thermophilus + cepas adicionales'
      },
      {
        nombre: 'leche en polvo (opcional)',
        cantidad: '3 cucharadas',
        nota: 'para yogur más espeso'
      }
    ],
    materialesRequeridos: [
      'Olla de acero inoxidable de fondo grueso',
      'Termómetro digital preciso (±1°C)',
      'Frascos de vidrio esterilizados',
      'Yogurtera o horno con función de fermentación',
      'Batidor manual no metálico',
      'Colador de malla fina',
      'Cronómetro'
    ],
    instrucciones: [
      {
        paso: 'Preparar cultivo iniciador',
        descripcion: 'Saca el cultivo liofilizado del freezer 30 minutos antes de usar. Prepara un vaso pequeño con 50ml de leche tibia (37°C) para rehidratar el cultivo. Así las bacterias se reactivan poco a poco.',
        imagen: {
          src: '/images/yogurt-iniciador-frascos.webp',
          alt: 'Cultivo liofilizado siendo rehidratado en leche tibia'
        }
      },
      {
        paso: 'Calentar leche a temperatura precisa',
        descripcion: 'Calienta la leche lentamente hasta 85°C, removiendo constantemente para evitar que se pegue. Esta temperatura elimina bacterias competidoras sin desnaturalizar completamente las proteínas. Mantén esta temperatura por 10 minutos.'
      },
      {
        paso: 'Enfriamiento controlado',
        descripcion: 'Enfría la leche exactamente a 43°C. Puedes acelerar el proceso sumergiendo la olla en agua fría. Esta temperatura es óptima para las bacterias del yogur. Temperaturas más altas matarán el cultivo, más bajas retrasarán la fermentación.'
      },
      {
        paso: 'Incorporar cultivo activado',
        descripcion: 'Mezcla suavemente el cultivo rehidratado con 200ml de la leche templada. Luego incorpora esta mezcla al resto de la leche, batiendo suavemente para distribuir uniformemente sin crear espuma.'
      },
      {
        paso: 'Fermentación controlada',
        descripcion: 'Vierte en frascos esterilizados y fermenta a 43°C durante 4-6 horas para yogur suave, 8-12 horas para más acidez. Usa yogurtera, horno con luz encendida, o deshidratador. La temperatura debe ser constante (±2°C).',
        imagen: {
          src: '/images/yogurtera-frascos-yogurt.webp',
          alt: 'Frascos de yogur en yogurtera durante fermentación'
        }
      },
      {
        paso: 'Prueba de acidez y refrigeración',
        descripcion: 'Prueba el yogur: debe tener consistencia firme y sabor ligeramente ácido. pH ideal: 4.0-4.4. Refrigera inmediatamente para detener la fermentación. El yogur seguirá espesando en el refrigerador.'
      }
    ],
    consejos: [
      'Guarda 2 cucharadas de tu yogur como iniciador para el siguiente lote (hasta 7 generaciones)',
      'Temperatura crítica: ±2°C puede afectar significativamente el resultado',
      'El primer lote con cultivo nuevo puede tardar más (hasta 15 horas)',
      'Anota tiempo de fermentación y resultados para perfeccionar tu técnica',
      'Congela porciones de tu mejor lote como respaldo del cultivo'
    ],
    beneficios: [
      {
        titulo: 'Resultado constante',
        descripcion: 'Menos variación de un lote a otro que usando yogur comprado.'
      },
      {
        titulo: 'Sabes qué lleva',
        descripcion: 'El sobre indica las especies y, a veces, las cepas.'
      },
      {
        titulo: 'Se digiere mejor que la leche',
        descripcion: 'Las bacterias gastan parte de la lactosa y ayudan a digerir el resto.'
      }
    ],
    probioticosPresentes: [
      {
        nombre: 'Lactobacillus bulgaricus',
        descripcion: 'Da la acidez y el aroma.'
      },
      {
        nombre: 'Streptococcus thermophilus',
        descripcion: 'Arranca la fermentación y ayuda a espesar.'
      },
      {
        nombre: 'Lactobacillus acidophilus o Bifidobacterium lactis',
        descripcion: 'Solo si el sobre los menciona.'
      }
    ],
    variaciones: [
      {
        titulo: 'Yogur Griego Espeso',
        descripcion: 'Después de fermentar, cuela el yogur en gasa durante 2-4 horas para eliminar suero. Obtienes yogur concentrado con más proteína por cucharada.'
      },
      {
        titulo: 'Yogur con otros cultivos',
        descripcion: 'Usa cultivos que incluyan L. casei, L. rhamnosus o B. longum. La fermentación puede tardar más.'
      },
      {
        titulo: 'Yogur de Leche de Cabra',
        descripcion: 'Sustituye leche de vaca por leche de cabra. El sabor es más marcado y suele quedar menos firme.'
      },
      {
        titulo: 'Yogur Fortificado',
        descripcion: 'Añade prebióticos (inulina), colágeno o proteína en polvo antes de fermentar si quieres más fibra o proteína. Cambia la textura.'
      }
    ],
    faq: [
      {
        pregunta: '¿Dónde compro cultivos iniciadores puros?',
        respuesta: 'Cultivos puros se venden en tiendas especializadas de fermentación, Amazon, o sitios como Cultures for Health. Marcas recomendadas: Yogourmet, Danisco, Chr. Hansen. Precio: $3-8 por sobre.'
      },
      {
        pregunta: '¿Cuántas veces puedo reutilizar mi yogur como iniciador?',
        respuesta: 'Con cultivos puros, puedes hacer unos 5-7 lotes seguidos. Después cambia el equilibrio entre bacterias y debes usar cultivo fresco. Congela porciones de tus mejores lotes como respaldo.'
      },
      {
        pregunta: '¿Por qué mi yogur con cultivos puros salió más ácido?',
        respuesta: 'Los cultivos puros son más activos que yogur comercial. Reduce tiempo de fermentación a 4-6 horas inicialmente. También verifica que la temperatura sea exactamente 43°C - temperaturas más altas aceleran acidificación.'
      },
      {
        pregunta: '¿Puedo hacer yogur sin lactosa con cultivos puros?',
        respuesta: 'Sí, usa leche sin lactosa o añade enzima lactasa antes de fermentar.'
      },
      {
        pregunta: '¿Qué diferencia hay en sabor vs yogur comercial?',
        respuesta: 'El yogur con cultivos puros tiene sabor más limpio, menos dulce, y acidez más balanceada. La textura es más cremosa y uniforme. El sabor puede variar según las cepas específicas del cultivo.'
      }
    ],
    notas: `Sigue la dosis y la temperatura del fabricante si no coinciden con las de aquí: cada cultivo es distinto.`,
    beneficiosPrincipales: ['Resultado constante', 'Sabes qué cultivo usas', 'Económico a la larga']
  }
};

// Exportar también un arreglo de slugs disponibles para la generación de sitemap o navegación
export const recetaSlugs = Object.keys(recetasData); 