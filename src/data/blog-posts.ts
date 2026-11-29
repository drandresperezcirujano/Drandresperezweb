export interface FAQ {
  question: string;
  answer: string;
}

export interface BlogPostMetadata {
  slug: string;
  locale: 'es' | 'en' | 'pt-BR' | 'de' | 'it' | 'zh-CN' | 'ja' | 'ar';
  title: string;
  subtitle: string;
  metaDescription: string;
  category: string;
  date: string;
  readingTime: string;
  quickAnswer: string;
  faqs: FAQ[];
  relatedProcedure: string; // Dynamic path prefix
  cluster: string;
  componentName: string;
  featuredImage: string;
}

export const blogPosts: BlogPostMetadata[] = [
  {
    slug: 'compartimentos-grasos-facial-deslizamiento',
    locale: 'es',
    title: 'Compartimentos grasos de la cara: por qué el rostro desciende con los años',
    subtitle: 'La anatomía de las bolsas y surcos faciales explicada de forma sencilla y científica.',
    metaDescription: '¿Por qué desciende la grasa facial con la edad? Conoce los compartimentos grasos superficiales y profundos del rostro y su rol en las ojeras y surcos en Bogotá.',
    category: 'Lifting Hamaca',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'Los compartimentos grasos faciales son bolsas individuales de tejido adiposo que dan soporte al rostro. Con el envejecimiento, los ligamentos que las sostienen se estiran y debilitan, causando el deslizamiento de la grasa hacia abajo, lo que forma las ojeras, el surco nasogeniano y los jowls mandibulares.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'CompartimentosGrasosFacialPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Qué causa la pérdida de volumen graso?',
        answer: 'La atrofia de los compartimentos grasos profundos con la edad, lo que le resta proyección tridimensional al rostro.'
      },
      {
        question: '¿Cómo se restaura el volumen de la grasa?',
        answer: 'Reposicionando los compartimentos caídos con el lifting y rellenando los vacíos mediante lipofilling enriquecido con células madre.'
      }
    ]
  },
  {
    slug: 'envejecimiento-mandibula-ovalo-facial',
    locale: 'es',
    title: 'El envejecimiento de la mandíbula y la pérdida de la línea mandibular',
    subtitle: 'Cómo afecta la reabsorción ósea al cuello, papada y definición del perfil facial.',
    metaDescription: 'La ciencia del envejecimiento mandibular y la reabsorción ósea facial. Entiende por qué se pierde la línea mandibular y cómo tratarlo con el Dr. Andrés Pérez en Bogotá.',
    category: 'Lifting Hamaca',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'El envejecimiento de la mandíbula se caracteriza por la reabsorción progresiva de su tejido óseo. Esto acorta el mentón y aplana su ángulo posterior, reduciendo la base de apoyo que mantiene estirados los tejidos del cuello y las mejillas, propiciando la aparición de papada y jowls.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'EnvejecimientoMandibulaPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Por qué se produce la reabsorción ósea?',
        answer: 'Es un proceso natural del envejecimiento esquelético facial, acelerado por factores genéticos, pérdida de dientes o cambios hormonales.'
      },
      {
        question: '¿Cómo se recupera la proyección de la mandíbula?',
        answer: 'Reposicionando los músculos del cuello con el Método Hamaca® y restaurando el marco rígido mediante mentoplastia de aumento o lipofilling celular.'
      }
    ]
  },
  {
    slug: 'papel-del-smas-rejuvenecimiento-facial',
    locale: 'es',
    title: 'El papel del SMAS en el rejuvenecimiento facial',
    subtitle: 'La clave anatómica para reposicionar los tejidos del rostro de forma natural y duradera.',
    metaDescription: '¿Qué es el SMAS y por qué es clave en el rejuvenecimiento facial en Bogotá? Analizamos la anatomía fibromuscular del rostro y cómo evitar un aspecto operado.',
    category: 'Lifting Hamaca',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'El SMAS (Sistema Músculo-Aponeurótico Superficial) es la capa fibromuscular profunda que sostiene el rostro. Trabajar sobre esta estructura en lugar de estirar la piel permite levantar los volúmenes faciales con vectores verticales naturales, logrando resultados sumamente estéticos y duraderos.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'PapelSmasRejuvenecimientoPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Por qué es superior el trabajo sobre el SMAS?',
        answer: 'Porque el SMAS es inelástico y resistente, lo que le permite sostener el peso del rostro de forma duradera sin estirar ni deformar la piel.'
      },
      {
        question: '¿Qué relación tiene el SMAS con el platisma?',
        answer: 'El SMAS es la continuación superior del músculo platisma del cuello, por lo que tratarlos en conjunto brinda un rejuvenecimiento facial y cervical armonioso.'
      }
    ]
  },
  {
    slug: 'ligamentos-faciales-grandes-olvidados-envejecimiento',
    locale: 'es',
    title: 'Ligamentos faciales: los grandes olvidados del envejecimiento',
    subtitle: 'Por qué el rejuvenecimiento natural requiere liberar y reposicionar los anclajes de colágeno del rostro.',
    metaDescription: 'Descubre qué son los ligamentos de retención faciales cigomáticos y masetéricos y su rol fundamental en la ptosis y flacidez facial en Bogotá con el Dr. Andrés Pérez.',
    category: 'Lifting Hamaca',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'Los ligamentos de retención faciales son pilares rígidos de colágeno que conectan el hueso con la piel. Con los años, estos anclajes se estiran, provocando el descenso de la grasa y el músculo, por lo que liberarlos quirúrgicamente en plano profundo es clave para poder reposicionar la cara sin tensión facial.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'LigamentosFacialesOlvidadosPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Qué pasa si no se liberan los ligamentos?',
        answer: 'Los tejidos caídos encontrarán resistencia física y no se elevarán de manera natural, obligando a traccionar la piel de forma exagerada.'
      },
      {
        question: '¿Cuáles son los ligamentos más importantes de la cara?',
        answer: 'El cigomático (en el pómulo) y el masetérico (en la mejilla), los cuales sostienen las estructuras del tercio medio e inferior facial.'
      }
    ]
  },
  {
    slug: 'que-es-un-deep-plane-facelift',
    locale: 'es',
    title: '¿Qué es un Deep Plane Facelift? Guía completa del lifting de plano profundo',
    subtitle: 'Anatomía sub-SMAS, liberación de ligamentos y por qué sus resultados duran 10–15 años explicados por el Dr. Andrés Pérez Nieto en Bogotá.',
    metaDescription: '¿Qué es un Deep Plane Facelift? Guía completa del lifting de plano profundo en Bogotá: anatomía sub-SMAS, candidatos ideales, recuperación y resultados naturales de 10-15 años.',
    category: 'Lifting Hamaca',
    date: '2026-08-22',
    readingTime: '10 min',
    quickAnswer: 'Un Deep Plane Facelift es la técnica quirúrgica que trabaja por debajo del Sistema Músculo-Aponeurótico Superficial (SMAS). Consiste en liberar los ligamentos de retención caídos y elevar verticalmente toda la estructura facial en bloque, logrando un contorno mandibular y un cuello rejuvenecidos de forma sumamente natural y duradera, con resultados que pueden extenderse de 10 a 15 años.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'QueEsRealmenteDeepPlanePost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Qué es un Deep Plane Facelift?',
        answer: 'Es una técnica quirúrgica de rejuvenecimiento facial que trabaja por debajo del músculo SMAS y libera los ligamentos de retención para elevar toda la estructura facial en bloque, sin tensar la piel. Los resultados son naturales y pueden durar entre 10 y 15 años.'
      },
      {
        question: '¿Cuál es la diferencia entre el Deep Plane y el lifting SMAS clásico?',
        answer: 'El SMAS clásico tensa la capa muscular superficialmente sin liberar los ligamentos profundos. El Deep Plane entra por debajo del SMAS y libera los ligamentos cigomáticos y masetéricos, permitiendo elevar los tejidos sin ninguna tracción en la piel.'
      },
      {
        question: '¿Por qué no se estira la piel en el Deep Plane?',
        answer: 'Porque al reposicionar la capa muscular profunda (SMAS) de forma vertical, la piel acompaña el movimiento sin tensión horizontal. Esto elimina el aspecto jalado o de "máscara" que caracteriza a las técnicas superficiales.'
      },
      {
        question: '¿Cuánto duran los resultados de un Deep Plane Facelift?',
        answer: 'Al trabajar sobre estructuras musculares y ligamentosas en lugar de la piel, los resultados son significativamente más estables. La mayoría de los pacientes mantiene resultados visibles entre 10 y 15 años, dependiendo de su genética y estilo de vida.'
      },
      {
        question: '¿Quién es candidato ideal para un Deep Plane Facelift?',
        answer: 'Personas con flacidez moderada a severa en mejillas, pérdida de definición del óvalo facial, papada o bandas del cuello. También quienes buscan resultados naturales duraderos y no desean retocarse frecuentemente con rellenos o procedimientos superficiales.'
      },
      {
        question: '¿Cuánto dura la recuperación del Deep Plane Facelift?',
        answer: 'La fase aguda de inflamación dura de 10 a 14 días. La mayoría de los pacientes retoma sus actividades sociales y de oficina hacia el día 14. El resultado definitivo y la desinflamación completa se aprecian entre los 3 y 6 meses.'
      },
      {
        question: '¿Qué ligamentos se liberan en la cirugía?',
        answer: 'Se liberan los ligamentos cigomático (en el área del pómulo) y masetérico (en la mejilla), que son los principales anclajes de colágeno que, al ceder con la edad, producen el descenso de los tejidos y los surcos profundos.'
      },
      {
        question: '¿Cuánto cuesta un Deep Plane Facelift en Bogotá, Colombia?',
        answer: 'El costo de un Deep Plane Facelift en Bogotá oscila entre USD 5,500 y USD 8,500, incluyendo honorarios quirúrgicos, anestesia y controles postoperatorios. Esto representa un ahorro del 60–70% frente a los precios de Estados Unidos o Europa, con el mismo nivel de calidad y seguridad.'
      }
    ]
  },
  {
    slug: 'sistema-soporte-facial-metodo-hamaca',
    locale: 'es',
    title: 'El sistema de soporte facial: la ciencia detrás del Método Hamaca®',
    subtitle: 'Entiende cómo interactúan huesos, ligamentos, SMAS y grasa en el envejecimiento del rostro.',
    metaDescription: 'La ciencia del sistema de soporte facial y el Método Hamaca® del Dr. Andrés Pérez en Bogotá. Cómo la analogía de la hamaca reestructura cuello y mejillas.',
    category: 'Lifting Hamaca',
    date: '2026-07-06',
    readingTime: '7 min',
    quickAnswer: 'El sistema de soporte facial es la red biológica que suspende los tejidos contra la gravedad, integrada por huesos, ligamentos, compartimentos grasos y el SMAS. El Método Hamaca® actúa mediante vectores de tensión cruzados y estratégicos sobre el músculo platisma y el SMAS profundo para restaurar este sistema y rejuvenecer cuello y óvalo facial.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'SistemaSoporteFacialPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Qué es el Método Hamaca®?',
        answer: 'Es una variación avanzada del Deep Plane donde cruzamos fibras musculares del platisma y las anclamos a puntos rígidos fijos, actuando como una hamaca de soporte.'
      },
      {
        question: '¿Cómo afecta la reabsorción ósea al rostro?',
        answer: 'Reduce la base rígida de apoyo óseo facial, provocando que los ligamentos se estiren y la grasa y la piel se deslicen verticalmente.'
      }
    ]
  },
  {
    slug: 'lifting-hamaca-deep-plane-soporte-facial',
    locale: 'es',
    title: 'Lifting Facial Hamaca Deep Plane®: El Arte de la Restauración Estructural',
    subtitle: 'Descubre por qué la clave de un rejuvenecimiento duradero está en levantar la musculatura profunda y no en estirar la piel.',
    metaDescription: 'Guía sobre el Lifting Facial Hamaca Deep Plane® en Bogotá con el Dr. Andrés Pérez. Entiende el concepto de soporte profundo y cómo lograr resultados naturales.',
    category: 'Lifting Hamaca',
    date: '2026-07-06',
    readingTime: '7 min',
    quickAnswer: 'El Lifting Facial Hamaca Deep Plane® reposiciona los ligamentos y el músculo SMAS caídos en las capas profundas del rostro en lugar de traccionar la piel de forma superficial. Esto actúa como una hamaca interna de soporte, brindando resultados ultra naturales de rejuvenecimiento en mandíbula y cuello.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'LiftingHamacaDeepPlanePost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Qué es el plano profundo o Deep Plane?',
        answer: 'Es la capa anatómica que se encuentra por debajo de los músculos faciales de la expresión. Trabajar en este plano permite liberar los ligamentos de fijación y reposicionar todo el contorno facial sin tensión superficial en la piel.'
      },
      {
        question: '¿Por qué se asocia con el concepto de una hamaca?',
        answer: 'Porque al suspender y fijar la musculatura del cuello (platisma) a estructuras estables detrás del oído, se crea una red interna de suspensión cruzada idéntica a una hamaca que sostiene el peso del cuello y la papada permanentemente.'
      }
    ]
  },
  {
    slug: 'envejecimiento-facial-temprano-sintomas-lifting',
    locale: 'es',
    title: '¿Envejecimiento Facial Temprano? Por qué es el mejor momento para actuar',
    subtitle: 'Aprende a reconocer las señales iniciales del paso del tiempo y las ventajas de preservar el soporte profundo de tu rostro.',
    metaDescription: 'Descubre las ventajas del rejuvenecimiento preventivo con el Lifting Facial Hamaca Deep Plane® en Bogotá. Identifica los signos antes de que aparezcan arrugas profundas.',
    category: 'Lifting Hamaca',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'El envejecimiento del rostro comienza en las estructuras profundas (hueso, compartimentos grasos y ligamentos) mucho antes de que la piel muestre arrugas evidentes. Intervenir tempranamente mediante técnicas Deep Plane permite preservar la elasticidad natural de los tejidos, logrando una recuperación rápida y resultados más prolongados.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'EnvejecimientoTempranoPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Cuáles son los primeros signos de envejecimiento profundo?',
        answer: 'Suelen incluir el descenso de la cola de la ceja, pérdida de volumen en las mejillas, inicio de pérdida de definición en la mandíbula (aparición de jowls) y expresión de cansancio constante.'
      },
      {
        question: '¿Actuar temprano significa operarse antes de tiempo?',
        answer: 'No. Significa realizar procedimientos conservadores de reposicionamiento profundo para preservar y mantener la arquitectura facial natural de tu rostro en lugar de reconstruir daños anatómicos severos más adelante.'
      }
    ]
  },
  {
    slug: 'explantacion-mamaria-bogota-colombia',
    locale: 'es',
    title: 'Explantación mamaria en Bogotá: Salud, seguridad y un regreso a lo natural',
    subtitle: 'Todo lo que necesitas saber sobre el retiro de prótesis mamarias, el Síndrome de ASIA y la reconstrucción natural.',
    metaDescription: 'Guía honesta sobre explantación mamaria en Bogotá. Conoce los motivos, la recuperación, el Síndrome de ASIA y las opciones de reconstrucción con resultados naturales.',
    category: 'Filosofía Dr. Face',
    date: '2026-04-07',
    readingTime: '8 min',
    quickAnswer: 'La explantación mamaria es el retiro definitivo de los implantes de seno y su cápsula de tejido cicatricial. Se realiza por motivos de salud (Síndrome de ASIA, contractura, rotura) o preferencia estética de volver a una silueta natural, combinándose con levantamiento (mastopexia) o lipotransferencia.',
    relatedProcedure: '/procedimientos/explantacion-mamaria',
    cluster: 'explantacion-mamaria',
    componentName: 'ExplantacionMamariaPost',
    featuredImage: '/images/blog/explantacion-mamaria.jpg',
    faqs: [
      {
        question: '¿Cuánto tiempo estaré inflamada tras la explantación?',
        answer: 'La inflamación aguda dura aproximadamente entre 2 y 3 semanas, pero la inflamación residual (la etapa tardía de nuestra "montaña rusa") puede tardar de 3 a 6 meses en resolverse completamente para ver el resultado definitivo.'
      },
      {
        question: '¿Cuándo puedo volver al trabajo?',
        answer: 'Si tu trabajo es de oficina o remoto, generalmente puedes retomarlo entre los 7 y 10 días posteriores a la cirugía, siempre evitando esfuerzos físicos o levantar peso con los brazos.'
      },
      {
        question: '¿Puedo viajar después de mi cirugía de explantación?',
        answer: 'Sí, pero no recomendamos realizar vuelos internacionales hasta que hayan pasado al menos 15 a 20 días desde el procedimiento, para evitar riesgos de trombosis y asegurar que las heridas estén en óptimas condiciones.'
      },
      {
        question: '¿Los síntomas del Síndrome de ASIA desaparean por completo?',
        answer: 'Muchas pacientes experimentan una mejoría significativa en su calidad de vida y energía; sin embargo, no podemos prometer como cirujanos que el 100% de los síntomas sistémicos desaparecerán, ya que cada sistema inmunológico es único.'
      }
    ]
  },
  {
    slug: 'lifting-facial-en-bogota-colombia-2026',
    locale: 'es',
    title: 'Lifting Facial en 2026: Rejuvenece Sin Perder Naturalidad',
    subtitle: 'La tendencia definitiva va hacia el rejuvenecimiento estructural profundo mediante técnica Deep Plane y protocols combinados.',
    metaDescription: 'Descubre el lifting facial moderno en 2026. Técnica Deep Plane en Bogotá para un rejuvenecimiento natural, sin perder tu identidad. Conoce todo el proceso y recuperación.',
    category: 'Lifting Hamaca',
    date: '2026-04-07',
    readingTime: '7 min',
    quickAnswer: 'El lifting facial moderno (Deep Plane) no tensiona la piel, sino que reposiciona los músculos y ligamentos caídos de los planos profundos del rostro. Esto garantiza una expresión totalmente natural, fresca y duradera, evitando el aspecto "jalado" o artificial del pasado.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'LiftingFacialPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿A qué edad conviene realizarse un lifting facial?',
        answer: 'No hay una edad exacta, depende del grado de flacidez y envejecimiento de cada paciente. En 2026, estamos viendo tanto pacientes de 50 a 65 años buscando corrección profunda, como pacientes entre 30 y 45 años optando por liftings preventivos para mantener la estructura y evitar excesos de rellenos.'
      },
      {
        question: '¿El resultado del lifting se ve verdaderamente natural?',
        answer: 'Sí, totalmente natural. Al usar técnicas como el Deep Plane, donde reposicionamos los músculos y ligamentos en lugar de solo jalar la piel superficial, logramos una apariencia fresca y descansada. Mantendrás tus expresiones y esa esencia que te caracteriza.'
      },
      {
        question: '¿Cuánto dura el tiempo de recuperación?',
        answer: 'El tiempo de recuperación principal (fase aguda) toma entre 10 a 14 días para volver a actividades sociales y laborales ligeras. Sin embargo, la desinflamación completa y el resultado final definitivo se aprecian entre los 6 y 12 meses.'
      },
      {
        question: '¿Se puede combinar con otros tratamientos como la blefaroplastia?',
        answer: '¡Es lo ideal! En la misma cirugía solemos combinar el lifting con una blefaroplastia (cirugía de párpados), elevación de cejas o lipofilling facial. Esto garantiza un rejuvenecimiento global y armónico.'
      },
      {
        question: '¿Qué diferencia hay entre lifting y rejuvenecimiento facial sin cirugía?',
        answer: 'Los tratamientos sin cirugía mejoran la calidad de la piel y suavizan arrugas, pero no pueden levantar tejidos que ya han cedido significativamente por gravedad. El lifting reposiciona anatómicamente el rostro caído, ofreciendo un resultado estructural que no se logra solo con inyectables.'
      }
    ]
  },
  {
    slug: 'rejuvenecimiento-facial-celulas-madre-bogota-colombia-2026',
    locale: 'es',
    title: 'Rejuvenecimiento con Células Madre: Qué puede aportar realmente',
    subtitle: 'Descubre la verdad sobre la medicina regenerativa facial, el lipofilling autólogo y los límites reales del tratamiento.',
    metaDescription: 'Descubre la verdad sobre el rejuvenecimiento facial con células madre en 2026. Conoce las diferencias con el PRP, exosomas y qué esperar realmente del tratamiento en Bogotá.',
    category: 'Lipofilling',
    date: '2026-04-07',
    readingTime: '6 min',
    quickAnswer: 'El rejuvenecimiento facial con células madre (vía transferencia de grasa autóloga enriquecida) permite restaurar los volúmenes perdidos de forma permanente y bioestimular los tejidos cutáneos mejorando el brillo y la elasticidad de la piel, algo que los rellenos temporales de ácido hialurónico no pueden lograr.',
    relatedProcedure: '/procedimientos/lipofilling-celulas-madre',
    cluster: 'celulas',
    componentName: 'RejuvenecimientoCelulasMadrePost',
    featuredImage: '/images/blog/inyectables.jpg',
    faqs: [
      {
        question: '¿Cuánto dura el efecto del injerto de grasa?',
        answer: 'Una vez que la grasa inyectada se vasculariza y sobrevive los primeros 3 meses (aproximadamente el 60-70% del volumen inicial), el resultado es permanente y envejecerá de forma natural con el paciente.'
      },
      {
        question: '¿De dónde se extrae la grasa?',
        answer: 'Habitualmente la extraemos de zonas con depósitos localizados como el abdomen bajo, los flancos o la parte interna de los muslos mediante una micro-liposucción suave.'
      }
    ]
  },
  {
    slug: 'cirugia-de-parpados-blefaroplastia-bogota-colombia',
    locale: 'es',
    title: 'Cirugía de párpados (Blefaroplastia): Rejuvenece tu mirada en Bogotá',
    subtitle: 'Cómo eliminar bolsas de grasa, corregir el párpado encapotado y devolver la frescura a tus ojos de forma definitiva.',
    metaDescription: 'Guía sobre la cirugía de párpados (blefaroplastia) en Bogotá con el Dr. Andrés Pérez. Conoce las técnicas, cicatrices y proceso de recuperación rápido.',
    category: 'Blefaroplastia',
    date: '2026-04-07',
    readingTime: '6 min',
    quickAnswer: 'La blefaroplastia elimina el exceso de piel flácida y reposiciona las bolsas de grasa de los párpados superiores e inferiores. Se realiza de forma ambulatoria bajo anestesia local más sedación, con una recuperación rápida de 7 a 10 días y cicatrices prácticamente imperceptibles.',
    relatedProcedure: '/procedimientos/blefaroplastia',
    cluster: 'blefaroplastia',
    componentName: 'BlefaroplastiaAprendePost',
    featuredImage: '/images/blog/blefaroplastia.jpg',
    faqs: [
      {
        question: '¿La blefaroplastia corrige las patas de gallo?',
        answer: 'No directamente. La blefaroplastia maneja el exceso de piel y bolsas de los párpados. Las arrugas dinámicas del contorno ocular se tratan complementariamente con toxina botulínica.'
      },
      {
        question: '¿Quedan cicatrices visibles en los párpados?',
        answer: 'Las incisiones se ocultan en el pliegue natural del párpado superior y justo debajo de las pestañas inferiores (o por dentro del párpado vía transconjuntival), haciéndose casi invisibles en pocas semanas.'
      }
    ]
  },
  {
    slug: 'enfermedad-implantes-mamarios-sintomas',
    locale: 'es',
    title: 'Enfermedad de los implantes mamarios (BII): 10 síntomas comunes',
    subtitle: 'Aprende a reconocer las señales del Síndrome de ASIA y cómo la explantación total ayuda a desintoxicar tu cuerpo.',
    metaDescription: '10 síntomas del Síndrome de ASIA / Enfermedad del Implante Mamario. Diagnóstico clínico, criterios y cómo la explantación total en Bogotá ayuda a tu salud.',
    category: 'Filosofía Dr. Face',
    date: '2026-04-08',
    readingTime: '7 min',
    quickAnswer: 'La Enfermedad del Implante Mamario (BII) o Síndrome de ASIA es una respuesta autoinmune e inflamatoria del cuerpo ante los implantes de silicona. Los síntomas más comunes incluyen fatiga crónica, dolores articulares, niebla mental, pérdida de cabello y problemas dermatológicos, que suelen aliviarse tras un explante completo.',
    relatedProcedure: '/procedimientos/explantacion-mamaria',
    cluster: 'explantacion-mamaria',
    componentName: 'EnfermedadImplantesSintomasPost',
    featuredImage: '/images/blog/explantacion-mamaria.jpg',
    faqs: [
      {
        question: '¿Existe un examen de sangre para diagnosticar el ASIA?',
        answer: 'No hay una prueba específica única. Se diagnostica clínicamente descartando otras patologías autoinmunes y evaluando la mejoría tras el explante.'
      },
      {
        question: '¿Es obligatorio retirar la cápsula cicatricial?',
        answer: 'Sí. En sospecha de ASIA o enfermedad de implantes, realizar una capsulectomía total (retirar el 100% de la cápsula) es indispensable para eliminar el estímulo inmunológico.'
      }
    ]
  },
  {
    slug: 'deep-plane-vs-smas-vs-mini-lifting',
    locale: 'es',
    title: 'Deep Plane vs. SMAS vs. Mini Lifting: ¿Cuál es mejor para ti?',
    subtitle: 'Comparamos las tres técnicas principales de estiramiento facial, sus resultados, cicatrices y tiempos de recuperación.',
    metaDescription: 'Diferencias entre Deep Plane Facelift, lifting SMAS clásico y minilifting facial en Bogotá. Compara cicatrices, duración de resultados y cuál elegir.',
    category: 'Lifting Hamaca',
    date: '2026-04-09',
    readingTime: '7 min',
    quickAnswer: 'El Deep Plane actúa debajo del plano muscular sin tracción cutánea (resultados ultra naturales de 10-15 años). El SMAS clásico tensa el músculo superficialmente (duración de 7-10 años). El minilifting es una opción simplificada para flacidez leve de piel.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'DeepPlaneVsSmasPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Qué técnica tiene una cicatriz más corta?',
        answer: 'El minilifting tiene una cicatriz más reducida, pero sus resultados también son limitados. Un cirujano experto en Deep Plane logra disimular las cicatrices perfectamente detrás del trago de la oreja.'
      },
      {
        question: '¿Qué es el SMAS?',
        answer: 'Es el Sistema Músculo Aponeurótico Superficial, la capa muscular y fibrosa profunda que sostiene las mejillas y el cuello.'
      }
    ]
  },
  {
    slug: 'lifting-en-hamaca-tecnica-perez-nieto',
    locale: 'es',
    title: 'Lifting en Hamaca (Hammock Lift): Mi técnica firma en Bogotá',
    subtitle: 'Descubre cómo reposicionamos los músculos profundos del rostro mediante vectores cruzados para un cuello y mandíbula perfectos.',
    metaDescription: 'La técnica patentada de Lifting en Hamaca (Hammock Lift) del Dr. Andrés Pérez Nieto en Bogotá. Resultados estéticos y naturales en mejillas y cuello.',
    category: 'Lifting Hamaca',
    date: '2026-04-10',
    readingTime: '6 min',
    quickAnswer: 'El lifting en hamaca suspende el músculo platisma y el SMAS utilizando un anclaje bidireccional cruzado en forma de hamaca. Esto redefine de forma insuperable el ángulo del cuello y la línea mandibular, eliminando la flacidez sin producir un aspecto plano o estirado artificial.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'LiftingHamacaPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Por qué se llama técnica en hamaca?',
        answer: 'Porque las suturas profundas cruzan los vectores de tensión de lado a lado bajo el ángulo mandibular, creando una red de soporte elástica y firme similar a la suspensión de una hamaca.'
      },
      {
        question: '¿Cuánto tiempo dura el resultado?',
        answer: 'Es uno de los estiramientos más estables en el tiempo, con una duración estimada de 10 a 12 años dependiendo del estilo de vida del paciente.'
      }
    ]
  },
  {
    slug: 'bichectomia-en-ingles-buccal-fat-removal',
    locale: 'es',
    title: 'Bichectomía en inglés: ¿Qué es el Buccal Fat Removal?',
    subtitle: 'Analizamos por qué los pacientes internacionales buscan este procedimiento y las diferencias de enfoque clínico.',
    metaDescription: '¿Qué es el Buccal Fat Removal o bichectomía en inglés? Criterios de idoneidad, complicaciones a largo plazo y alternativas de perfilado facial en Bogotá.',
    category: 'Lifting Hamaca',
    date: '2026-04-11',
    readingTime: '5 min',
    quickAnswer: 'El Buccal Fat Removal o bichectomía es la extracción quirúrgica de las bolsas de grasa de Bichat ubicadas en las mejillas. Permite adelgazar y perfilar el rostro. Se debe realizar con criterio médico estricto para evitar un aspecto demacrado o envejecido con los años.',
    relatedProcedure: '/procedimientos/bichectomia',
    cluster: 'bichectomia',
    componentName: 'BichectomiaInglesPost',
    featuredImage: '/images/blog/inyectables.jpg',
    faqs: [
      {
        question: '¿La bichectomía envejece la cara a largo plazo?',
        answer: 'Sí, si se realiza en pacientes con rostros ya delgados o con poca estructura ósea. La grasa de las mejillas se pierde con la edad, por lo que una extracción excesiva puede acentuar la flacidez tardía.'
      },
      {
        question: '¿Es reversible la extracción de bolsas de Bichat?',
        answer: 'La grasa retirada no se regenera. Revertir el efecto requiere rellenos de ácido hialurónico o injertos de grasa (lipofilling) en el futuro.'
      }
    ]
  },
  {
    slug: 'precio-explantacion-mamaria-bogota',
    locale: 'es',
    title: 'Precio de la explantación mamaria en Bogotá: Guía de Costos',
    subtitle: 'Desglosamos detalladamente los costos quirúrgicos, derechos de clínica, anestesiología y patología en Colombia.',
    metaDescription: '¿Cuánto cuesta un retiro de implantes mamarios en Bogotá en 2026? Guía honesta de precios de explantación, capsulectomía, mastopexia y patologías.',
    category: 'Filosofía Dr. Face',
    date: '2026-04-12',
    readingTime: '6 min',
    quickAnswer: 'El precio de la explantación mamaria en Bogotá varía entre 14,000,000 COP y 25,000,000 COP ($3,500 - $6,500 USD), dependiendo de la complejidad (capsulectomía total o en bloque), la necesidad de asociar un levantamiento (mastopexia) o rellenar volumen con grasa del paciente (lipofilling).',
    relatedProcedure: '/procedimientos/explantacion-mamaria',
    cluster: 'explantacion-mamaria',
    componentName: 'PrecioExplantacionPost',
    featuredImage: '/images/blog/explantacion-mamaria.jpg',
    faqs: [
      {
        question: '¿Por qué varía tanto el precio de la explantación?',
        answer: 'Depende de si necesitas reconstruir el volumen mamario caído (mastopexia con o sin grasa) o de si la extracción de cápsula requiere técnica En Bloc de alta complejidad.'
      },
      {
        question: '¿Qué incluye el presupuesto que me entregan?',
        answer: 'Honorarios del equipo quirúrgico, alquiler de quirófano en clínica de alta complejidad, honorarios de anestesiología, controles postoperatorios y estudio de patología.'
      }
    ]
  },
  {
    slug: 'facelift-cost-colombia-vs-usa-2026',
    locale: 'en',
    title: 'Facelift Cost: Colombia vs. USA (2026 Comparison)',
    subtitle: 'Save 60% on your deep plane facelift in Bogotá while receiving world-class board-certified surgical care.',
    metaDescription: 'Compare facelift costs between Colombia and the USA in 2026. Learn about savings, safety, and why U.S. patients travel to Bogotá for Deep Plane Facelift.',
    category: 'Lifting Hamaca',
    date: '2026-04-13',
    readingTime: '6 min',
    quickAnswer: 'A facelift in Bogotá, Colombia costs between $5,500 and $8,500 USD, representing a 60% to 70% savings compared to the USA or Canada, where prices range from $12,000 to $30,000 USD. This price is all-inclusive of surgical fees, anesthesia, and recovery checks.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'FaceliftCostEnPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: 'Why is plastic surgery more affordable in Colombia?',
        answer: 'Lower operating and overhead expenses, coupled with a highly favorable exchange rate, allow top-tier board-certified surgeons in Colombia to charge 60-70% less than surgeons in the US or Canada.'
      },
      {
        question: 'How long do I need to stay in Colombia after a facelift?',
        answer: 'You must plan to stay in Bogotá for at least 12 to 14 days post-op to ensure proper initial wound healing, stitch removal, and dynamic clearance before your flight.'
      }
    ]
  },
  {
    slug: 'explantacion-con-o-sin-pexia',
    locale: 'es',
    title: 'Explantación con o sin pexia (levantamiento de senos): ¿Cuál necesitas?',
    subtitle: 'Comparamos los criterios médicos para decidir si necesitas asociar un levantamiento en tu explantación.',
    metaDescription: 'Descubre si necesitas asociar una mastopexia (levantamiento) a tu cirugía de explantación mamaria en Bogotá. Analizamos elasticidad, volumen y ptosis.',
    category: 'Filosofía Dr. Face',
    date: '2026-04-14',
    readingTime: '6 min',
    quickAnswer: 'La mastopexia o pexia es necesaria tras un explante si presentas ptosis mamaria (pezón mirando hacia abajo), si llevaste prótesis grandes que estiraron la piel, o si tus tejidos tienen baja elasticidad. En casos de implantes pequeños y excelente tono cutáneo, puede realizarse un explante simple.',
    relatedProcedure: '/procedimientos/explantacion-mamaria',
    cluster: 'explantacion-mamaria',
    componentName: 'ExplantacionPexiaPost',
    featuredImage: '/images/blog/explantacion-mamaria.jpg',
    faqs: [
      {
        question: '¿Qué cicatriz deja el levantamiento mamario?',
        answer: 'Dependiendo del grado de caída, puede ser una cicatriz areolar (alrededor de la areola), vertical, o en forma de T invertida (ancla), diseñadas estéticamente para atenuarse.'
      },
      {
        question: '¿Puedo usar grasa para dar volumen en el levantamiento?',
        answer: 'Sí, la lipotransferencia mamaria es el complemento ideal para rellenar la parte superior del seno sin prótesis.'
      }
    ]
  },
  {
    slug: 'explantacion-en-bloque-vs-capsulectomia',
    locale: 'es',
    title: 'Explantación en bloque (En Bloc) vs. Capsulectomía total: diferencias',
    subtitle: 'Explicamos la diferencia técnica entre retirar el implante con su cápsula cerrada o disecarla por partes.',
    metaDescription: 'Diferencias clínicas entre explantación En Bloc (en bloque) y capsulectomía total en Bogotá. Conoce cuándo se indica cada una por seguridad.',
    category: 'Filosofía Dr. Face',
    date: '2026-04-15',
    readingTime: '6 min',
    quickAnswer: 'La explantación En Bloc consiste en retirar el implante y toda su cápsula cicatricial intactos y cerrados como una sola pieza. La capsulectomía total remueve todo el tejido capsular pero permite abrir el espacio para extraer la prótesis primero, indicada si hay riesgos pleurales o vasculares.',
    relatedProcedure: '/procedimientos/explantacion-mamaria',
    cluster: 'explantacion-mamaria',
    componentName: 'EnBlocVsCapsulectomiaPost',
    featuredImage: '/images/blog/explantacion-mamaria.jpg',
    faqs: [
      {
        question: '¿Cuándo es obligatoria la técnica En Bloc?',
        answer: 'Se indica fundamentalmente en casos de implantes rotos con sospecha de silicona libre o ante sospechas del linfoma asociado a implantes (BIA-ALCL).'
      },
      {
        question: '¿Toda paciente con Síndrome de ASIA requiere En Bloc?',
        answer: 'Lo vital es la capsulectomía total (extraer todo el tejido cicatricial). Si se puede hacer En Bloc de forma segura, se prefiere, pero la prioridad es no dañar la pleura pulmonar.'
      }
    ]
  },
  {
    slug: 'lip-lift-cicatriz-resultados',
    locale: 'es',
    title: 'Lip lift en Bogotá: cicatriz, resultados y diferencia con rellenos',
    subtitle: 'Aprende cómo el acortamiento del labio superior rejuvenece tu sonrisa de forma permanente sin efecto boca de pato.',
    metaDescription: 'Todo sobre el Lip Lift o levantamiento de labio superior en Bogotá. Descubre dónde se ubica la cicatriz, resultados naturales y diferencia con rellenos.',
    category: 'Lifting Hamaca',
    date: '2026-04-16',
    readingTime: '6 min',
    quickAnswer: 'El Lip Lift es un procedimiento quirúrgico ambulatorio que acorta la distancia entre la base de la nariz y el labio superior, evertiendo la mucosa roja. Corrige el labio largo que cubre los dientes al hablar, logrando un resultado definitivo sin la proyección artificial de los rellenos de ácido hialurónico.',
    relatedProcedure: '/procedimientos/lip-lift',
    cluster: 'lip-lift',
    componentName: 'LipLiftCicatrizPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Cuánto dura la cicatrización del Lip Lift?',
        answer: 'Los puntos se retiran a los 7 días. La cicatriz en la base de la nariz se enrojece ligeramente al principio y madura haciéndose casi invisible entre el mes 2 y 3.'
      },
      {
        question: '¿Se realiza bajo anestesia general?',
        answer: 'No, por lo general se realiza bajo anestesia local en consultorio o con sedación suave, de forma totalmente ambulatoria.'
      }
    ]
  },
  {
    slug: 'edad-ideal-lifting-facial',
    locale: 'es',
    title: '¿A qué edad hacerse un lifting facial? Señales de que es el momento',
    subtitle: 'Analizamos por qué la elasticidad de los tejidos y la caída muscular definen el momento quirúrgico y no tu edad.',
    metaDescription: '¿Cuándo hacerse un lifting facial? Conoce las señales de flacidez en mandíbula y cuello, la tendencia del lifting preventivo y la edad ideal en Bogotá.',
    category: 'Lifting Hamaca',
    date: '2026-04-17',
    readingTime: '5 min',
    quickAnswer: 'La edad ideal para un lifting facial se define por la pérdida de definición del contorno mandibular (jowls) y bandas musculares en el cuello. Puede realizarse de forma preventiva entre los 35 y 45 años con recuperaciones rápidas, o como corrección profunda a partir de los 50 años mediante técnica Deep Plane.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'EdadIdealLiftingPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Tiene sentido un lifting a los 40 años?',
        answer: 'Sí. Se conoce como lifting preventivo o de mantenimiento. Ayuda a reposicionar tejidos incipientes y requiere cirugías más cortas con resultados muy sutiles.'
      },
      {
        question: '¿Qué pasa si espero hasta los 65 años?',
        answer: 'El lifting sigue siendo viable y altamente efectivo, pero requerirá una técnica de plano profundo completa para manejar la flacidez cutánea y muscular avanzada.'
      }
    ]
  },
  {
    slug: 'recuperacion-lifting-facial-dia-a-dia',
    locale: 'es',
    title: 'Recuperación del lifting facial día a día: lo que debes esperar',
    subtitle: 'Guía del postoperatorio: control de inflamación, retiro de puntos y cuándo volver a tu vida social.',
    metaDescription: 'Guía detallada del postoperatorio de un lifting facial. Qué esperar del día 1 al 14, cuidados posturales, manejo de morados y cicatrización en Bogotá.',
    category: 'Lifting Hamaca',
    date: '2026-04-18',
    readingTime: '6 min',
    quickAnswer: 'La recuperación del lifting facial tiene su pico de inflamación en los primeros 3 días. Los puntos se retiran hacia el día 7 y a partir del día 10 a 14 la mayoría de las pacientes pueden retomar sus labores de oficina. Los esfuerzos físicos pesados y gimnasio se suspenden por 3 a 4 semanas.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'RecuperacionLiftingPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Qué cuidados debo tener para dormir?',
        answer: 'Debes dormir boca arriba y con la cabeza elevada a unos 30-45 grados (usando dos almohadas) durante la primera semana para facilitar el drenaje.'
      },
      {
        question: '¿Cuándo puedo usar maquillaje en las cicatrices?',
        answer: 'Generalmente a partir del día 10-12 postoperatorio, una vez que se retiran los puntos y las microcostras de las incisiones han sanado.'
      }
    ]
  },
  {
    slug: 'recuperacion-explantacion-mamaria',
    locale: 'es',
    title: 'Recuperación tras explantación mamaria: guía semana a semana',
    subtitle: 'El proceso físico y de desintoxicación inmunológica tras el retiro definitivo de prótesis.',
    metaDescription: 'Postoperatorio de la explantación mamaria en Bogotá. Conoce los cuidados de heridas, brasier especial, y la desintoxicación inmunológica semana a semana.',
    category: 'Filosofía Dr. Face',
    date: '2026-04-19',
    readingTime: '6 min',
    quickAnswer: 'La recuperación de una explantación mamaria implica reposo relativo la primera semana (retiro de drenes día 3-5). En las semanas 2 a 4 desciende la inflamación asimétrica y se percibe la mejora sistémica del Síndrome de ASIA. La actividad física de impacto se retoma a partir del segundo mes.',
    relatedProcedure: '/procedimientos/explantacion-mamaria',
    cluster: 'explantacion-mamaria',
    componentName: 'RecuperacionExplantacionPost',
    featuredImage: '/images/blog/explantacion-mamaria.jpg',
    faqs: [
      {
        question: '¿Debo usar un brasier especial?',
        answer: 'Sí, es indispensable utilizar un brasier postoperatorio de compresión moderada y sin varillas metálicas las 24 horas del día durante el primer mes.'
      },
      {
        question: '¿Cuándo se normalizan los síntomas de ASIA?',
        answer: 'Varía según la paciente; algunas notan alivio del dolor y la fatiga en las primeras semanas, mientras que la estabilización inmunitaria total puede tomar de 3 a 6 meses.'
      }
    ]
  },
  {
    slug: 'como-quedan-senos-despues-explantacion',
    locale: 'es',
    title: '¿Cómo quedan los senos después de retirar los implantes? (Casos Reales)',
    subtitle: 'Desmitificamos el aspecto estético final, la retracción de piel y el uso de tu propia grasa.',
    metaDescription: '¿Cómo se ven los senos tras el explante? Conoce cómo la piel se retrae, el papel del levantamiento (mastopexia) y la reconstrucción con lipotransferencia en Bogotá.',
    category: 'Filosofía Dr. Face',
    date: '2026-04-20',
    readingTime: '6 min',
    quickAnswer: 'Tras un explante, la piel experimenta una retracción natural durante los primeros 3 a 6 meses. Si hay caída marcada, asociamos una mastopexia para dar forma firme y estética. Además, la lipotransferencia (inyectar tu propia grasa purificada) restaura volumen en el polo superior del seno de forma natural.',
    relatedProcedure: '/procedimientos/explantacion-mamaria',
    cluster: 'explantacion-mamaria',
    componentName: 'ComoQuedanSenosPost',
    featuredImage: '/images/blog/explantacion-mamaria.jpg',
    faqs: [
      {
        question: '¿La inyección de grasa se absorbe?',
        answer: 'Un porcentaje de la grasa inyectada (alrededor del 30-40%) se reabsorbe de forma natural en los primeros 3 meses. La grasa que sobrevive permanece de forma definitiva.'
      },
      {
        question: '¿Quedaré plana tras el explante?',
        answer: 'El volumen final dependerá de tu tejido mamario natural previo. El uso de lipotransferencia y levantamiento ayuda a optimizar y destacar el volumen que posees.'
      }
    ]
  },
  {
    slug: 'parpados-caidos-causas-estetico-funcional',
    locale: 'es',
    title: 'Párpados caídos: causas, cuándo es estético y cuándo funcional',
    subtitle: 'Aprende a diferenciar el exceso de piel del párpado (dermatocalasis) de la caída muscular (ptosis palpebral).',
    metaDescription: 'Párpados caídos en Bogotá: diferencias entre exceso de piel estético y ptosis palpebral funcional que obstruye tu visión. Diagnóstico y tratamiento quirúrgico.',
    category: 'Blefaroplastia',
    date: '2026-04-21',
    readingTime: '5 min',
    quickAnswer: 'La caída de párpados se produce por exceso de piel flácida (dermatocalasis) o por debilidad del músculo elevador (ptosis). Es una cirugía estética cuando rejuvenece la mirada cansada, y funcional cuando el exceso de piel obstruye la pupila reduciendo el campo visual del paciente.',
    relatedProcedure: '/procedimientos/blefaroplastia',
    cluster: 'blefaroplastia',
    componentName: 'ParpadosCaidosPost',
    featuredImage: '/images/blog/blefaroplastia.jpg',
    faqs: [
      {
        question: '¿La cirugía funcional la cubre la medicina prepagada?',
        answer: 'Depende de la póliza y de si un examen de campos visuales computarizados demuestra obstrucción del eje visual. Nosotros te asesoramos en la evaluación.'
      },
      {
        question: '¿Cuánto dura la cirugía de párpados superiores?',
        answer: 'Dura aproximadamente 35 a 50 minutos, se realiza con anestesia local y la recuperación rápida toma de 5 a 7 días.'
      }
    ]
  },
  {
    slug: 'blefaroplastia-superior-vs-inferior',
    locale: 'es',
    title: 'Blefaroplastia superior vs. inferior vs. ambas: ¿Qué necesitas?',
    subtitle: 'Analizamos las diferencias en incisiones, objetivos quirúrgicos y la combinación para una mirada descansada.',
    metaDescription: 'Blefaroplastia superior, inferior o completa en Bogotá. Comparamos técnicas (transconjuntival, fat sliding) e indicaciones para eliminar bolsas y refrescar ojos.',
    category: 'Blefaroplastia',
    date: '2026-04-22',
    readingTime: '6 min',
    quickAnswer: 'La blefaroplastia superior elimina el encapotamiento de piel en el párpado superior. La inferior corrige las bolsas de grasa y ojeras del párpado inferior (preferiblemente vía transconjuntival sin cicatriz externa). La blefaroplastia completa combina ambas para rejuvenecer globalmente la mirada.',
    relatedProcedure: '/procedimientos/blefaroplastia',
    cluster: 'blefaroplastia',
    componentName: 'BlefaroSuperiorInferiorPost',
    featuredImage: '/images/blog/blefaroplastia.jpg',
    faqs: [
      {
        question: '¿Qué es la blefaroplastia transconjuntival?',
        answer: 'Es la técnica para operar el párpado inferior por dentro del ojo. Permite retirar o reposicionar las bolsas de grasa sin dejar cicatrices externas visibles.'
      },
      {
        question: '¿Se pueden eliminar las patas de gallo con blefaroplastia?',
        answer: 'Suaviza la piel adyacente, pero no detiene el pliegue muscular dinámico al sonreír (efecto acordeón). Para las patas de gallo se complementa con toxina botulínica.'
      }
    ]
  },
  {
    slug: 'precio-lifting-facial-bogota',
    locale: 'es',
    title: 'Lifting facial precio Bogotá 2026: rangos reales y qué incluye',
    subtitle: 'Guía de costos honesta para un estiramiento facial, honorarios médicos y valor de la seguridad en clínica.',
    metaDescription: '¿Cuánto cuesta un lifting facial en Bogotá en 2026? Rangos de precios de Deep Plane, SMAS y minilifting. Qué influye en el presupuesto y honorarios médicos.',
    category: 'Lifting Hamaca',
    date: '2026-04-23',
    readingTime: '6 min',
    quickAnswer: 'El precio de un lifting facial en Bogotá oscila entre 18,000,000 COP y 35,000,000 COP ($5,500 - $8,500 USD), variando según la técnica (Deep Plane, Hamaca, SMAS), la complejidad del cuello y si se asocia blefaroplastia o injertos de grasa ricos en células madre.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'PrecioLiftingPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Por qué no elegir la opción más económica de lifting?',
        answer: 'Porque un lifting mal ejecutado o en clínicas no acreditadas puede causar asimetrías faciales, mala cicatrización o daños nerviosos irreversibles. La seguridad es primero.'
      },
      {
        question: '¿La valoración inicial tiene costo?',
        answer: 'Sí, la valoración presencial o virtual con el Dr. Andrés Pérez Nieto tiene un costo reembolsable o abono a los derechos quirúrgicos de tu procedimiento.'
      }
    ]
  },
  {
    slug: 'botox-vs-acido-hialuronico-vs-blefaroplastia',
    locale: 'es',
    title: 'Botox vs. Ácido Hialurónico vs. Blefaroplastia: ¿Qué necesitas?',
    subtitle: 'Comparamos tres enfoques distintos para rejuvenecer la mirada y eliminar el cansancio ocular.',
    metaDescription: '¿Botox, ácido hialurónico o blefaroplastia para tus ojos? Comparamos indicaciones, límites y cuándo necesitas cirugía de párpados en Bogotá.',
    category: 'Blefaroplastia',
    date: '2026-04-24',
    readingTime: '6 min',
    quickAnswer: 'El botox relaja arrugas dinámicas (patas de gallo). El ácido hialurónico rellena el surco hundido de la ojera. La blefaroplastia quirúrgica es el único tratamiento definitivo para retirar la piel sobrante y eliminar bolsas de grasa.',
    relatedProcedure: '/procedimientos/blefaroplastia',
    cluster: 'blefaroplastia',
    componentName: 'BotoxVsAhVsBlefaroPost',
    featuredImage: '/images/blog/blefaroplastia.jpg',
    faqs: [
      {
        question: '¿Se pueden combinar los tres?',
        answer: 'Sí. Es muy común realizar una blefaroplastia y complementar en el postoperatorio con botox en frente y patas de gallo para un refrescamiento total.'
      },
      {
        question: '¿El ácido hialurónico sirve para párpados caídos?',
        answer: 'No. El relleno da volumen, no recorta piel flácida. Poner relleno en un párpado muy caído puede causar aspecto inflamado.'
      }
    ]
  },
  {
    slug: 'rinoplastia-preservacion-tecnica-preserve',
    locale: 'es',
    title: 'Rinoplastia de preservación: ¿Qué es y cuáles son sus ventajas?',
    subtitle: 'Descubre cómo corregimos el dorso de la nariz sin limar ni romper el hueso de forma agresiva.',
    metaDescription: 'Todo sobre la rinoplastia de preservación en Bogotá. Conoce la técnica Let Down, ventajas de recuperación rápida y resultados naturales.',
    category: 'Lifting Hamaca',
    date: '2026-04-25',
    readingTime: '6 min',
    quickAnswer: 'La rinoplastia de preservación (Preserve) consiste en descender la estructura nasal completa realizando cortes en el septum profundo, en lugar de romper o limar el puente de la nariz. Esto preserva el dorso natural, reduce la inflamación y conserva la función respiratoria intacta.',
    relatedProcedure: '/procedimientos/rinoplastia',
    cluster: 'rinoplastia',
    componentName: 'RinoplastiaPreservacionPost',
    featuredImage: '/images/blog/rinoplastia.jpg',
    faqs: [
      {
        question: '¿La técnica Preserve es para todos los casos?',
        answer: 'Es ideal para gibas primarias (narices no operadas antes). En rinoplastias secundarias o desviaciones severas, solemos preferir técnicas estructurales.'
      },
      {
        question: '¿La recuperación es más rápida?',
        answer: 'Sí. Al no dañar el periostio ni los vasos del puente nasal, los morados y la inflamación postoperatoria son mínimos.'
      }
    ]
  },
  {
    slug: 'perfiloplastia-nariz-menton',
    locale: 'es',
    title: 'Perfiloplastia en Bogotá: La armonía perfecta entre nariz y mentón',
    subtitle: 'Por qué cambiar solo la nariz a veces no basta y cómo balanceamos tu perfil en una sola cirugía.',
    metaDescription: '¿Qué es la perfiloplastia en Bogotá? Analizamos el balance entre rinoplastia y mentoplastia para un perfil armónico y natural. Casos y beneficios.',
    category: 'Lifting Hamaca',
    date: '2026-04-26',
    readingTime: '6 min',
    quickAnswer: 'La perfiloplastia es la combinación quirúrgica de rinoplastia y mentoplastia en un solo tiempo quirúrgico. Permite balancear la proyección de la nariz y del mentón, logrando una simetría facial óptima que suaviza las facciones del perfil.',
    relatedProcedure: '/procedimientos/mentoplastia',
    cluster: 'rinoplastia',
    componentName: 'PerfiloplastiaPost',
    featuredImage: '/images/blog/rinoplastia.jpg',
    faqs: [
      {
        question: '¿Qué tipo de implante de mentón se utiliza?',
        answer: 'Generalmente utilizamos implantes de silicona sólida o Medpor de grado médico, con un ajuste personalizado a la anatomía de tu mandíbula.'
      },
      {
        question: '¿La cicatriz de mentón queda por fuera?',
        answer: 'No necesariamente. La mayoría de las veces el abordaje se realiza por dentro de la boca (intraoral) sin dejar cicatrices externas visibles.'
      }
    ]
  },
  {
    slug: 'recuperacion-blefaroplastia-cuidados',
    locale: 'es',
    title: 'Recuperación de blefaroplastia: Guía y cuidados postoperatorios',
    subtitle: 'Te enseñamos cómo cuidar tus párpados, aplicar frío y manejar la inflamación en casa.',
    metaDescription: 'Guía detallada de recuperación de cirugía de párpados en Bogotá. Cuidados diarios, manejo de morados, puntos y retorno al trabajo.',
    category: 'Blefaroplastia',
    date: '2026-04-27',
    readingTime: '6 min',
    quickAnswer: 'La recuperación de una blefaroplastia requiere reposo semisentado y compresas frías los primeros 3 días. Los puntos se retiran al día 6 y la mayoría de los morados desaparecen a los 10 días, permitiendo retomar actividades normales y usar gafas de sol.',
    relatedProcedure: '/procedimientos/blefaroplastia',
    cluster: 'blefaroplastia',
    componentName: 'RecuperacionBlefaroPost',
    featuredImage: '/images/blog/blefaroplastia.jpg',
    faqs: [
      {
        question: '¿Cuándo puedo usar maquillaje en los ojos?',
        answer: 'Recomendamos esperar al menos 10 a 12 días post-op, una vez que los puntos estén retirados y las incisiones estén completamente cerradas.'
      },
      {
        question: '¿Duele el postoperatorio de párpados?',
        answer: 'Es una cirugía muy poco dolorosa. Sentirás tirantez y resequedad ocular, pero se maneja fácilmente con analgésicos comunes y gotas lubricantes.'
      }
    ]
  },
  {
    slug: 'lifting-sin-cirugia-vs-quirurgico',
    locale: 'es',
    title: 'Lifting sin cirugía vs. quirúrgico: ¿Cuál elegir en 2026?',
    subtitle: 'Comparamos tecnologías no invasivas (HIFU, tensores) con el estiramiento facial real.',
    metaDescription: 'Lifting no quirúrgico vs. lifting facial en Bogotá. Comparamos resultados de hilos tensores, Morpheus y cirugía de plano profundo.',
    category: 'Lifting Hamaca',
    date: '2026-04-28',
    readingTime: '6 min',
    quickAnswer: 'Los tratamientos sin cirugía (HIFU, radiofrecuencia) mejoran la calidad de la piel y previenen flacidez leve en pacientes jóvenes. Para descolgamiento moderado a severo y definición de cuello, el lifting quirúrgico es la única solución definitiva y estructural.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'LiftingSinCirugiaPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Los hilos tensores reemplazan a un lifting?',
        answer: 'No. Los hilos ofrecen una tracción temporal de pocos meses y no retiran piel sobrante. El lifting reposiciona la musculatura de forma estable por más de 10 años.'
      },
      {
        question: '¿A partir de qué nivel de flacidez es necesaria la cirugía?',
        answer: 'Cuando existe descolgamiento en la mandíbula (bolsas de jowls) y bandas musculares laxas en el cuello, los inyectables o aparatos ya no son efectivos.'
      }
    ]
  },
  {
    slug: 'pexia-mamaria-que-es',
    locale: 'es',
    title: 'Pexia mamaria (levantamiento de senos): Qué es y técnicas',
    subtitle: 'Todo sobre la mastopexia, corrección de la caída y cómo lucir un busto firme sin prótesis.',
    metaDescription: 'Guía de pexia mamaria o mastopexia en Bogotá. Descubre qué es, tipos de incisiones (dona, paleta, ancla) y cómo se reconstruye el seno caído.',
    category: 'Filosofía Dr. Face',
    date: '2026-04-29',
    readingTime: '6 min',
    quickAnswer: 'La pexia mamaria es la cirugía para elevar y remodelar senos caídos (ptosis). Consiste en reposicionar el tejido mamario propio y recortar el exceso de piel flácida. Las incisiones varían entre periareolar, vertical o en T invertida según el grado de caída.',
    relatedProcedure: '/procedimientos/pexia',
    cluster: 'explantacion-mamaria',
    componentName: 'PexiaMamariaQueEsPost',
    featuredImage: '/images/blog/explantacion-mamaria.jpg',
    faqs: [
      {
        question: '¿Es obligatorio usar implantes en una pexia?',
        answer: 'No. Podemos realizar un levantamiento simple utilizando tu propia glándula mamaria para dar forma y proyección natural, o asociar transferencia de grasa.'
      },
      {
        question: '¿Cómo quedan las cicatrices de la pexia?',
        answer: 'Al principio son rojizas y firmes. Con cuidados postoperatorios adecuados, cremas cicatrizantes y el paso de los meses, se aclaran y difuminan notablemente.'
      }
    ]
  },
  {
    slug: 'rinoplastia-ultrasonica-vs-tradicional',
    locale: 'es',
    title: 'Rinoplastia Ultrasónica vs. Tradicional: Diferencias clave',
    subtitle: 'Comparamos la tecnología piezoeléctrica de alta precisión con los métodos manuales.',
    metaDescription: 'Rinoplastia ultrasónica piezoeléctrica vs. tradicional en Bogotá. Analizamos dolor, inflamación y precisión en la remodelación ósea nasal.',
    category: 'Lifting Hamaca',
    date: '2026-04-30',
    readingTime: '6 min',
    quickAnswer: 'La rinoplastia ultrasónica utiliza tecnología piezoeléctrica para esculpir el hueso nasal con vibraciones ultrasónicas, respetando vasos sanguíneos y piel. El método tradicional utiliza limas mecánicas y osteótomos manuales, produciendo mayor trauma e inflamación postoperatoria.',
    relatedProcedure: '/procedimientos/rinoplastia',
    cluster: 'rinoplastia',
    componentName: 'RinoUltrasonicaVsTradicionalPost',
    featuredImage: '/images/blog/rinoplastia.jpg',
    faqs: [
      {
        question: '¿La rinoplastia ultrasónica duele menos?',
        answer: 'Sí. Al no dañar vasos sanguíneos, la inflamación inicial y el dolor postoperatorio son drásticamente menores, requiriendo menos analgésicos.'
      },
      {
        question: '¿Las incisiones externas son obligatorias?',
        answer: 'Generalmente se realiza mediante un abordaje abierto para poder visualizar directamente las estructuras óseas y aplicar el terminal ultrasónico.'
      }
    ]
  },
  {
    slug: 'combinacion-procedimientos-faciales',
    locale: 'es',
    title: 'Combinación de procedimientos faciales: Rejuvenecimiento global',
    subtitle: 'Analizamos los beneficios de asociar lifting, párpados e injertos de grasa en una sola cirugía.',
    metaDescription: 'Beneficios de combinar cirugías faciales en Bogotá. Conoce la seguridad, costos unificados y cómo lograr resultados armónicos y naturales.',
    category: 'Lifting Hamaca',
    date: '2026-05-01',
    readingTime: '6 min',
    quickAnswer: 'Combinar procedimientos faciales (como lifting con blefaroplastia e injertos de grasa con células madre) permite tratar de forma simultánea la flacidez, el exceso de piel y la pérdida de volumen, logrando un resultado mucho más equilibrado y natural en una sola recuperación.',
    relatedProcedure: '/procedimientos/lipofilling-celulas-madre',
    cluster: 'lifting-facial',
    componentName: 'CombinacionProcedimientosPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Es seguro durar muchas horas en cirugía combinada?',
        answer: 'Sí, siempre que el paciente esté sano, se realicen exámenes preoperatorios estrictos y la cirugía se limite a tiempos seguros bajo anestesiólogos calificados.'
      },
      {
        question: '¿El postoperatorio es más difícil?',
        answer: 'Hay mayor área inflamada, pero la recuperación transcurre en el mismo periodo de tiempo de 10 a 14 días que requiere una sola cirugía mayor.'
      }
    ]
  },
  {
    slug: 'recuperacion-rinoplastia-mes-a-mes',
    locale: 'es',
    title: 'Recuperación de rinoplastia: Qué esperar mes a mes',
    subtitle: 'Guía detallada del proceso de desinflamación y cambios en la punta nasal durante el primer año.',
    metaDescription: 'Evolución mes a mes del postoperatorio de rinoplastia en Bogotá. Retiro de férula, desinflamación de la punta y resultado final al año.',
    category: 'Lifting Hamaca',
    date: '2026-05-02',
    readingTime: '6 min',
    quickAnswer: 'El postoperatorio de rinoplastia retira la férula al día 7. A las 3 semanas baja la mayor parte de la inflamación. Entre el mes 2 y 6 la punta nasal se ablanda y desinflama, logrando el resultado final y definitivo al año de la cirugía.',
    relatedProcedure: '/procedimientos/rinoplastia',
    cluster: 'rinoplastia',
    componentName: 'RecuperacionRinoplastiaPost',
    featuredImage: '/images/blog/rinoplastia.jpg',
    faqs: [
      {
        question: '¿Cuándo puedo volver a hacer ejercicio físico?',
        answer: 'Actividad cardiovascular ligera a partir de la semana 4. Deportes de contacto o pesas pesadas deben suspenderse por al menos 2 meses.'
      },
      {
        question: '¿La punta nasal se cae después de la cirugía?',
        answer: 'Durante el primer mes la punta puede verse artificialmente elevada debido a la inflamación del labio superior. Con los meses, cede unos milímetros asentándose en su posición natural.'
      }
    ]
  },
  {
    slug: 'mentoplastia-aumento-menton',
    locale: 'es',
    title: 'Mentoplastia de aumento en Bogotá: Implante vs. avance óseo',
    subtitle: 'Analizamos las dos técnicas para definir tu perfil mandibular y proyectar el mentón corto.',
    metaDescription: 'Mentoplastia de aumento en Bogotá. Comparamos prótesis de silicona con osteotomía de avance óseo. Criterios, cicatrices y resultados.',
    category: 'Lifting Hamaca',
    date: '2026-05-03',
    readingTime: '6 min',
    quickAnswer: 'El aumento de mentón mediante prótesis de silicona es un procedimiento ambulatorio corto (30 min). El avance óseo realiza un corte preciso en la barbilla para deslizar tu propio hueso hacia adelante, ideal para modificar también la altura y evitar prótesis.',
    relatedProcedure: '/procedimientos/mentoplastia',
    cluster: 'rinoplastia',
    componentName: 'MentoplastiaAumentoPost',
    featuredImage: '/images/blog/rinoplastia.jpg',
    faqs: [
      {
        question: '¿Se puede sentir el implante al tacto?',
        answer: 'Si el implante se coloca en el plano correcto (debajo del periostio) y se fija bien, no se desplaza ni se siente al tacto, integrándose a tu contorno mandibular.'
      },
      {
        question: '¿Cuál técnica tiene una recuperación más rápida?',
        answer: 'La mentoplastia de implante es menos invasiva y su desinflamación toma de 5 a 7 días. El avance óseo toma de 10 a 14 días.'
      }
    ]
  },
  {
    slug: 'deep-plane-facelift-in-colombia',
    locale: 'en',
    title: 'Deep Plane Facelift in Colombia: The Ultimate International Guide',
    subtitle: 'Why U.S. and Canadian patients choose Bogotá for advanced board-certified facial rejuvenation.',
    metaDescription: 'Complete guide for U.S. and Canadian patients seeking a Deep Plane Facelift in Bogotá, Colombia. Trajectory, costs, board certifications, and logistics.',
    category: 'Lifting Hamaca',
    date: '2026-05-04',
    readingTime: '7 min',
    quickAnswer: 'U.S. and Canadian patients travel to Bogotá for a Deep Plane Facelift to receive world-class, board-certified care (SCCP/ISAPS) with savings of 60% to 70% compared to North America. Dr. Andrés Pérez Nieto offers U.S. training (Illinois/Manhattan Eye & Ear) and comprehensive concierge logistics.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'DeepPlaneFaceliftColEnPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: 'Is a Deep Plane Facelift safe in Colombia?',
        answer: 'Yes, if performed by a board-certified plastic surgeon in an accredited high-complexity clinic. Dr. Andrés Pérez Nieto follows the same strict safety protocols used in U.S. surgical centers.'
      },
      {
        question: 'What is the required stay in Bogotá?',
        answer: 'You must plan to stay in Bogotá for 12 to 14 days post-op to complete stitch removal and final medical checks before flying home.'
      }
    ]
  },
  {
    slug: 'breast-explant-surgery-in-colombia',
    locale: 'en',
    title: 'Breast Explant Surgery in Colombia: Total Capsulectomy Guide',
    subtitle: 'Safe implant removal, autoimmune symptoms (BII), and natural breast reconstruction in Bogotá.',
    metaDescription: 'Breast explant surgery in Bogotá, Colombia for U.S./Canadian patients. Total capsulectomy, En Bloc technique, recovery, and natural fat transfer.',
    category: 'Filosofía Dr. Face',
    date: '2026-05-05',
    readingTime: '7 min',
    quickAnswer: 'Breast explantation in Bogotá consists of removing the implants and their surrounding scar capsule (total capsulectomy or En Bloc technique). This treatment addresses auto-immune Breast Implant Illness (BII) symptoms, with options for natural fat transfer (lipofilling) and breast lift.',
    relatedProcedure: '/procedimientos/explantacion-mamaria',
    cluster: 'explantacion-mamaria',
    componentName: 'BreastExplantColEnPost',
    featuredImage: '/images/blog/explantacion-mamaria.jpg',
    faqs: [
      {
        question: 'Do you offer En Bloc explantation?',
        answer: 'Yes. Whenever clinically safe, we prioritize the En Bloc technique to extract the implant and capsule intact to prevent any gel leakage from entering your system.'
      },
      {
        question: 'How much does explant surgery cost in Colombia?',
        answer: 'Explant surgery in Bogotá ranges from $3,500 to $6,500 USD, representing a 60% savings compared to the U.S. and Canada, including clinical fees and post-op care.'
      }
    ]
  },
  {
    slug: 'is-plastic-surgery-in-colombia-safe',
    locale: 'en',
    title: 'Is Plastic Surgery in Colombia Safe? Certified Surgeon\'s Advice',
    subtitle: 'How to verify credentials, check RETHUS, and choose accredited clinics to ensure a secure procedure.',
    metaDescription: 'Is plastic surgery safe in Colombia? Learn how to verify board certification (SCCP, RETHUS), choose accredited surgical clinics, and avoid medical red flags.',
    category: 'Filosofía Dr. Face',
    date: '2026-05-06',
    readingTime: '6 min',
    quickAnswer: 'Plastic surgery in Colombia is highly safe when performed by a surgeon certified by the Sociedad Colombiana de Cirugía Plástica (SCCP), registered in RETHUS, operating in high-complexity hospitals accredited by the Ministry of Health, and providing transparent risk consultations.',
    relatedProcedure: '/conoce-doctor',
    cluster: 'consejos',
    componentName: 'IsSurgerySafeColEnPost',
    featuredImage: '/images/blog/consejos.jpg',
    faqs: [
      {
        question: 'How do I check if my surgeon is certified?',
        answer: 'You can search their name on the official RETHUS registry and confirm their active membership on the Sociedad Colombiana de Cirugía Plástica (SCCP) directory website.'
      },
      {
        question: 'What are the main red flags when choosing a clinic?',
        answer: 'Avoid clinics operating in private apartments or offices, extremely cheap prices, and doctors who promise risk-free results or refuse to show board certifications.'
      }
    ]
  },
  {
    slug: 'envejecimiento-cuello-bandas-platismales',
    locale: 'es',
    title: 'El cuello también envejece: bandas, papada y laxitud',
    subtitle: 'La importancia de tratar la anatomía muscular y grasa profunda en el rejuvenecimiento cervical.',
    metaDescription: 'Descubre por qué envejece el cuello y cómo tratar las bandas platismales, la papada y la laxitud profunda mediante la técnica de Hamaca Lift en Bogotá.',
    category: 'Lifting Hamaca',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'El envejecimiento del cuello combina flacidez cutánea, bandas musculares platismales y acumulación de grasa submental y subplatismal. Para lograr un cuello terso y natural, es fundamental suspender estas estructuras profundas con técnicas de plano profundo como el Hamaca Lift en lugar de solo estirar la piel.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'EnvejecimientoCuelloPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Qué son las bandas platismales?',
        answer: 'Son cuerdas musculares verticales causadas por la flacidez e hiperactividad del borde anterior del músculo platisma.'
      },
      {
        question: '¿Cómo se trata el exceso de grasa profunda bajo el mentón?',
        answer: 'Mediante la disección del plano subplatismal para resecar o reposicionar la grasa profunda en combinación con la platismoplastia.'
      }
    ]
  },
  {
    slug: 'lifting-facial-despues-rellenos-complicaciones',
    locale: 'es',
    title: 'Lifting facial después de rellenos (ácido hialurónico)',
    subtitle: 'Complicaciones y consideraciones técnicas del lifting de plano profundo ante inyectables previos.',
    metaDescription: '¿Es seguro hacerse un lifting facial tras haber usado rellenos de ácido hialurónico? Conoce la fibrosis, distorsión de planos y el uso de hialuronidasa en Bogotá.',
    category: 'Lifting Hamaca',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'Realizar un lifting facial tras el uso de ácido hialurónico presenta desafíos técnicos como la fibrosis, migración de producto y distorsión de los planos anatómicos. Se recomienda aplicar hialuronidasa semanas antes del procedimiento para disolver el relleno y asegurar un plano de disección limpio y seguro.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'LiftingDespuesRellenosPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Se puede hacer un lifting si tengo rellenos?',
        answer: 'Sí, pero requiere disolver previamente el ácido hialurónico con hialuronidasa y tener especial precaución con la fibrosis intraoperatoria.'
      },
      {
        question: '¿Cuánto tiempo antes de la cirugía debo retirar los rellenos?',
        answer: 'Se aconseja infiltrar hialuronidasa de dos a cuatro semanas antes del lifting para desinflamar y regularizar los tejidos.'
      }
    ]
  },
  {
    slug: 'lifting-facial-despues-hilos-tensores-fibrosis',
    locale: 'es',
    title: 'Lifting facial después de hilos tensores',
    subtitle: 'Fibrosis, retención de fragmentos y retos anatómicos en la cirugía secundaria.',
    metaDescription: 'Analizamos las complicaciones y retos técnicos de realizar un lifting facial después de hilos tensores en Bogotá. Entiende la fibrosis y cómo superarla.',
    category: 'Lifting Hamaca',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'El lifting facial posterior a hilos tensores es complejo debido a la fibrosis densa, la reacción de cuerpo extraño y los fragmentos retenidos que borran los planos anatómicos. Requiere una disección cortante minuciosa en plano profundo para reposicionar el SMAS sin dañar las estructuras faciales.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'LiftingDespuesHilosPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Los hilos tensores dificultan un lifting posterior?',
        answer: 'Sí. La fibrosis generada por los hilos borra los planos de disección y aumenta la adherencia del SMAS a la piel.'
      },
      {
        question: '¿Es posible retirar los hilos anteriores durante la cirugía?',
        answer: 'Sí, el cirujano retira de forma minuciosa todos los fragmentos visibles y accesibles de hilos durante la disección del plano profundo.'
      }
    ]
  },
  {
    slug: 'lifting-facial-hombres-cicatriz-patilla',
    locale: 'es',
    title: 'Hombres y lifting facial: consideraciones especiales',
    subtitle: 'Cómo planificar cicatrices, conservar la patilla y reducir el riesgo de hematoma en el rostro masculino.',
    metaDescription: 'Guía sobre lifting facial para hombres en Bogotá. Conoce la planificación de cicatrices en la patilla, manejo de la barba y prevención de hematomas.',
    category: 'Lifting Hamaca',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'El lifting facial masculino requiere consideraciones anatómicas especiales como evitar cicatrices detrás del trago para impedir el crecimiento de vello de la barba en el oído, preservar la posición de la patilla y realizar una hemostasia exhaustiva debido al doble riesgo de hematoma en hombres.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'LiftingHombresPost',
    featuredImage: '/images/blog/lifting-facial.jpg',
    faqs: [
      {
        question: '¿Cómo quedan las cicatrices del lifting en un hombre?',
        answer: 'Se diseñan pre-auriculares siguiendo arrugas naturales y rodeando la patilla para evitar deformar la línea del pelo o de la barba.'
      },
      {
        question: '¿Por qué sangran más los hombres en esta cirugía?',
        answer: 'La piel masculina es más gruesa y tiene mayor vascularización para nutrir los folículos pilosos de la barba, lo que eleva el riesgo de hematoma.'
      }
    ]
  },
  {
    slug: 'envejecimiento-ojos-mirada-cansada',
    locale: 'es',
    title: 'El envejecimiento de los ojos comienza antes de lo que imaginas',
    subtitle: 'La ciencia detrás de la mirada cansada, pérdida de volumen periocular y arrugas dinámicas.',
    metaDescription: 'Entiende cómo envejece la mirada de forma temprana. Analizamos la mirada cansada, arrugas dinámicas y la diferencia entre ptosis y dermatocalasis en Bogotá.',
    category: 'Blefaroplastia',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'El envejecimiento periocular empieza temprano con la atrofia grasa y pérdida de volumen periorbital. Distinguir entre dermatocalasis (exceso de piel) y ptosis (debilidad del músculo elevador) es vital para tratar la mirada de forma adecuada y no solo retirar piel.',
    relatedProcedure: '/procedimientos/blefaroplastia',
    cluster: 'blefaroplastia',
    componentName: 'EnvejecimientoOjosPost',
    featuredImage: '/images/blog/blefaroplastia.jpg',
    faqs: [
      {
        question: '¿Por qué se ve cansada la mirada a una edad temprana?',
        answer: 'Se debe principalmente a la reabsorción ósea de la órbita y a la atrofia de la grasa periorbital, lo que forma surcos y sombras oscuras.'
      },
      {
        question: '¿Cuál es la diferencia entre ptosis y dermatocalasis?',
        answer: 'La dermatocalasis es exceso de piel flácida en el párpado, mientras que la ptosis es la caída física del párpado por debilidad muscular.'
      }
    ]
  },
  {
    slug: 'quitar-piel-parpados-error-blefaroplastia',
    locale: 'es',
    title: 'Por qué quitar piel no siempre rejuvenece la mirada',
    subtitle: 'El peligro de la resección excesiva y la importancia de la blefaroplastia de preservación.',
    metaDescription: 'Descubre por qué quitar demasiada piel en los párpados es un grave error de la blefaroplastia tradicional. La importancia del volumen en Bogotá.',
    category: 'Blefaroplastia',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'La blefaroplastia clásica a menudo cometía el error de retirar demasiada piel y grasa, lo que daba un aspecto de ojo seco, esclera expuesta o mirada asustada. La blefaroplastia moderna preserva y redistribuye los tejidos para mantener la forma natural del ojo.',
    relatedProcedure: '/procedimientos/blefaroplastia',
    cluster: 'blefaroplastia',
    componentName: 'QuitarPielParpadosPost',
    featuredImage: '/images/blog/blefaroplastia.jpg',
    faqs: [
      {
        question: '¿Qué pasa si se quita demasiada piel en una blefaroplastia?',
        answer: 'Puede causar lagoftalmos (incapacidad de cerrar el ojo), ectropión (eversión del párpado inferior) y resequedad ocular severa.'
      },
      {
        question: '¿Cómo se evitan los ojos redondos postoperatorios?',
        answer: 'Mediante cantopexia para dar soporte al párpado inferior y reposicionando la grasa en lugar de extirparla indiscriminadamente.'
      }
    ]
  },
  {
    slug: 'conservar-grasa-parpados-ojo-hundido',
    locale: 'es',
    title: 'La importancia de conservar grasa en la blefaroplastia',
    subtitle: 'Cómo evitar el ojo hundido y esqueletizado mediante la preservación y transposición de grasa orbital.',
    metaDescription: 'Descubre por qué la blefaroplastia moderna conserva la grasa de los párpados. Evita el ojo hundido o esqueletizado y trata la ojera profunda en Bogotá.',
    category: 'Blefaroplastia',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'La blefaroplastia moderna prioriza conservar la grasa orbitaria en lugar de extirparla. Esto evita el estigma de ojos hundidos o esqueletizados y permite transponer la propia grasa del párpado para rellenar de forma permanente la ojera y el surco lagrimal.',
    relatedProcedure: '/procedimientos/blefaroplastia',
    cluster: 'blefaroplastia',
    componentName: 'ConservarGrasaParpadosPost',
    featuredImage: '/images/blog/blefaroplastia.jpg',
    faqs: [
      {
        question: '¿Por qué no se debe quitar toda la grasa de los párpados?',
        answer: 'Porque al envejecer se pierde grasa facial de forma natural. Extirparla quirúrgicamente genera una cuenca ocular vacía, oscura y envejecida.'
      },
      {
        question: '¿Cómo se trata el surco lagrimal profundo en la cirugía?',
        answer: 'Liberando el ligamento de retención sub-orbicular y deslizando la grasa sobrante del párpado hacia ese espacio para rellenarlo permanentemente.'
      }
    ]
  },
  {
    slug: 'blefaroplastia-deep-plane-grasa-orbital',
    locale: 'es',
    title: 'Blefaroplastia Deep Plane: reposicionamiento de la grasa orbital',
    subtitle: 'Disección submuscular y transposición sub-orbicular para un rejuvenecimiento ocular avanzado.',
    metaDescription: 'Entiende la Blefaroplastia Deep Plane o de plano profundo. Cómo reposicionar la grasa por debajo del músculo orbicular para rellenar ojeras en Bogotá.',
    category: 'Blefaroplastia',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'La Blefaroplastia Deep Plane ingresa por el plano submuscular, debajo del músculo orbicular. Esto facilita liberar los ligamentos de retención del párpado inferior y transponer la grasa en el plano sub-orbicular, logrando una transición tersa hacia el pómulo.',
    relatedProcedure: '/procedimientos/blefaroplastia',
    cluster: 'blefaroplastia',
    componentName: 'BlefaroplastiaDeepPlanePost',
    featuredImage: '/images/blog/blefaroplastia.jpg',
    faqs: [
      {
        question: '¿Qué ventaja tiene el abordaje submuscular o Deep Plane?',
        answer: 'Conserva la tonicidad del músculo orbicular y da un acceso seguro y directo a los ligamentos y a la grasa sin traccionar la piel.'
      },
      {
        question: '¿Qué son los ligamentos de retención en el párpado?',
        answer: 'Son anclajes fibrosos rígidos que unen la piel y el músculo al reborde del hueso de la órbita, causando la depresión física de la ojera.'
      }
    ]
  },
  {
    slug: 'lipofilling-periocular-grasa-ojos',
    locale: 'es',
    title: 'Lipofilling periocular: restaurando el volumen de los párpados',
    subtitle: 'Rejuvenecimiento celular de la mirada mediante microinjertos grasos y nanofat.',
    metaDescription: 'Descubre cómo rejuvenecer la mirada y eliminar ojeras oscuras con el lipofilling periocular. Analizamos microfat y nanofat en Bogotá.',
    category: 'Blefaroplastia',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'El lipofilling periocular consiste en inyectar microinjertos de grasa purificada del propio paciente en el área suborbital para restaurar el volumen perdido. Se complementa con nanofat (grasa emulsionada rica en células madre) para regenerar y mejorar la calidad cutánea.',
    relatedProcedure: '/procedimientos/lipofilling-celulas-madre',
    cluster: 'celulas',
    componentName: 'LipofillingPeriocularPost',
    featuredImage: '/images/blog/inyectables.jpg',
    faqs: [
      {
        question: '¿Cuál es la diferencia entre microfat y nanofat?',
        answer: 'El microfat rellena surcos profundos periorbitales y da soporte estructural. El nanofat es superficial, rico en células madre, y mejora la calidad y tono de la piel sin dar volumen.'
      },
      {
        question: '¿La grasa inyectada en los párpados se absorbe?',
        answer: 'Una parte (aproximadamente 30-40%) se reabsorbe las primeras semanas. La grasa que sobrevive y se vasculariza permanece de forma definitiva.'
      }
    ]
  },
  {
    slug: 'resultados-naturales-blefaroplastia-evitar-mirada-operada',
    locale: 'es',
    title: 'Resultados naturales en blefaroplastia: cómo evitar ojos redondos',
    subtitle: 'Cómo prevenir la mirada asustada y el ectropión mediante soporte cantal y vectores oblicuos.',
    metaDescription: 'Aprende a evitar la mirada operada u ojo redondo tras una blefaroplastia inferior. La importancia de la cantopexia y vectores de soporte en Bogotá.',
    category: 'Blefaroplastia',
    date: '2026-07-06',
    readingTime: '6 min',
    quickAnswer: 'El ojo redondo o de asombro tras la blefaroplastia se evita combinando una resección conservadora de piel con la suspensión del tendón cantal externo mediante cantopexia. Esto da soporte al párpado inferior, previniendo el ectropión y manteniendo la forma almendrada.',
    relatedProcedure: '/procedimientos/blefaroplastia',
    cluster: 'blefaroplastia',
    componentName: 'ResultadosNaturalesBlefaroPost',
    featuredImage: '/images/blog/blefaroplastia.jpg',
    faqs: [
      {
        question: '¿Qué es el ectropión y cómo ocurre?',
        answer: 'Es la eversión o caída hacia afuera del párpado inferior, exponiendo la mucosa conjuntival. Ocurre por extirpar demasiada piel o por falta de soporte lateral del párpado.'
      },
      {
        question: '¿Qué diferencia hay entre cantopexia y cantoplastia?',
        answer: 'La cantopexia refuerza y eleva el tendón cantal sin cortarlo. La cantoplastia implica seccionar y acortar el tendón, indicada para laxitudes severas.'
      }
    ]
  },
  {
    slug: 'rinoplastia-8-meses-postoperatorio-evolucion',
    locale: 'es',
    title: 'Rinoplastia a los 8 meses postoperatorio: desinflamación, cambios en la punta y resultado final',
    subtitle: 'Guía médica sobre qué esperar en el octavo mes de recuperación y por qué la paciencia define el éxito de la cirugía de nariz.',
    metaDescription: '¿Cómo evoluciona una rinoplastia a los 8 meses postoperatorio? Conoce el estado de la punta nasal, edema residual y cuidados con el Dr. Andrés Pérez Nieto en Bogotá.',
    category: 'Rinoplastia',
    date: '2026-09-02',
    readingTime: '6 min',
    quickAnswer: 'A los 8 meses de una rinoplastia se ha resuelto entre el 80% y 85% de la inflamación. El dorso ya luce definido, pero la punta nasal aún retiene edema y rigidez que tardan entre 12 y 18 meses en afinarse por completo, especialmente en pacientes de piel gruesa.',
    relatedProcedure: '/procedimientos/rinoplastia',
    cluster: 'rinoplastia',
    componentName: 'Rinoplastia8MesesPost',
    featuredImage: '/images/blog/rinoplastia-8-meses.jpg',
    faqs: [
        {
                "question": "¿Es normal que la punta de la nariz siga dura a los 8 meses?",
                "answer": "Sí, es completamente normal. La rigidez responde a los injertos cartilaginosos de soporte y a la fibrosis biológica que se reabsorbe lentamente hacia el año y medio."
        },
        {
                "question": "¿Se puede realizar un retoque nasal a los 8 meses?",
                "answer": "No es recomendable. Cualquier cirugía de revisión debe esperar al menos 12 a 14 meses para que los tejidos cicatriciales estén completamente desinflamados y estables."
        }
]
  },
  {
    slug: 'blefaroplastia-bogota-guia-completa-tecnicas',
    locale: 'es',
    title: 'Blefaroplastia en Bogotá: guía médica completa para elegir la técnica correcta para tus ojos',
    subtitle: 'Descubre las diferencias entre abordaje superior, inferior, transconjuntival y preservación de bolsas para una mirada fresca y natural.',
    metaDescription: 'Guía definitiva de blefaroplastia en Bogotá con el Dr. Andrés Pérez Nieto. Compara técnicas superior, inferior y transconjuntival para rejuvenecer tu mirada en Santa Ana Medical Center.',
    category: 'Blefaroplastia',
    date: '2026-09-04',
    readingTime: '7 min',
    quickAnswer: 'La blefaroplastia en Bogotá debe seleccionarse según el envejecimiento individual: el párpado superior retira exceso de piel que pesa sobre las pestañas, mientras el inferior reposiciona las bolsas de grasa hacia las ojeras para evitar ojos hundidos.',
    relatedProcedure: '/procedimientos/blefaroplastia',
    cluster: 'blefaroplastia',
    componentName: 'BlefaroplastiaBogotaGuiaPost',
    featuredImage: '/images/blog/blefaroplastia-bogota-guia.jpg',
    faqs: [
        {
                "question": "¿Cuánto tiempo dura la recuperación de una blefaroplastia en Bogotá?",
                "answer": "La recuperación dura entre 7 y 10 días para reincorporarse al trabajo y vida social, mientras los puntos finos se retiran al quinto día."
        },
        {
                "question": "¿Cómo se evita el efecto de ojo redondo tras operar los párpados?",
                "answer": "Se asocia una cantopexia que suspende el tendón lateral del párpado y se evita cortar piel en exceso, preservando la forma de almendra."
        }
]
  },
  {
    slug: 'retiro-implantes-mamarios-bogota-explantacion',
    locale: 'es',
    title: 'Retiro de implantes mamarios en Bogotá: por qué cada vez más mujeres eligen la explantación',
    subtitle: 'Causas médicas, rotura silenciosa, contractura y deseo de libertad corporal: la cirugía de explantación explicada paso a paso.',
    metaDescription: '¿Considerando el retiro de implantes mamarios en Bogotá? Conoce las razones médicas, técnicas de capsulectomía y reconstrucción estética con el Dr. Andrés Pérez Nieto.',
    category: 'Explantación Mamaria',
    date: '2026-09-07',
    readingTime: '7 min',
    quickAnswer: 'El retiro de implantes mamarios en Bogotá se realiza por contractura capsular, rotura de prótesis, síntomas inflamatorios o decisión de volver a un busto natural. El procedimiento debe incluir capsulectomía completa y mastopexia para remodelar la mama.',
    relatedProcedure: '/procedimientos/explantacion-mamaria',
    cluster: 'explantacion-mamaria',
    componentName: 'RetiroImplantesBogotaPost',
    featuredImage: '/images/blog/retiro-implantes-bogota.jpg',
    faqs: [
        {
                "question": "¿Qué pasa con la piel del seno tras retirar las prótesis?",
                "answer": "La piel se adapta mediante retracción natural y se remodela mediante mastopexia (pexia) con los propios tejidos glandulares de la paciente."
        },
        {
                "question": "¿Es obligatorio retirar la cápsula periprotésica?",
                "answer": "Sí, retirar la cápsula (capsulectomía total o en bloque) previene seromas, inflamación crónica y garantiza la salud del tejido mamario."
        }
]
  },
  {
    slug: 'lifting-facial-colombia-deep-plane-bogota',
    locale: 'es',
    title: 'Lifting facial en Colombia: por qué Bogotá es el epicentro internacional del Deep Plane',
    subtitle: 'Pacientes de Estados Unidos, Canadá y Latinoamérica eligen Bogotá para rejuvenecer su rostro con la técnica Hamaca y el plano profundo.',
    metaDescription: '¿Por qué Bogotá, Colombia es líder en lifting facial Deep Plane? Conoce la técnica Hamaca del Dr. Andrés Pérez Nieto y la excelencia médica en Santa Ana Medical Center.',
    category: 'Lifting Hamaca',
    date: '2026-09-09',
    readingTime: '8 min',
    quickAnswer: 'Colombia y Bogotá se han convertido en el destino predilecto para el lifting facial Deep Plane gracias a cirujanos plásticos con entrenamiento de élite en EE.UU., tecnología hospitalaria acreditada internacionalmente y costos entre 60% y 70% más competitivos que en Norteamérica.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'LiftingFacialColombiaPost',
    featuredImage: '/images/blog/lifting-facial-colombia.jpg',
    faqs: [
        {
                "question": "¿Por qué los pacientes viajan a Bogotá para un lifting facial?",
                "answer": "Viajan por la experiencia médica de más de 30 años, la técnica Deep Plane Hamaca que no estira la piel, y clínicas de alta gama como Santa Ana Medical Center."
        },
        {
                "question": "¿Cuántos días debe permanecer un paciente extranjero en Bogotá?",
                "answer": "Se sugiere una estancia de 12 a 14 días para realizar valoración prequirúrgica, intervención, retiro de suturas y autorización de vuelo."
        }
]
  },
  {
    slug: 'pexia-de-senos-levantamiento-sin-protesis',
    locale: 'es',
    title: 'Pexia de senos: cómo recuperar la firmeza, altura y proyección del busto sin implantes',
    subtitle: 'La mastopexia autóloga transforma el tejido mamario caído en un busto lleno, firme y juvenil usando tu propia anatomía.',
    metaDescription: '¿Busto caído tras la lactancia o pérdida de peso? Descubre cómo la pexia de senos sin prótesis remodela y eleva tus mamas con el Dr. Andrés Pérez Nieto en Bogotá.',
    category: 'Explantación Mamaria',
    date: '2026-09-12',
    readingTime: '6 min',
    quickAnswer: 'La pexia de senos o mastopexia sin prótesis es la cirugía que eleva la mama caída (ptosis mamaria) y retira la piel sobrante, redistribuyendo el propio tejido glandular como si fuera un implante natural para restaurar el escote.',
    relatedProcedure: '/procedimientos/pexia',
    cluster: 'explantacion-mamaria',
    componentName: 'PexiaDeSenosPost',
    featuredImage: '/images/blog/pexia-de-senos.jpg',
    faqs: [
        {
                "question": "¿Se puede lograr un buen escote con pexia sin necesidad de prótesis?",
                "answer": "Sí. Mediante técnicas de colgajo auto-protésico se dobla el polo inferior de la glándula para rellenar el polo superior del escote."
        },
        {
                "question": "¿Cómo son las cicatrices de una mastopexia?",
                "answer": "Según el grado de caída, puede ser alrededor de la areola (periareolar), vertical o en T invertida, diseñadas para quedar ocultas bajo el brasier o bikini."
        }
]
  },
  {
    slug: 'cirugias-de-rejuvenecimiento-facial-guia-edad',
    locale: 'es',
    title: 'Cirugías de rejuvenecimiento facial: ¿cuál es el procedimiento indicado según tu edad?',
    subtitle: 'A los 40, 50 y 60 años: cómo seleccionar entre blefaroplastia, lifting cervical, lipofilling o Deep Plane sin caer en excesos.',
    metaDescription: '¿Cuál es la cirugía facial ideal para ti? Descubre los procedimientos recomendados a los 40, 50 y 60+ años con el Dr. Andrés Pérez Nieto en Bogotá.',
    category: 'Lifting Hamaca',
    date: '2026-09-15',
    readingTime: '7 min',
    quickAnswer: 'El rejuvenecimiento facial no depende de la edad cronológica sino del grado de envejecimiento anatómico: a los 40 destacan párpados y microinjertos grasos; a los 50 el lifting cervical y mandibular; y a partir de los 60 el Deep Plane completo con reposición del SMAS.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'CirugiasRejuvenecimientoFacialPost',
    featuredImage: '/images/blog/cirugias-rejuvenecimiento-facial.jpg',
    faqs: [
        {
                "question": "¿A qué edad es conveniente hacerse el primer lifting facial?",
                "answer": "La edad más frecuente oscila entre los 45 y 55 años, cuando los ligamentos comienzan a ceder pero la piel aún conserva excelente elasticidad biológica."
        },
        {
                "question": "¿Se pueden realizar varios procedimientos faciales en la misma cirugía?",
                "answer": "Sí, combinar lifting de tercio medio y cuello con blefaroplastia y lipofilling ofrece un resultado global armónico con un único tiempo de recuperación."
        }
]
  },
  {
    slug: 'que-es-el-smas-cirugia-facial-natural',
    locale: 'es',
    title: 'Qué es el SMAS y por qué es el pilar secreto de un lifting facial duradero y natural',
    subtitle: 'La capa anatómica que sostiene tus facciones: cómo se tensa, por qué no debe estirarse la piel y el método Hamaca.',
    metaDescription: '¿Qué es el SMAS en cirugía plástica facial? Conoce el Sistema Músculo-Aponeurótico Superficial y su rol en el rejuvenecimiento con el Dr. Andrés Pérez Nieto.',
    category: 'Lifting Hamaca',
    date: '2026-09-18',
    readingTime: '6 min',
    quickAnswer: 'El SMAS (Sistema Músculo-Aponeurótico Superficial) es una red continua de músculo y tejido fibroso que conecta los músculos de la cara con la piel. Es la estructura que realmente sostiene el rostro y la única que debe tensarse en un lifting para no estirar la piel.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'QueEsSmasPost',
    featuredImage: '/images/blog/que-es-el-smas.jpg',
    faqs: [
        {
                "question": "¿Por qué es un error estirar la piel en lugar del SMAS?",
                "answer": "La piel es elástica y si se jala se estira rápidamente, ensancha las cicatrices y crea el aspecto artificial de 'cara operada'."
        },
        {
                "question": "¿Cuánto tiempo dura un lifting que trabaja sobre el SMAS?",
                "answer": "Un lifting de SMAS o Deep Plane reposiciona la estructura profunda y ofrece una durabilidad real de 10 a 15 años."
        }
]
  },
  {
    slug: 'blefaroplastia-superior-bogota-parpados-pesados',
    locale: 'es',
    title: 'Blefaroplastia superior en Bogotá: adiós a los párpados pesados y la mirada cansada',
    subtitle: 'Cómo despejar tus ojos, ampliar el campo visual y rejuvenecer la mirada con una intervención ambulatoria de 45 minutos.',
    metaDescription: '¿Párpados superiores caídos y pesados? Conoce la blefaroplastia superior en Bogotá con el Dr. Andrés Pérez Nieto. Procedimiento ambulatorio y resultados naturales.',
    category: 'Blefaroplastia',
    date: '2026-09-20',
    readingTime: '5 min',
    quickAnswer: 'La blefaroplastia superior elimina el exceso de piel y grasa del párpado superior que causa pesadez ocular y cansa la vista. Es un procedimiento ambulatorio con anestesia local que se realiza en 45 minutos y recupera en 5 días.',
    relatedProcedure: '/procedimientos/blefaroplastia',
    cluster: 'blefaroplastia',
    componentName: 'BlefaroplastiaSuperiorBogotaPost',
    featuredImage: '/images/blog/blefaroplastia-superior-bogota.jpg',
    faqs: [
        {
                "question": "¿La cicatriz de la blefaroplastia superior es visible?",
                "answer": "No. La incisión queda perfectamente oculta dentro del pliegue natural del párpado y se vuelve prácticamente imperceptible al cabo de pocas semanas."
        },
        {
                "question": "¿La blefaroplastia superior mejora la visión?",
                "answer": "Sí, en casos donde la piel caída cubre el margen ciliar (pseudoptosis mecánica), retirarla despeja de inmediato el campo visual periférico superior."
        }
]
  },
  {
    slug: 'otoplastia-bogota-cirugia-orejas-aladas',
    locale: 'es',
    title: 'Otoplastia en Bogotá: corrección definitiva de orejas aladas o prominentes',
    subtitle: 'Armonía facial, técnica sin cicatrices visibles y recuperación rápida en niños, jóvenes y adultos con el Dr. Andrés Pérez Nieto.',
    metaDescription: '¿Orejas prominentes o aladas? Conoce la otoplastia en Bogotá con el Dr. Andrés Pérez Nieto. Cirugía correctiva con cicatriz oculta en Santa Ana Medical Center.',
    category: 'Lifting Hamaca',
    date: '2026-09-23',
    readingTime: '6 min',
    quickAnswer: 'La otoplastia es la cirugía que reposiciona las orejas prominentes o \'en asa\', plegando el cartílago del antihélix y reduciendo la concha auricular para pegarlas armónicamente a la cabeza con cicatrices 100% ocultas detrás de la oreja.',
    relatedProcedure: '/procedimientos/otoplastia',
    cluster: 'procedimientos-faciales',
    componentName: 'OtoplastiaBogotaPost',
    featuredImage: '/images/blog/otoplastia-bogota.jpg',
    faqs: [
        {
                "question": "¿A partir de qué edad se puede realizar una otoplastia?",
                "answer": "Se puede realizar a partir de los 6 o 7 años de edad, cuando el cartílago auricular ha completado más del 90% de su crecimiento definitivo."
        },
        {
                "question": "¿Las orejas pueden volver a abrirse tras la operación?",
                "answer": "No. Al debilitar el cartílago y fijarlo con puntos permanentes no reabsorbibles, la nueva posición queda asegurada de por vida."
        }
]
  },
  {
    slug: 'pexia-mamaria-bogota-tecnicas-mastopexia',
    locale: 'es',
    title: 'Pexia mamaria en Bogotá: técnicas de mastopexia con y sin prótesis explicadas por expertos',
    subtitle: 'Conoce los patrones de incisión, la redistribución glandular y la selección del método perfecto para tu anatomía mamaria.',
    metaDescription: '¿Pensando en una pexia mamaria en Bogotá? Compara las técnicas de mastopexia con o sin implantes y conoce los resultados con el Dr. Andrés Pérez Nieto.',
    category: 'Explantación Mamaria',
    date: '2026-09-25',
    readingTime: '7 min',
    quickAnswer: 'La pexia mamaria en Bogotá se planifica en función del grado de flacidez y volumen existente: en mamas con suficiente glándula se realiza mastopexia autóloga sin implantes, mientras que en mamas atróficas o vacías se asocian prótesis de perfil moderado.',
    relatedProcedure: '/procedimientos/pexia',
    cluster: 'explantacion-mamaria',
    componentName: 'PexiaMamariaBogotaPost',
    featuredImage: '/images/blog/pexia-mamaria-bogota.jpg',
    faqs: [
        {
                "question": "¿Cuándo se necesita poner prótesis en una pexia mamaria?",
                "answer": "Se aconseja implante solo cuando el tejido glandular propio de la paciente es muy escaso y se desea mayor proyección y volumen en el polo superior."
        },
        {
                "question": "¿Se puede amamantar después de una mastopexia?",
                "answer": "En la gran mayoría de casos sí, siempre que se conserve la continuidad del pedículo vascular y los conductos galactóforos hacia el pezón."
        }
]
  },
  {
    slug: 'cirugia-de-nariz-bogota-rinoplastia-moderna',
    locale: 'es',
    title: 'Cirugía de nariz en Bogotá: mitos, verdades y avances de la rinoplastia moderna',
    subtitle: 'Preservación dorsal, ultrasonido y funcionalidad respiratoria: cómo lograr una nariz bella que respire a la perfección.',
    metaDescription: '¿Buscando cirugía de nariz en Bogotá? Conoce las técnicas de rinoplastia estructural y de preservación con el Dr. Andrés Pérez Nieto en Santa Ana Medical Center.',
    category: 'Rinoplastia',
    date: '2026-09-28',
    readingTime: '7 min',
    quickAnswer: 'La cirugía de nariz moderna en Bogotá combina la armonía estética del perfil con la conservación y mejora de la respiración (septoplastia funcional), empleando técnicas de preservación que evitan romper el dorso y previenen narices colapsadas o artificiales.',
    relatedProcedure: '/procedimientos/rinoplastia',
    cluster: 'rinoplastia',
    componentName: 'CirugiaNarizBogotaPost',
    featuredImage: '/images/blog/cirugia-nariz-bogota.jpg',
    faqs: [
        {
                "question": "¿Se colocan tapones nasales molestos tras la cirugía?",
                "answer": "No. En la técnica moderna ya no usamos tapones asfixiantes, sino férulas internas de silicona perforada que permiten respirar desde el primer día."
        },
        {
                "question": "¿Se puede corregir la desviación del tabique en la misma cirugía?",
                "answer": "Sí, realizamos rinoseptoplastia integral donde se alinea el tabique desviado y se reducen los cornetes hipertróficos al tiempo que se esculpe la estética."
        }
]
  },
  {
    slug: 'deep-plane-facelift-colombia-dr-andres-perez',
    locale: 'es',
    title: 'Deep Plane Facelift en Colombia: la técnica definitiva explicada por el Dr. Andrés Pérez Nieto',
    subtitle: 'La maestría del plano profundo sub-SMAS, liberación ligamentosa y reposición mandibular en el Santa Ana Medical Center.',
    metaDescription: 'Conoce el Deep Plane Facelift en Colombia con el Dr. Andrés Pérez Nieto. Anatomía sub-SMAS, técnica Hamaca y rejuvenecimiento facial definitivo en Bogotá.',
    category: 'Lifting Hamaca',
    date: '2026-09-30',
    readingTime: '8 min',
    quickAnswer: 'El Deep Plane Facelift es la técnica quirúrgica más avanzada en rejuvenecimiento facial: ingresa por debajo del SMAS para soltar los ligamentos cigomáticos y maseterinos, recolocando los pómulos y la mandíbula sin jalar la piel y con duración de hasta 15 años.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'DeepPlaneColombiaPost',
    featuredImage: '/images/blog/deep-plane-colombia.jpg',
    faqs: [
        {
                "question": "¿Cuál es la diferencia entre un lifting tradicional y un Deep Plane?",
                "answer": "El lifting tradicional separa la piel del músculo y jala la dermis; el Deep Plane trabaja bajo el músculo y eleva los tejidos profundos en bloque sin tensar la piel."
        },
        {
                "question": "¿El Deep Plane deja cicatrices visibles?",
                "answer": "No. Al no existir tracción sobre la piel, las incisiones cierran sin tensión dentro del contorno de la oreja y se vuelven prácticamente invisibles."
        }
]
  },
  {
    slug: 'explantacion-de-senos-bogota-sindrome-asia',
    locale: 'es',
    title: 'Explantación de senos en Bogotá: diagnóstico y manejo integral del Síndrome de ASIA',
    subtitle: 'Síntomas autoinmunes, pruebas diagnósticas, capsulectomía en bloque y recuperación de la vitalidad.',
    metaDescription: '¿Sufres de síntomas de Síndrome de ASIA o fatiga crónica por prótesis? Conoce el protocolo de explantación en bloque en Bogotá con el Dr. Andrés Pérez Nieto.',
    category: 'Explantación Mamaria',
    date: '2026-10-02',
    readingTime: '8 min',
    quickAnswer: 'El Síndrome de ASIA (Síndrome Autoinmune Inducido por Adyuvantes) es una reacción inflamatoria que pueden desarrollar algunas pacientes ante la silicona de los implantes. La explantación con capsulectomía total o en bloque alivia de forma significativa los síntomas en la gran mayoría de casos.',
    relatedProcedure: '/procedimientos/explantacion-mamaria',
    cluster: 'explantacion-mamaria',
    componentName: 'ExplantacionSenosAsiaPost',
    featuredImage: '/images/blog/explantacion-senos-asia.jpg',
    faqs: [
        {
                "question": "¿Cuáles son los síntomas más habituales del Síndrome de ASIA?",
                "answer": "Fatiga crónica inexplicable, dolor articular o muscular, caída severa del cabello, niebla mental, problemas de tiroides y alergias cutáneas."
        },
        {
                "question": "¿Qué es la capsulectomía en bloque?",
                "answer": "Es la técnica que extrae el implante y la cápsula cicatrizal juntos en una sola pieza cerrada, impidiendo que fluidos o silicona toquen los tejidos sanos."
        }
]
  },
  {
    slug: 'blefaroplastia-transconjuntival-sin-cicatriz-bolsas',
    locale: 'es',
    title: 'Blefaroplastia transconjuntival: cómo eliminar bolsas en los ojos sin cicatriz visible en la piel',
    subtitle: 'El abordaje interno por la conjuntiva que preserva el músculo orbicular y elimina el riesgo de ectropión.',
    metaDescription: '¿Bolsas en los ojos sin exceso de piel? Conoce la blefaroplastia transconjuntival en Bogotá con el Dr. Andrés Pérez Nieto. Sin cortes externos ni cicatrices.',
    category: 'Blefaroplastia',
    date: '2026-10-05',
    readingTime: '6 min',
    quickAnswer: 'La blefaroplastia transconjuntival accede a las bolsas grasas del párpado inferior por la cara interna de la mucosa ocular (conjuntiva). No requiere cortes externos en la piel, no deja ninguna cicatriz visible y elimina el riesgo de que el párpado se deforme.',
    relatedProcedure: '/procedimientos/blefaroplastia',
    cluster: 'blefaroplastia',
    componentName: 'BlefaroplastiaTransconjuntivalPost',
    featuredImage: '/images/blog/blefaroplastia-transconjuntival.jpg',
    faqs: [
        {
                "question": "¿Quién es el candidato ideal para una blefaroplastia transconjuntival?",
                "answer": "Personas jóvenes o maduras con bolsas grasas prominentes bajo los ojos pero con piel firme y elástica sin exceso cutáneo severo."
        },
        {
                "question": "¿Se pueden recolocar las bolsas de grasa por vía transconjuntival?",
                "answer": "Sí, la grasa se libera y se transpone hacia el surco lagrimal para rellenar la ojera hundida por debajo del reborde óseo orbitario."
        }
]
  },
  {
    slug: 'postoperatorio-rinoplastia-mes-a-mes-guia-completa',
    locale: 'es',
    title: 'Postoperatorio de rinoplastia mes a mes: qué esperar desde la primera semana hasta el año',
    subtitle: 'La cronología biológica definitiva: desinflamación, retracción de piel, sensibilidad y consejos para cada fase.',
    metaDescription: '¿Operado de la nariz o planeando tu cirugía? Conoce la evolución mes a mes de una rinoplastia con el Dr. Andrés Pérez Nieto en Bogotá. Tiempos reales y cuidados.',
    category: 'Rinoplastia',
    date: '2026-10-07',
    readingTime: '8 min',
    quickAnswer: 'La recuperación de la rinoplastia es un viaje biológico de un año: a la semana se retira la férula con 60% de hinchazón; al primer mes se aprecia el perfil; a los 6 meses el dorso luce firme; y entre los 12 y 18 meses la punta alcanza su máxima definición.',
    relatedProcedure: '/procedimientos/rinoplastia',
    cluster: 'rinoplastia',
    componentName: 'PostoperatorioRinoplastiaMesAMesPost',
    featuredImage: '/images/blog/postoperatorio-rinoplastia-mes-a-mes.jpg',
    faqs: [
        {
                "question": "¿Cuándo se puede hacer ejercicio intenso tras una rinoplastia?",
                "answer": "Caminatas suaves al décimo día; ejercicio cardiovascular moderado a las 4 semanas; y deportes de contacto o levantamiento pesado a los 2 meses."
        },
        {
                "question": "¿Por qué la nariz amanece más inflamada por las mañanas?",
                "answer": "Por la posición horizontal al dormir, que favorece la acumulación de líquido linfático en los tejidos blandos de la cara y la punta nasal."
        }
]
  },
  {
    slug: 'lifting-cuello-papada-platismoplastia-bogota',
    locale: 'es',
    title: 'Lifting de cuello y papada: platismoplastia y redefinición del ángulo mandibular',
    subtitle: 'Bandas platismales, grasa subplatismal y descolgamiento cervical: la solución quirúrgica definitiva para un cuello esbelto.',
    metaDescription: '¿Papada resistente o bandas en el cuello? Conoce el lifting de cuello y platismoplastia en Bogotá con el Dr. Andrés Pérez Nieto en Santa Ana Medical Center.',
    category: 'Lifting Hamaca',
    date: '2026-10-09',
    readingTime: '7 min',
    quickAnswer: 'El lifting de cuello con platismoplastia une los bordes del músculo platisma en la línea media (corsé muscular), retira la grasa profunda subplatismal y suspende los tejidos hacia los lados, redefiniendo el ángulo cervicomandibular sin aspecto estirado.',
    relatedProcedure: '/procedimientos/lifting-en-hamaca-de-mejilla-y-cuello',
    cluster: 'lifting-facial',
    componentName: 'LiftingCuelloPapadaPost',
    featuredImage: '/images/blog/lifting-cuello-papada.jpg',
    faqs: [
        {
                "question": "¿Por qué una liposucción simple de papada a menudo no es suficiente en adultos?",
                "answer": "Porque la liposucción solo retira grasa superficial; si hay bandas musculares abiertas o grasa profunda bajo el platisma, se requiere platismoplastia directa."
        },
        {
                "question": "¿Dónde quedan las cicatrices de un lifting de cuello?",
                "answer": "Una pequeña incisión casi invisible bajo el mentón (en el pliegue submentoniano) y extensiones ocultas detrás de la oreja y en la línea del cabello."
        }
]
  },
  {
    slug: 'cuanto-cuesta-retirar-implantes-senos-colombia',
    locale: 'es',
    title: 'Cuánto cuesta retirar implantes de senos en Colombia: factores, precios y desglose quirúrgico',
    subtitle: 'Guía transparente de costos para la explantación mamaria, capsulectomía, mastopexia y seguridad hospitalaria en Bogotá.',
    metaDescription: '¿Cuánto cuesta retirar implantes de senos en Colombia? Conoce el precio aproximado en Bogotá, qué incluye la cirugía y factores con el Dr. Andrés Pérez Nieto.',
    category: 'Explantación Mamaria',
    date: '2026-10-12',
    readingTime: '6 min',
    quickAnswer: 'El costo del retiro de implantes mamarios en Colombia oscila entre $14.000.000 y $24.000.000 COP (aprox. $3.500 a $6.000 USD), dependiendo de si requiere capsulectomía en bloque, mastopexia reconstructiva o lipofilling en el Santa Ana Medical Center.',
    relatedProcedure: '/procedimientos/explantacion-mamaria',
    cluster: 'explantacion-mamaria',
    componentName: 'CuantoCuestaRetirarImplantesPost',
    featuredImage: '/images/blog/cuanto-cuesta-retirar-implantes.jpg',
    faqs: [
        {
                "question": "¿Por qué el retiro de implantes cuesta más que un aumento de senos simple?",
                "answer": "Porque requiere disección meticulosa de la cápsula pegada a las costillas y remodelación compleja de la glándula para dejar un seno hermoso sin prótesis."
        },
        {
                "question": "¿Qué incluye el valor total de una explantación en Bogotá?",
                "answer": "Incluye derechos de sala de cirugía en clínica acreditada, anestesiología, honorarios quirúrgicos, patología de la cápsula y controles postoperatorios."
        }
]
  },
  {
    slug: 'lipofilling-facial-celulas-madre-rejuvenecimiento',
    locale: 'es',
    title: 'Lipofilling facial con células madre: cómo restaurar el volumen perdido de forma biológica',
    subtitle: 'Microfat, nanofat y células madre adultas: la alternativa natural y definitiva a los rellenos sintéticos repetitivos.',
    metaDescription: '¿Pérdida de volumen o piel desvitalizada? Conoce el lipofilling facial enriquecido con células madre en Bogotá con el Dr. Andrés Pérez Nieto.',
    category: 'Lipofilling Celular',
    date: '2026-10-14',
    readingTime: '7 min',
    quickAnswer: 'El lipofilling facial extrae una pequeña cantidad de grasa propia del paciente, la purifica para concentrar células madre mesenquimales (SVF) y la injerta en capas micrométricas para recuperar volumen en pómulos, ojeras y surcos con resultados biológicos permanentes.',
    relatedProcedure: '/procedimientos/lipofilling-celulas-madre',
    cluster: 'procedimientos-faciales',
    componentName: 'LipofillingCelulasMadrePost',
    featuredImage: '/images/blog/lipofilling-celulas-madre.jpg',
    faqs: [
        {
                "question": "¿El lipofilling facial es permanente o el cuerpo lo reabsorbe?",
                "answer": "La grasa que logra vascularizarse en las primeras semanas (entre un 70% y 80%) se integra permanentemente a los tejidos del rostro de por vida."
        },
        {
                "question": "¿Cuál es la diferencia entre el ácido hialurónico y la grasa autóloga?",
                "answer": "El hialurónico es sintético y se degrada cada año; la grasa es tu propio tejido vivo con células madre que además mejora la calidad y luz de la piel."
        }
]
  },
  {
    slug: 'lip-lift-bogota-rejuvenecimiento-labio-superior',
    locale: 'es',
    title: 'Lip Lift en Bogotá: rejuvenecer la sonrisa y acortar la distancia entre nariz y labio',
    subtitle: 'La cirugía de acortamiento subnasal (Bullhorn) que proyecta el bermellón y muestra los dientes juveniles.',
    metaDescription: '¿Espacio largo entre tu nariz y labio superior? Conoce el Lip Lift en Bogotá con el Dr. Andrés Pérez Nieto. Cicatriz invisible y sonrisa rejuvenecida.',
    category: 'Lifting Hamaca',
    date: '2026-10-16',
    readingTime: '5 min',
    quickAnswer: 'El Lip Lift o levantamiento de labio superior es una cirugía ambulatoria de 45 minutos que retira una pequeña franja de piel bajo la base de la nariz para acortar el labio blanco alargado, proyectar el bermellón rojo y mostrar los incisivos superiores al sonreír.',
    relatedProcedure: '/procedimientos/lip-lift',
    cluster: 'procedimientos-faciales',
    componentName: 'LipLiftBogotaPost',
    featuredImage: '/images/blog/lip-lift-bogota.jpg',
    faqs: [
        {
                "question": "¿Dónde queda la cicatriz del Lip Lift?",
                "answer": "La incisión tiene forma de cuerno de toro (Bullhorn) y queda perfectamente camuflada en el pliegue natural bajo las fosas nasales y la columela."
        },
        {
                "question": "¿El Lip Lift reemplaza los rellenos de ácido hialurónico?",
                "answer": "Sí, para pacientes con labio largo, el Lip Lift es la solución definitiva; rellenar un labio largo con ácido solo lo proyecta hacia adelante como 'pico de pato'."
        }
]
  },
  {
    slug: 'cirugia-mamaria-secundaria-bogota-contractura-capsular',
    locale: 'es',
    title: 'Cirugía mamaria secundaria en Bogotá: corrección de asimetrías y contractura capsular',
    subtitle: 'Cuando una mamoplastia previa falla: recambio de prótesis, bolsillos dual-plane, matrices dérmicas y rescate estético.',
    metaDescription: '¿Dolor, asimetría o implantes duros tras una mamoplastia? Conoce la cirugía mamaria secundaria en Bogotá con el Dr. Andrés Pérez Nieto.',
    category: 'Explantación Mamaria',
    date: '2026-10-19',
    readingTime: '8 min',
    quickAnswer: 'La cirugía mamaria secundaria corrige complicaciones de operaciones anteriores: contractura capsular dolorosa (Baker III/IV), rippling, malposición o asimetrías severas mediante capsulectomía, cambio de bolsillo a plano retromuscular y recambio o retiro seguro.',
    relatedProcedure: '/procedimientos/pexia',
    cluster: 'explantacion-mamaria',
    componentName: 'CirugiaMamariaSecundariaPost',
    featuredImage: '/images/blog/cirugia-mamaria-secundaria.jpg',
    faqs: [
        {
                "question": "¿Qué causa la contractura capsular y cómo se soluciona definitivamente?",
                "answer": "La causan biopelículas bacterianas o sangrado previo que engruesan la cicatriz alrededor del implante. Se cura retirando la cápsula y cambiando el plano anatómico."
        },
        {
                "question": "¿Es más compleja una cirugía mamaria secundaria que la primaria?",
                "answer": "Sí, requiere mayor pericia quirúrgica para disecar sobre tejidos cicatriciales previos y respetar la vascularización mamaria."
        }
]
  },
  {
    slug: 'bichectomia-vs-lifting-mejillas-afinar-rostro',
    locale: 'es',
    title: 'Bichectomía vs. Lifting de mejillas: qué procedimiento afina realmente tu rostro',
    subtitle: 'Por qué retirar las bolsas de Bichat en exceso envejece prematuramente y cómo el reposicionamiento malar rejuvenece sin vaciar facciones.',
    metaDescription: '¿Bichectomía o lifting de mejillas? Descubre cuál procedimiento afina tu rostro sin avejentarlo con el Dr. Andrés Pérez Nieto en Bogotá.',
    category: 'Lifting Hamaca',
    date: '2026-10-21',
    readingTime: '6 min',
    quickAnswer: 'La bichectomía extirpa la grasa profunda de la mejilla y está indicada solo en rostros muy redondos y jóvenes; en personas mayores de 35 años o con flacidez, el lifting de mejillas eleva los tejidos caídos sin vaciar el rostro, evitando el envejecimiento prematuro.',
    relatedProcedure: '/procedimientos/bichectomia',
    cluster: 'procedimientos-faciales',
    componentName: 'BichectomiaVsLiftingMejillasPost',
    featuredImage: '/images/blog/bichectomia-vs-lifting.jpg',
    faqs: [
        {
                "question": "¿Por qué la bichectomía puede hacer que una persona luzca más vieja con los años?",
                "answer": "Porque con la edad el rostro pierde grasa naturalmente; si se retiró la bolsa de Bichat en la juventud, la mejilla se esqueletiza y acelera la flacidez."
        },
        {
                "question": "¿El lifting de mejillas afina el contorno facial?",
                "answer": "Sí, al elevar la grasa caída hacia el pómulo, se estiliza la parte baja del rostro y se marca el ángulo mandibular sin quitar volumen necesario."
        }
]
  },
  {
    slug: 'botox-vs-blefaroplastia-arrugas-parpados-diferencias',
    locale: 'es',
    title: 'Botox vs. Blefaroplastia: cuándo usar inyectables y cuándo se requiere cirugía de párpados',
    subtitle: 'Arrugas dinámicas vs exceso de piel y bolsas grasas: la guía médica para no gastar de más en tratamientos equivocados.',
    metaDescription: '¿Botox o blefaroplastia para tus ojos? Descubre qué procedimiento necesitas realmente con el Dr. Andrés Pérez Nieto en Bogotá. Diagnóstico médico claro.',
    category: 'Blefaroplastia',
    date: '2026-10-23',
    readingTime: '6 min',
    quickAnswer: 'El Botox relaja los músculos para atenuar arrugas de expresión (patas de gallo y entrecejo), pero no puede eliminar piel sobrante ni bolsas de grasa en los párpados; cuando hay piel caída o bolsas grasas, la blefaroplastia es el único tratamiento efectivo.',
    relatedProcedure: '/procedimientos/blefaroplastia',
    cluster: 'blefaroplastia',
    componentName: 'BotoxVsBlefaroplastiaPost',
    featuredImage: '/images/blog/botox-vs-blefaroplastia.jpg',
    faqs: [
        {
                "question": "¿El Botox puede levantar los párpados caídos?",
                "answer": "No. El Botox puede elevar levemente la cola de la ceja uno o dos milímetros, pero no retira la piel redundante que pesa sobre el párpado."
        },
        {
                "question": "¿Se pueden combinar el Botox y la blefaroplastia?",
                "answer": "Sí, es una combinación excelente: la blefaroplastia retira las bolsas y piel sobrante, y el Botox suaviza las patas de gallo a los lados de los ojos."
        }
]
  },
  {
    slug: 'rejuvenecimiento-facial-hombres-bogota-dr-andres',
    locale: 'es',
    title: 'Rejuvenecimiento facial en hombres en Bogotá: naturalidad sin feminizar los rasgos',
    subtitle: 'Lifting facial masculino, manejo de la patilla con vello, prevención de hematomas y respeto por la fuerza mandibular.',
    metaDescription: '¿Lifting facial para hombres en Bogotá? Conoce las técnicas especializadas que respetan los rasgos masculinos con el Dr. Andrés Pérez Nieto en Santa Ana Medical Center.',
    category: 'Lifting Hamaca',
    date: '2026-10-25',
    readingTime: '7 min',
    quickAnswer: 'El rejuvenecimiento facial masculino requiere técnicas diferenciadas: cicatrices diseñadas para preservar la patilla con folículos pilosos, vectores de tracción oblicuos que respetan la mandíbula cuadrada y control riguroso de la presión para prevenir hematomas.',
    relatedProcedure: '/procedimientos/lifting-facial-hamaca',
    cluster: 'lifting-facial',
    componentName: 'RejuvenecimientoFacialHombresPost',
    featuredImage: '/images/blog/rejuvenecimiento-facial-hombres.jpg',
    faqs: [
        {
                "question": "¿El lifting facial en hombres cambia las facciones masculinas?",
                "answer": "No, si se planifica con vectores masculinos: se refuerza la línea de la mandíbula y se evitan pómulos exagerados que feminicen el rostro."
        },
        {
                "question": "¿Qué pasa con la barba y la patilla después de la cirugía?",
                "answer": "La incisión se realiza respetando la patilla para que el folículo piloso no se desplace dentro del canal del oído al afeitarse."
        }
]
  },
  {
    slug: 'turismo-medico-cirugia-plastica-bogota-seguridad',
    locale: 'es',
    title: 'Turismo médico en cirugía plástica en Bogotá: guía de seguridad para pacientes internacionales',
    subtitle: 'Cómo elegir cirujano certificado (SCCP / ISAPS), verificar clínicas acreditadas, tiempos de estadía y retorno seguro.',
    metaDescription: '¿Planeas viajar a Colombia para tu cirugía plástica? Conoce la guía oficial de turismo médico seguro en Bogotá con el Dr. Andrés Pérez Nieto.',
    category: 'Lifting Hamaca',
    date: '2026-10-26',
    readingTime: '8 min',
    quickAnswer: 'Bogotá es uno de los destinos líderes en turismo médico del continente gracias a cirujanos plásticos miembros de SCCP e ISAPS, clínicas de cuarto nivel como Santa Ana Medical Center y protocolos internacionales de acompañamiento, con costos 60% más competitivos que en EE.UU.',
    relatedProcedure: '/paciente-extranjero',
    cluster: 'paciente-internacional',
    componentName: 'TurismoMedicoBogotaPost',
    featuredImage: '/images/blog/turismo-medico-bogota.jpg',
    faqs: [
        {
                "question": "¿Cómo verificar que un cirujano plástico en Colombia está debidamente certificado?",
                "answer": "Verificando en el registro RETHUS del Ministerio de Salud y en el directorio oficial de la Sociedad Colombiana de Cirugía Plástica (SCCP)."
        },
        {
                "question": "¿Cuántos días se deben esperar antes de tomar el vuelo de regreso?",
                "answer": "Para procedimientos faciales o mamarios se recomienda permanecer en Bogotá entre 12 y 14 días para asegurar el retiro de puntos y la autorización fit-to-fly."
        }
]
  },
  {
    slug: "compartimentos-grasos-facial-deslizamiento",
    locale: 'pt-BR',
    title: "Compartimentos de gordura facial: por que o rosto cede com o passar dos anos",
    subtitle: "Uma explicação simples e científica sobre a anatomia dos compartimentos de gordura e dos sulcos faciais.",
    metaDescription: "Por que a gordura facial desce com a idade? Conheça os compartimentos superficiais e profundos do rosto e seu papel nas olheiras e nos sulcos em Bogotá.",
    category: "Lifting Hamaca",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "Os compartimentos de gordura facial são bolsas individuais de tecido adiposo que dão sustentação ao rosto. Com o envelhecimento, os ligamentos que os mantêm no lugar se alongam e enfraquecem, permitindo que a gordura desça e contribuindo para olheiras, sulco nasolabial e bolsas de gordura na linha da mandíbula (jowls).",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "CompartimentosGrasosFacialPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "O que causa a perda de volume de gordura?",
        answer: "A atrofia dos compartimentos profundos de gordura com o envelhecimento reduz a projeção tridimensional do rosto."
      },
      {
        question: "Como o volume de gordura pode ser restaurado?",
        answer: "Os compartimentos que cederam podem ser reposicionados com o lifting, e as áreas sem volume podem ser preenchidas com lipofilling enriquecido com células-tronco."
      }
    ]
  },
  {
    slug: "envejecimiento-mandibula-ovalo-facial",
    locale: 'pt-BR',
    title: "Envelhecimento da mandíbula e perda do contorno mandibular",
    subtitle: "Como a reabsorção óssea afeta o pescoço, a papada e a definição do perfil facial.",
    metaDescription: "Entenda o envelhecimento da mandíbula e a reabsorção óssea. Saiba por que o contorno mandibular perde definição e como tratá-lo com o Dr. Andrés Pérez, em Bogotá.",
    category: "Lifting Hamaca",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "O envelhecimento da mandíbula é marcado pela reabsorção progressiva do osso. Isso encurta o queixo e achata o ângulo posterior, reduzindo a base de sustentação dos tecidos do pescoço e das bochechas e favorecendo o surgimento de papada e flacidez na linha da mandíbula (jowls).",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "EnvejecimientoMandibulaPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "Por que ocorre a reabsorção óssea?",
        answer: "É um processo natural do envelhecimento do esqueleto facial, que pode ser acelerado por fatores genéticos, perda de dentes ou alterações hormonais."
      },
      {
        question: "Como recuperar a projeção da mandíbula?",
        answer: "Os músculos do pescoço são reposicionados pelo Método Hamaca® e o contorno rígido é restaurado com mentoplastia de aumento ou lipofilling com gordura enriquecida."
      }
    ]
  },
  {
    slug: "papel-del-smas-rejuvenecimiento-facial",
    locale: 'pt-BR',
    title: "O papel do SMAS no rejuvenescimento facial",
    subtitle: "A estrutura anatômica essencial para reposicionar os tecidos do rosto de forma natural e duradoura.",
    metaDescription: "O que é o SMAS e por que ele é essencial no rejuvenescimento facial em Bogotá? Conheça a anatomia fibromuscular do rosto e como evitar um aspecto artificial.",
    category: "Lifting Hamaca",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "O SMAS, ou sistema músculo-aponeurótico superficial, é a camada fibromuscular que sustenta o rosto. Trabalhar nessa estrutura, em vez de tracionar a pele, permite reposicionar os volumes faciais com vetores verticais naturais e obter resultados duradouros.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "PapelSmasRejuvenecimientoPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "Por que é melhor trabalhar sobre o SMAS?",
        answer: "O SMAS é resistente e pouco elástico, o que permite sustentar o peso do rosto por mais tempo sem esticar nem deformar a pele."
      },
      {
        question: "Qual é a relação do SMAS com o platisma?",
        answer: "O SMAS é a continuação superior do músculo platisma do pescoço. Tratá-los em conjunto proporciona um rejuvenescimento harmonioso da face e do pescoço."
      }
    ]
  },
  {
    slug: "ligamentos-faciales-grandes-olvidados-envejecimiento",
    locale: 'pt-BR',
    title: "Ligamentos faciais: os grandes esquecidos do envelhecimento",
    subtitle: "Por que o rejuvenescimento natural exige liberar e reposicionar os pontos de sustentação do rosto.",
    metaDescription: "Conheça os ligamentos zigomáticos e massetéricos de retenção e seu papel na flacidez facial, em Bogotá, com o Dr. Andrés Pérez.",
    category: "Lifting Hamaca",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "Os ligamentos de retenção facial são estruturas de colágeno que conectam o osso à pele. Com o passar dos anos, esses pontos de fixação se alongam, permitindo a descida da gordura e dos músculos. Liberá-los em um plano profundo é essencial para reposicionar o rosto sem tracionar a pele.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "LigamentosFacialesOlvidadosPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "O que acontece se os ligamentos não forem liberados?",
        answer: "Os tecidos caídos encontram resistência física e não podem ser elevados de forma natural, exigindo tração excessiva da pele."
      },
      {
        question: "Quais são os ligamentos mais importantes da face?",
        answer: "Os ligamentos zigomático, na região da maçã do rosto, e massetérico, na bochecha, sustentam o terço médio e o terço inferior da face."
      }
    ]
  },
  {
    slug: "que-es-un-deep-plane-facelift",
    locale: 'pt-BR',
    title: "O que é um Deep Plane Facelift? Guia completo do lifting de plano profundo",
    subtitle: "O Dr. Andrés Pérez Nieto, em Bogotá, explica a anatomia sub-SMAS, a liberação dos ligamentos e por que os resultados podem durar de 10 a 15 anos.",
    metaDescription: "Entenda o Deep Plane Facelift em Bogotá: anatomia sub-SMAS, candidatos, recuperação e resultados naturais que podem durar de 10 a 15 anos.",
    category: "Lifting Hamaca",
    date: "2026-08-22",
    readingTime: "10 min",
    quickAnswer: "O Deep Plane Facelift é uma técnica cirúrgica que atua abaixo do sistema músculo-aponeurótico superficial (SMAS). Ela libera os ligamentos de retenção e eleva verticalmente a estrutura facial em bloco, rejuvenescendo o contorno da mandíbula e o pescoço de forma natural e duradoura. Os resultados podem durar de 10 a 15 anos.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "QueEsRealmenteDeepPlanePostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "O que é um Deep Plane Facelift?",
        answer: "É uma técnica de rejuvenescimento facial que atua abaixo do músculo SMAS e libera os ligamentos de retenção para elevar toda a estrutura facial em bloco, sem tracionar a pele."
      },
      {
        question: "Qual é a diferença entre o Deep Plane e o lifting SMAS clássico?",
        answer: "O lifting SMAS clássico atua superficialmente sem liberar todos os ligamentos profundos, enquanto o Deep Plane trabalha abaixo do SMAS e permite elevar os tecidos sem tração da pele."
      },
      {
        question: "Por que a pele não é esticada no Deep Plane?",
        answer: "Ao reposicionar verticalmente a camada muscular profunda (SMAS), a pele acompanha o movimento sem tensão horizontal. Isso evita o aspecto repuxado ou de “máscara” associado a técnicas superficiais."
      },
      {
        question: "Quanto duram os resultados de um Deep Plane Facelift?",
        answer: "Como a técnica atua sobre estruturas musculares e ligamentares, os resultados tendem a permanecer visíveis por 10 a 15 anos, dependendo da genética e do estilo de vida."
      },
      {
        question: "Quem é candidato ideal para um Deep Plane Facelift?",
        answer: "São candidatos ideais pessoas com flacidez moderada a intensa nas bochechas, perda de definição da linha mandibular, papada ou flacidez cervical."
      },
      {
        question: "Quanto tempo dura a recuperação?",
        answer: "O inchaço inicial costuma diminuir em 10 a 14 dias, e a maioria dos pacientes retorna às atividades sociais nesse período. O resultado final evolui ao longo de três a seis meses."
      },
      {
        question: "Quais ligamentos são liberados na cirurgia?",
        answer: "São liberados principalmente os ligamentos zigomático e massetérico, responsáveis pelo suporte dos tecidos do terço médio e inferior da face."
      },
      {
        question: "Quanto custa um Deep Plane Facelift em Bogotá?",
        answer: "O custo em Bogotá varia de US$ 5.500 a US$ 8.500, incluindo honorários cirúrgicos, anestesia e consultas pós-operatórias. Isso representa uma economia de 60% a 70% em relação aos preços dos Estados Unidos ou da Europa, com o mesmo nível de qualidade e segurança."
      }
    ]
  },
  {
    slug: "sistema-soporte-facial-metodo-hamaca",
    locale: 'pt-BR',
    title: "O sistema de suporte facial: a ciência por trás do Método Hamaca®",
    subtitle: "Entenda como ossos, ligamentos, gordura e SMAS interagem no envelhecimento do rosto.",
    metaDescription: "Conheça a ciência do sistema de suporte facial e o Método Hamaca® do Dr. Andrés Pérez em Bogotá.",
    category: "Lifting Hamaca",
    date: "2026-07-06",
    readingTime: "7 min",
    quickAnswer: "O sistema de suporte facial é a rede biológica que sustenta os tecidos contra a gravidade e é formada por ossos, ligamentos, compartimentos gordurosos e SMAS. O Método Hamaca® utiliza vetores cruzados de tensão sobre o platisma e o SMAS profundo para restaurar esse sistema e rejuvenescer o pescoço e o contorno facial.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "SistemaSoporteFacialPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "O que é o Método Hamaca®?",
        answer: "É uma variação avançada do Deep Plane que cruza as fibras musculares do platisma e as ancora em pontos fixos e rígidos, funcionando como uma rede de sustentação."
      },
      {
        question: "Como a reabsorção óssea afeta o rosto?",
        answer: "Ela reduz a base óssea rígida que sustenta o rosto, fazendo com que os ligamentos se alonguem e a gordura e a pele deslizem para baixo."
      }
    ]
  },
  {
    slug: "lifting-hamaca-deep-plane-soporte-facial",
    locale: 'pt-BR',
    title: "Lifting facial Hamaca Deep Plane®: a arte da restauração estrutural",
    subtitle: "Descubra por que o rejuvenescimento duradouro depende de elevar a musculatura profunda, e não de esticar a pele.",
    metaDescription: "Conheça o lifting facial Hamaca Deep Plane® em Bogotá com o Dr. Andrés Pérez. Entenda o suporte profundo e como a técnica busca resultados naturais.",
    category: "Lifting Hamaca",
    date: "2026-07-06",
    readingTime: "7 min",
    quickAnswer: "O lifting facial Hamaca Deep Plane® reposiciona ligamentos e músculo SMAS na parte profunda da face, em vez de tracionar a pele superficialmente. Essa estrutura atua como uma rede interna de suporte e proporciona rejuvenescimento natural da mandíbula e do pescoço.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "LiftingHamacaDeepPlanePostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "O que é o plano profundo, ou Deep Plane?",
        answer: "É o plano anatômico localizado abaixo dos músculos da expressão facial. Atuar nele permite liberar os ligamentos de fixação e reposicionar o contorno facial sem tracionar a pele superficialmente."
      },
      {
        question: "Por que a técnica é associada à ideia de uma hamaca?",
        answer: "Porque a musculatura do pescoço (platisma) é suspensa e fixada a estruturas estáveis atrás da orelha, formando uma rede interna de sustentação cruzada semelhante a uma hamaca."
      }
    ]
  },
  {
    slug: "envejecimiento-facial-temprano-sintomas-lifting",
    locale: 'pt-BR',
    title: "Envelhecimento facial precoce: por que este pode ser o momento certo para agir",
    subtitle: "Aprenda a reconhecer os sinais iniciais da passagem do tempo e as vantagens de preservar o suporte profundo do rosto.",
    metaDescription: "Descubra as vantagens do rejuvenescimento preventivo com o lifting facial Hamaca Deep Plane® em Bogotá e identifique sinais antes do surgimento de rugas profundas.",
    category: "Lifting Hamaca",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "O envelhecimento da face começa nas estruturas profundas — osso, compartimentos gordurosos e ligamentos — muito antes de a pele apresentar rugas evidentes. A intervenção precoce com técnicas Deep Plane pode preservar a elasticidade dos tecidos e proporcionar recuperação rápida e resultados duradouros.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "EnvejecimientoTempranoPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "Quais são os primeiros sinais de envelhecimento profundo?",
        answer: "Eles costumam incluir a queda da cauda da sobrancelha, perda de volume nas maçãs do rosto, início da perda de definição da mandíbula e uma expressão de cansaço constante."
      },
      {
        question: "Agir precocemente significa operar antes da hora?",
        answer: "Não. Significa considerar procedimentos conservadores de reposicionamento profundo para preservar a arquitetura facial natural, em vez de corrigir alterações anatômicas mais acentuadas posteriormente."
      }
    ]
  },
  {
    slug: "explantacion-mamaria-bogota-colombia",
    locale: 'pt-BR',
    title: "Explantação mamária em Bogotá: saúde, segurança e volta ao natural",
    subtitle: "Quando remover implantes é uma decisão médica ou estética e como planejar uma explantação segura.",
    metaDescription: "Conheça a explantação mamária em Bogotá: motivos, segurança, técnicas, mastopexia e reconstrução com gordura própria.",
    category: "Filosofia Dr. Face",
    date: "2026-04-07",
    readingTime: "8 min",
    quickAnswer: "A explantação mamária é a remoção definitiva dos implantes e da cápsula cicatricial. Pode ser indicada por problemas de saúde, como contratura ou ruptura, ou por preferência estética. O plano pode incluir mastopexia ou lipofilling para restaurar volume e contorno.",
    relatedProcedure: "/procedimientos/explantacion-mamaria",
    cluster: "explantacion-mamaria",
    componentName: "ExplantacionMamariaPostPtBr",
    featuredImage: "/images/blog/explantacion-mamaria.jpg",
    faqs: [
      {
        question: "Quanto tempo vou ficar inchada após a explantação?",
        answer: "O inchaço agudo dura aproximadamente duas a três semanas. O inchaço residual pode levar de três a seis meses para desaparecer completamente e revelar o resultado definitivo."
      },
      {
        question: "Quando posso voltar ao trabalho?",
        answer: "Se o trabalho é administrativo ou remoto, geralmente é possível retomá-lo entre sete e dez dias após a cirurgia, evitando esforços físicos e levantamento de peso com os braços."
      },
      {
        question: "Posso viajar depois da cirurgia de explantação?",
        answer: "Sim, mas recomendamos esperar pelo menos 15 a 20 dias antes de fazer voos internacionais, para reduzir o risco de trombose e garantir que as feridas estejam bem cicatrizadas."
      },
      {
        question: "Os sintomas da síndrome ASIA desaparecem por completo?",
        answer: "Muitas pacientes apresentam melhora significativa da qualidade de vida e da energia. Porém, não é possível garantir que 100% dos sintomas sistêmicos desaparecerão, pois cada sistema imunológico reage de forma diferente."
      }
    ]
  },
  {
    slug: "lifting-facial-en-bogota-colombia-2026",
    locale: 'pt-BR',
    title: "Lifting facial em Bogotá em 2026: rejuvenescimento natural",
    subtitle: "Como uma técnica moderna pode redefinir o pescoço e o terço médio do rosto sem criar uma aparência artificial.",
    metaDescription: "Conheça o lifting facial moderno em Bogotá em 2026 e saiba como o Deep Plane pode proporcionar rejuvenescimento natural e duradouro.",
    category: "Lifting Hamaca",
    date: "2026-04-07",
    readingTime: "7 min",
    quickAnswer: "O lifting facial moderno atua nas estruturas profundas da face, reposicionando o músculo, os ligamentos e a gordura em vez de esticar apenas a pele. Dessa forma, o contorno da mandíbula e do pescoço é restaurado com um aspecto natural e duradouro.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "LiftingFacialPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "Com que idade é indicado fazer um lifting facial?",
        answer: "Não existe uma idade exata; a indicação depende do grau de flacidez e envelhecimento de cada paciente. Em 2026, tanto pacientes de 50 a 65 anos buscam correção profunda quanto pessoas de 30 a 45 anos consideram liftings preventivos para preservar a estrutura e evitar o uso excessivo de preenchedores."
      },
      {
        question: "O resultado do lifting fica realmente natural?",
        answer: "Técnicas como o Deep Plane reposicionam músculos e ligamentos, em vez de apenas tracionar a pele superficial, buscando uma aparência descansada e preservando as expressões e características do paciente."
      },
      {
        question: "Quanto tempo dura a recuperação?",
        answer: "A fase inicial da recuperação leva de 10 a 14 dias, período após o qual é possível retomar atividades sociais e profissionais leves. O inchaço diminui por completo e o resultado final se torna visível entre seis e 12 meses."
      },
      {
        question: "O lifting pode ser combinado com outros tratamentos, como a blefaroplastia?",
        answer: "Sim. O lifting pode ser combinado, na mesma cirurgia, com blefaroplastia, elevação das sobrancelhas ou lipofilling facial para um rejuvenescimento global e harmonioso."
      },
      {
        question: "Qual é a diferença entre lifting e rejuvenescimento facial sem cirurgia?",
        answer: "Os tratamentos não cirúrgicos melhoram a qualidade da pele e suavizam rugas, mas não elevam tecidos que cederam significativamente à gravidade. O lifting reposiciona as estruturas faciais, oferecendo um resultado estrutural que não se obtém apenas com preenchedores."
      }
    ]
  },
  {
    slug: "rejuvenecimiento-facial-celulas-madre-bogota-colombia-2026",
    locale: 'pt-BR',
    title: "Rejuvenescimento com células-tronco: o que o tratamento pode oferecer",
    subtitle: "Entenda a medicina regenerativa facial, o lipofilling autólogo e os limites reais do tratamento.",
    metaDescription: "Conheça o rejuvenescimento facial com células-tronco em 2026, as diferenças em relação ao PRP e aos exossomos e o que esperar do tratamento em Bogotá.",
    category: "Lipofilling",
    date: "2026-04-07",
    readingTime: "6 min",
    quickAnswer: "O rejuvenescimento facial com células-tronco, por meio da transferência de gordura autóloga enriquecida, permite restaurar permanentemente o volume perdido e bioestimular os tecidos, melhorando o viço e a elasticidade da pele — algo que os preenchedores temporários de ácido hialurônico não conseguem fazer.",
    relatedProcedure: "/procedimientos/lipofilling-celulas-madre",
    cluster: "celulas",
    componentName: "RejuvenecimientoCelulasMadrePostPtBr",
    featuredImage: "/images/blog/inyectables.jpg",
    faqs: [
      {
        question: "Quanto tempo dura o efeito do enxerto de gordura?",
        answer: "Depois que a gordura injetada recebe irrigação sanguínea e supera os primeiros três meses, cerca de 60% a 70% do volume inicial pode permanecer. O resultado é duradouro e envelhece naturalmente com o paciente."
      },
      {
        question: "De onde a gordura é retirada?",
        answer: "Em geral, ela é retirada de áreas com depósitos localizados, como o abdômen inferior, os flancos ou a parte interna das coxas, por meio de uma lipoaspiração leve."
      }
    ]
  },
  {
    slug: "cirugia-de-parpados-blefaroplastia-bogota-colombia",
    locale: 'pt-BR',
    title: "Cirurgia das pálpebras (blefaroplastia): rejuvenesça o olhar em Bogotá",
    subtitle: "Como remover bolsas de gordura, corrigir pálpebras caídas e devolver frescor ao olhar.",
    metaDescription: "Guia sobre a blefaroplastia em Bogotá com o Dr. Andrés Pérez: conheça as técnicas, as cicatrizes e o processo de recuperação.",
    category: "Blefaroplastia",
    date: "2026-04-07",
    readingTime: "6 min",
    quickAnswer: "A blefaroplastia remove o excesso de pele flácida e reposiciona as bolsas de gordura das pálpebras superiores e inferiores. É realizada em regime ambulatorial, com anestesia local e sedação, e costuma permitir uma recuperação inicial de sete a dez dias, com cicatrizes pouco perceptíveis.",
    relatedProcedure: "/procedimientos/blefaroplastia",
    cluster: "blefaroplastia",
    componentName: "BlefaroplastiaAprendePostPtBr",
    featuredImage: "/images/blog/blefaroplastia.jpg",
    faqs: [
      {
        question: "A blefaroplastia corrige os pés de galinha?",
        answer: "Não diretamente. A blefaroplastia trata o excesso de pele e as bolsas das pálpebras. As rugas dinâmicas ao redor dos olhos podem ser tratadas com toxina botulínica."
      },
      {
        question: "Ficam cicatrizes visíveis nas pálpebras?",
        answer: "As incisões ficam escondidas na dobra natural da pálpebra superior e logo abaixo dos cílios inferiores ou, na técnica transconjuntival, na parte interna da pálpebra. Em geral, tornam-se pouco perceptíveis após algumas semanas."
      }
    ]
  },
  {
    slug: "enfermedad-implantes-mamarios-sintomas",
    locale: 'pt-BR',
    title: "Doença dos implantes mamários (BII): 10 sintomas comuns",
    subtitle: "Aprenda a reconhecer os sinais da síndrome ASIA e como a explantação total pode contribuir para recuperar a saúde.",
    metaDescription: "Conheça dez sintomas da síndrome ASIA e da doença do implante mamário. Entenda o diagnóstico clínico e o papel da explantação em Bogotá.",
    category: "Filosofia Dr. Face",
    date: "2026-04-08",
    readingTime: "7 min",
    quickAnswer: "A doença do implante mamário (BII) ou síndrome ASIA é uma resposta inflamatória e imunológica associada aos implantes mamários. Os sintomas mais comuns incluem fadiga crônica, dores articulares, dificuldade de concentração, queda de cabelo e problemas dermatológicos, que podem melhorar após a explantação.",
    relatedProcedure: "/procedimientos/explantacion-mamaria",
    cluster: "explantacion-mamaria",
    componentName: "EnfermedadImplantesSintomasPostPtBr",
    featuredImage: "/images/blog/explantacion-mamaria.jpg",
    faqs: [
      {
        question: "Existe exame de sangue para diagnosticar a síndrome ASIA?",
        answer: "Não existe um exame específico e único. O diagnóstico é clínico, com exclusão de outras doenças autoimunes e avaliação da melhora após a explantação."
      },
      {
        question: "É obrigatório remover a cápsula cicatricial?",
        answer: "Sim. Em casos de suspeita de síndrome ASIA ou doença relacionada aos implantes, a capsulectomia total (retirada de 100% da cápsula) é considerada indispensável para remover o estímulo imunológico."
      }
    ]
  },
  {
    slug: "deep-plane-vs-smas-vs-mini-lifting",
    locale: 'pt-BR',
    title: "Deep Plane, SMAS ou minilifting: qual é melhor para você?",
    subtitle: "Compare as três principais técnicas de lifting facial, seus resultados, cicatrizes e tempos de recuperação.",
    metaDescription: "Conheça as diferenças entre Deep Plane Facelift, lifting SMAS clássico e minilifting em Bogotá: cicatrizes, duração dos resultados e indicações.",
    category: "Lifting Hamaca",
    date: "2026-04-09",
    readingTime: "7 min",
    quickAnswer: "O Deep Plane atua abaixo do SMAS, sem tracionar a pele, e pode oferecer resultados de 10 a 15 anos. O lifting SMAS clássico traciona o músculo superficialmente e pode durar de sete a dez anos. O minilifting é uma opção simplificada para casos de flacidez leve da pele.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "DeepPlaneVsSmasPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "Qual técnica deixa a cicatriz menor?",
        answer: "O minilifting costuma exigir uma incisão menor, mas seus resultados também são mais limitados. Um cirurgião experiente em Deep Plane pode posicionar as cicatrizes de forma discreta, inclusive atrás do trago da orelha."
      },
      {
        question: "O que é o SMAS?",
        answer: "É o sistema músculo-aponeurótico superficial, a camada muscular e fibrosa que sustenta as maçãs do rosto e o pescoço."
      }
    ]
  },
  {
    slug: "lifting-en-hamaca-tecnica-perez-nieto",
    locale: 'pt-BR',
    title: "Lifting em Hamaca (Hammock Lift): minha técnica autoral em Bogotá",
    subtitle: "Entenda como vetores cruzados reposicionam os músculos profundos para tratar o pescoço e o contorno mandibular.",
    metaDescription: "Conheça a técnica de Lifting em Hamaca (Hammock Lift) do Dr. Andrés Pérez Nieto, em Bogotá, e sua proposta de rejuvenescimento natural das maçãs do rosto e do pescoço.",
    category: "Lifting Hamaca",
    date: "2026-04-10",
    readingTime: "6 min",
    quickAnswer: "O lifting em Hamaca suspende o músculo platisma e o SMAS por meio de uma fixação bidirecional cruzada, semelhante a uma hamaca. A técnica busca redefinir o ângulo do pescoço e o contorno mandibular sem criar um aspecto artificialmente esticado ou plano.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "LiftingHamacaPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "Por que a técnica se chama Hamaca?",
        answer: "Porque as suturas profundas cruzam os vetores de tração de um lado a outro, abaixo do ângulo mandibular, formando uma rede de sustentação firme semelhante à suspensão de uma hamaca."
      },
      {
        question: "Quanto tempo dura o resultado?",
        answer: "É um dos liftings mais estáveis ao longo do tempo, com duração estimada de 10 a 12 anos, dependendo do estilo de vida do paciente."
      }
    ]
  },
  {
    slug: "bichectomia-en-ingles-buccal-fat-removal",
    locale: 'pt-BR',
    title: "Bichectomia: o que é o Buccal Fat Removal",
    subtitle: "Entenda a remoção das bolsas de Bichat e quando o procedimento pode ou não afinar o rosto.",
    metaDescription: "Saiba o que é o Buccal Fat Removal, como funciona a bichectomia e quais são os riscos em Bogotá.",
    category: "Lifting Hamaca",
    date: "2026-04-11",
    readingTime: "5 min",
    quickAnswer: "A bichectomia é a remoção cirúrgica das bolsas de gordura de Bichat, localizadas nas bochechas. Pode afinar rostos muito redondos, mas exige indicação criteriosa para evitar um aspecto envelhecido ou excessivamente esquelético com o passar dos anos.",
    relatedProcedure: "/procedimientos/bichectomia",
    cluster: "bichectomia",
    componentName: "BichectomiaInglesPostPtBr",
    featuredImage: "/images/blog/inyectables.jpg",
    faqs: [
      {
        question: "A bichectomia pode envelhecer o rosto a longo prazo?",
        answer: "Sim, quando realizada em pessoas com o rosto já fino ou com pouca estrutura óssea. Como a gordura facial diminui com a idade, a retirada excessiva pode acentuar a flacidez mais tarde."
      },
      {
        question: "A retirada das bolsas de Bichat é reversível?",
        answer: "A gordura retirada não se regenera. Para tentar recuperar o volume, podem ser usados preenchedores de ácido hialurônico ou enxertos de gordura (lipofilling)."
      }
    ]
  },
  {
    slug: "precio-explantacion-mamaria-bogota",
    locale: 'pt-BR',
    title: "Preço da explantação mamária em Bogotá: guia de custos",
    subtitle: "Detalhamos os custos cirúrgicos, as taxas da clínica, a anestesia e a análise anatomopatológica na Colômbia.",
    metaDescription: "Quanto custa a remoção de implantes mamários em Bogotá em 2026? Conheça os valores da explantação, capsulectomia, mastopexia e análise anatomopatológica.",
    category: "Filosofia Dr. Face",
    date: "2026-04-12",
    readingTime: "6 min",
    quickAnswer: "O preço da explantação mamária em Bogotá varia de 14.000.000 a 25.000.000 COP (US$ 3.500 a US$ 6.500), dependendo da complexidade, da necessidade de capsulectomia total ou em bloco, de mastopexia ou de preenchimento com gordura da própria paciente (lipofilling).",
    relatedProcedure: "/procedimientos/explantacion-mamaria",
    cluster: "explantacion-mamaria",
    componentName: "PrecioExplantacionPostPtBr",
    featuredImage: "/images/blog/explantacion-mamaria.jpg",
    faqs: [
      {
        question: "Por que o preço da explantação varia tanto?",
        answer: "O valor depende da necessidade de reconstruir o volume da mama (mastopexia com ou sem enxerto de gordura) e da complexidade da retirada da cápsula."
      },
      {
        question: "O que está incluído no orçamento?",
        answer: "Honorários da equipe cirúrgica e do anestesiologista, uso do centro cirúrgico em uma clínica de alta complexidade, consultas pós-operatórias e análise anatomopatológica."
      }
    ]
  },
  {
    slug: "facelift-cost-colombia-vs-usa-2026",
    locale: 'pt-BR',
    title: "Custo do lifting facial: Colômbia x EUA — comparação de 2026",
    subtitle: "Economize até 60% no lifting facial Deep Plane em Bogotá, com atendimento cirúrgico certificado e padrão internacional.",
    metaDescription: "Compare os custos do lifting facial entre Colômbia e Estados Unidos em 2026. Conheça os valores, a segurança e os motivos pelos quais pacientes americanos viajam a Bogotá para fazer um Deep Plane Facelift.",
    category: "Lifting Hamaca",
    date: "2026-04-13",
    readingTime: "6 min",
    quickAnswer: "Um lifting facial em Bogotá, na Colômbia, custa entre US$ 5.500 e US$ 8.500, representando uma economia de 60% a 70% em relação aos Estados Unidos ou ao Canadá, onde os preços variam de US$ 12.000 a US$ 30.000. O valor inclui honorários cirúrgicos, anestesia e consultas pós-operatórias.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "FaceliftCostEnPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "por que a cirurgia plástica custa menos na Colômbia?",
        answer: "Os custos operacionais e administrativos são menores, e a taxa de câmbio favorável permite que cirurgiões certificados na Colômbia cobrem de 60% a 70% menos do que nos Estados Unidos ou no Canadá."
      },
      {
        question: "Quanto tempo devo permanecer na Colômbia após o lifting facial?",
        answer: "Planeje ficar em Bogotá por pelo menos 12 a 14 dias após a cirurgia para garantir a cicatrização inicial, a remoção dos pontos e a autorização médica para voar."
      }
    ]
  },
  {
    slug: "explantacion-con-o-sin-pexia",
    locale: 'pt-BR',
    title: "Explantação com ou sem lifting de mama: qual opção você precisa?",
    subtitle: "Compare os critérios médicos usados para decidir se a explantação deve ser associada a um lifting de mama.",
    metaDescription: "Saiba se é necessário associar uma mastopexia à explantação mamária em Bogotá. Entenda como elasticidade, volume e ptose influenciam essa decisão.",
    category: "Filosofia Dr. Face",
    date: "2026-04-14",
    readingTime: "6 min",
    quickAnswer: "A mastopexia é necessária após a explantação quando há ptose mamária (mamilo voltado para baixo), quando próteses grandes distenderam a pele ou quando os tecidos têm pouca elasticidade. Em casos de próteses pequenas e bom tônus cutâneo, pode ser feita apenas a explantação.",
    relatedProcedure: "/procedimientos/explantacion-mamaria",
    cluster: "explantacion-mamaria",
    componentName: "ExplantacionPexiaPostPtBr",
    featuredImage: "/images/blog/explantacion-mamaria.jpg",
    faqs: [
      {
        question: "Que tipo de cicatriz o lifting mamário deixa?",
        answer: "Conforme o grau de ptose, a cicatriz pode ser ao redor da aréola, vertical ou em T invertido (âncora). O planejamento busca favorecer seu aspecto estético."
      },
      {
        question: "É possível usar gordura para dar volume no lifting?",
        answer: "Sim. A transferência de gordura para a mama pode complementar o procedimento e preencher a parte superior do seio sem próteses."
      }
    ]
  },
  {
    slug: "explantacion-en-bloque-vs-capsulectomia",
    locale: 'pt-BR',
    title: "Explantação em bloco (En Bloc) vs. Capsulectomia total: diferenças",
    subtitle: "Entenda a diferença técnica entre retirar o implante com sua cápsula intacta ou remover a cápsula por partes.",
    metaDescription: "Diferenças clínicas entre explantação En Bloc e capsulectomia total em Bogotá. Conheça as indicações de cada técnica e seus riscos.",
    category: "Filosofia Dr. Face",
    date: "2026-04-15",
    readingTime: "6 min",
    quickAnswer: "Na explantação En Bloc, o implante e a cápsula cicatricial são retirados juntos e fechados como uma única peça. Na capsulectomia total, toda a cápsula é removida, mas a prótese pode ser extraída antes da cápsula. A escolha depende da integridade do implante e dos riscos pleurais ou vasculares.",
    relatedProcedure: "/procedimientos/explantacion-mamaria",
    cluster: "explantacion-mamaria",
    componentName: "EnBlocVsCapsulectomiaPostPtBr",
    featuredImage: "/images/blog/explantacion-mamaria.jpg",
    faqs: [
      {
        question: "Quando a técnica En Bloc é obrigatória?",
        answer: "Ela é considerada principalmente em implantes rompidos com suspeita de silicone livre ou em casos suspeitos de linfoma associado aos implantes (BIA-ALCL)."
      },
      {
        question: "Toda paciente com síndrome ASIA precisa de uma técnica En Bloc?",
        answer: "O essencial é fazer a capsulectomia total, retirando todo o tecido cicatricial. Se for possível realizar a técnica En Bloc com segurança, ela é preferível, mas a prioridade é não lesar a pleura pulmonar."
      }
    ]
  },
  {
    slug: "lip-lift-cicatriz-resultados",
    locale: 'pt-BR',
    title: "Lifting de lábio superior em Bogotá: cicatriz, resultados e diferença com preenchedores",
    subtitle: "Entenda como o encurtamento do lábio superior pode rejuvenescer o sorriso de forma duradoura, sem o efeito de “boca de pato”.",
    metaDescription: "Saiba tudo sobre o lifting de lábio superior em Bogotá: localização da cicatriz, resultados naturais e diferenças em relação aos preenchedores.",
    category: "Lifting Hamaca",
    date: "2026-04-16",
    readingTime: "6 min",
    quickAnswer: "O lifting de lábio superior é uma cirurgia ambulatorial que encurta a distância entre a base do nariz e o lábio superior e everte a mucosa vermelha. É indicado para o lábio alongado que cobre os dentes ao falar e oferece um resultado duradouro sem a projeção artificial que os preenchedores de ácido hialurônico podem causar.",
    relatedProcedure: "/procedimientos/lip-lift",
    cluster: "lip-lift",
    componentName: "LipLiftCicatrizPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "Quanto dura a cicatrização do lifting de lábio superior?",
        answer: "Os pontos são retirados após sete dias. No início, a cicatriz na base do nariz pode ficar avermelhada; ela amadurece e tende a se tornar pouco visível entre o segundo e o terceiro mês."
      },
      {
        question: "O procedimento é realizado com anestesia geral?",
        answer: "Em geral, não. Ele costuma ser feito com anestesia local, em consultório, ou com sedação leve, em regime ambulatorial."
      }
    ]
  },
  {
    slug: "edad-ideal-lifting-facial",
    locale: 'pt-BR',
    title: "A partir de que idade fazer um lifting facial?",
    subtitle: "Como a elasticidade dos tecidos e a flacidez muscular — e não apenas a idade cronológica — ajudam a determinar o momento da cirurgia.",
    metaDescription: "Quando fazer um lifting facial em Bogotá? Conheça os sinais de flacidez da mandíbula e do pescoço e a idade ideal para o lifting preventivo.",
    category: "Lifting Hamaca",
    date: "2026-04-17",
    readingTime: "5 min",
    quickAnswer: "A idade ideal para um lifting facial depende da perda de definição da linha mandibular e da presença de bandas musculares no pescoço. Ele pode ser realizado de forma preventiva entre os 35 e 45 anos ou, em casos mais avançados, a partir dos 50 anos com técnica Deep Plane.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "EdadIdealLiftingPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "Faz sentido fazer um lifting aos 40 anos?",
        answer: "Sim. Esse procedimento é chamado lifting preventivo ou de manutenção. Ele reposiciona tecidos que começaram a ceder e costuma exigir incisões menores e resultados mais sutis."
      },
      {
        question: "O que acontece se eu esperar até os 65 anos?",
        answer: "O lifting continua seguro e eficaz, mas pode exigir uma técnica completa de plano profundo para corrigir a flacidez avançada da pele e da musculatura."
      }
    ]
  },
  {
    slug: "recuperacion-lifting-facial-dia-a-dia",
    locale: 'pt-BR',
    title: "Recuperação do lifting facial dia a dia: o que esperar",
    subtitle: "Guia do pós-operatório: controle do inchaço, retirada dos pontos e retorno à vida social.",
    metaDescription: "Guia detalhado do pós-operatório de um lifting facial. Saiba o que esperar do primeiro ao 14º dia, incluindo cuidados com a postura, hematomas e cicatrização em Bogotá.",
    category: "Lifting Hamaca",
    date: "2026-04-18",
    readingTime: "6 min",
    quickAnswer: "O inchaço após o lifting facial costuma atingir o pico nos três primeiros dias. Os pontos são retirados por volta do sétimo dia, e a maioria dos pacientes pode retomar atividades de escritório entre o 10º e o 14º dia. Esforços físicos intensos e academia devem ser evitados por três a quatro semanas.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "RecuperacionLiftingPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "Que cuidados devo ter ao dormir?",
        answer: "Durma de barriga para cima, com a cabeça elevada entre 30 e 45 graus (usando dois travesseiros) durante a primeira semana para facilitar a drenagem."
      },
      {
        question: "Quando posso usar maquiagem sobre as cicatrizes?",
        answer: "Em geral, a partir do 10º ao 12º dia após a cirurgia, depois da retirada dos pontos e quando as pequenas crostas das incisões já tiverem cicatrizado."
      }
    ]
  },
  {
    slug: "recuperacion-explantacion-mamaria",
    locale: 'pt-BR',
    title: "Recuperação após explantação mamária: guia semana a semana",
    subtitle: "Conheça o processo físico e imunológico após a remoção definitiva das próteses mamárias.",
    metaDescription: "Pós-operatório da explantação mamária em Bogotá: cuidados com feridas e drenos, uso do sutiã pós-operatório e recuperação da síndrome ASIA.",
    category: "Filosofia Dr. Face",
    date: "2026-04-19",
    readingTime: "6 min",
    quickAnswer: "A recuperação da explantação mamária exige repouso relativo na primeira semana, com retirada dos drenos entre o terceiro e o quinto dia. Nas semanas dois a quatro, o inchaço diminui e algumas pacientes começam a notar melhora da síndrome ASIA. O exercício de impacto costuma ser retomado após o segundo mês.",
    relatedProcedure: "/procedimientos/explantacion-mamaria",
    cluster: "explantacion-mamaria",
    componentName: "RecuperacionExplantacionPostPtBr",
    featuredImage: "/images/blog/explantacion-mamaria.jpg",
    faqs: [
      {
        question: "Preciso usar um sutiã especial?",
        answer: "Sim. É recomendado usar um sutiã pós-operatório, de compressão moderada e sem aros, vinte e quatro horas por dia durante o primeiro mês."
      },
      {
        question: "Quando os sintomas da síndrome ASIA se normalizam?",
        answer: "O tempo varia entre as pacientes. Algumas percebem melhora da dor e da fadiga nas primeiras semanas, enquanto a estabilização imunológica completa pode levar de três a seis meses."
      }
    ]
  },
  {
    slug: "como-quedan-senos-despues-explantacion",
    locale: 'pt-BR',
    title: "Como ficam os seios depois da remoção dos implantes?",
    subtitle: "Entenda o aspecto final, a retração da pele e o uso da própria gordura para restaurar volume.",
    metaDescription: "Veja como os seios ficam após a explantação. Conheça a retração da pele, a mastopexia e a reconstrução com lipotransferência em Bogotá.",
    category: "Filosofia Dr. Face",
    date: "2026-04-20",
    readingTime: "6 min",
    quickAnswer: "Após a explantação, a pele apresenta retração natural durante os primeiros três a seis meses. Quando há queda significativa, pode ser associada uma mastopexia para dar forma ao seio. A lipotransferência permite restaurar volume no polo superior utilizando gordura própria purificada.",
    relatedProcedure: "/procedimientos/explantacion-mamaria",
    cluster: "explantacion-mamaria",
    componentName: "ComoQuedanSenosPostPtBr",
    featuredImage: "/images/blog/explantacion-mamaria.jpg",
    faqs: [
      {
        question: "A gordura transferida é absorvida pelo corpo?",
        answer: "Parte da gordura injetada, cerca de 30% a 40%, pode ser absorvida nos primeiros três meses. A gordura que sobrevive se integra ao tecido de forma definitiva."
      },
      {
        question: "Vou ficar sem volume após a explantação?",
        answer: "O volume final depende do tecido mamário natural prévio. Mastopexia e lipotransferência podem otimizar a projeção e preservar o volume disponível de forma natural."
      }
    ]
  },
  {
    slug: "parpados-caidos-causas-estetico-funcional",
    locale: 'pt-BR',
    title: "Pálpebras caídas: causas e diferenças entre alterações estéticas e funcionais",
    subtitle: "Aprenda a diferenciar o excesso de pele na pálpebra (dermatocálase) da queda causada por ptose palpebral.",
    metaDescription: "Pálpebras caídas em Bogotá: entenda a diferença entre excesso de pele e ptose palpebral funcional, que pode obstruir a visão, além das opções de diagnóstico e tratamento cirúrgico.",
    category: "Blefaroplastia",
    date: "2026-04-21",
    readingTime: "5 min",
    quickAnswer: "A queda das pálpebras pode ser causada pelo excesso de pele flácida (dermatocálase) ou pela fraqueza do músculo elevador (ptose). A cirurgia pode ter finalidade estética quando busca rejuvenescer o olhar e funcional quando o excesso de pele reduz o campo visual.",
    relatedProcedure: "/procedimientos/blefaroplastia",
    cluster: "blefaroplastia",
    componentName: "ParpadosCaidosPostPtBr",
    featuredImage: "/images/blog/blefaroplastia.jpg",
    faqs: [
      {
        question: "O plano de saúde cobre a cirurgia funcional?",
        answer: "Depende da cobertura do plano e de exames computadorizados do campo visual demonstrarem obstrução do eixo visual. A equipe pode orientar você durante a avaliação."
      },
      {
        question: "Quanto tempo dura a cirurgia das pálpebras superiores?",
        answer: "Ela dura aproximadamente 35 a 50 minutos, é realizada com anestesia local e costuma ter uma recuperação inicial de cinco a sete dias."
      }
    ]
  },
  {
    slug: "blefaroplastia-superior-vs-inferior",
    locale: 'pt-BR',
    title: "Blefaroplastia superior, inferior ou completa: qual é indicada para você?",
    subtitle: "Compare as incisões, os objetivos cirúrgicos e as combinações possíveis para obter um olhar descansado.",
    metaDescription: "Conheça as opções de blefaroplastia superior, inferior ou completa em Bogotá. Compare técnicas — como a transconjuntival e o reposicionamento de gordura — e suas indicações.",
    category: "Blefaroplastia",
    date: "2026-04-22",
    readingTime: "6 min",
    quickAnswer: "A blefaroplastia superior remove o excesso de pele da pálpebra superior. A inferior trata as bolsas de gordura e as olheiras na pálpebra inferior, podendo ser feita pela via transconjuntival, sem cicatriz externa. A blefaroplastia completa combina as duas para rejuvenescer o olhar.",
    relatedProcedure: "/procedimientos/blefaroplastia",
    cluster: "blefaroplastia",
    componentName: "BlefaroSuperiorInferiorPostPtBr",
    featuredImage: "/images/blog/blefaroplastia.jpg",
    faqs: [
      {
        question: "O que é a blefaroplastia transconjuntival?",
        answer: "É uma técnica realizada pela parte interna da pálpebra inferior. Ela permite remover ou reposicionar as bolsas de gordura sem deixar cicatrizes externas visíveis."
      },
      {
        question: "A blefaroplastia remove os pés de galinha?",
        answer: "Ela pode suavizar a pele ao redor dos olhos, mas não interrompe as rugas musculares dinâmicas que aparecem ao sorrir. Os pés de galinha podem ser tratados também com toxina botulínica."
      }
    ]
  },
  {
    slug: "precio-lifting-facial-bogota",
    locale: 'pt-BR',
    title: "Preço do lifting facial em Bogotá em 2026: valores e o que está incluído",
    subtitle: "Guia de custos do lifting facial, dos honorários médicos e da importância da segurança clínica.",
    metaDescription: "Quanto custa um lifting facial em Bogotá em 2026? Conheça os valores de Deep Plane, SMAS e minilifting e os fatores que influenciam o orçamento.",
    category: "Lifting Hamaca",
    date: "2026-04-23",
    readingTime: "6 min",
    quickAnswer: "O preço de um lifting facial em Bogotá varia de 18.000.000 a 35.000.000 COP (US$ 5.500 a US$ 8.500), conforme a técnica (Deep Plane, Hamaca ou SMAS), a complexidade do tratamento do pescoço e a associação com blefaroplastia ou enxertos de gordura ricos em células-tronco.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "PrecioLiftingPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "Por que não escolher a opção de lifting mais barata?",
        answer: "Um lifting mal executado ou realizado em uma clínica sem acreditação pode causar assimetrias, problemas de cicatrização ou lesões nervosas. A segurança deve ser prioridade."
      },
      {
        question: "A avaliação inicial tem custo?",
        answer: "Sim. A avaliação presencial ou virtual com o Dr. Andrés Pérez Nieto tem um custo, que pode ser reembolsado ou abatido dos honorários cirúrgicos do procedimento."
      }
    ]
  },
  {
    slug: "botox-vs-acido-hialuronico-vs-blefaroplastia",
    locale: 'pt-BR',
    title: "Toxina botulínica, ácido hialurônico ou blefaroplastia: qual opção é indicada?",
    subtitle: "Compare três abordagens diferentes para rejuvenescer o olhar e tratar o aspecto cansado dos olhos.",
    metaDescription: "Toxina botulínica, ácido hialurônico ou blefaroplastia? Compare indicações e limites e saiba quando a cirurgia das pálpebras pode ser necessária em Bogotá.",
    category: "Blefaroplastia",
    date: "2026-04-24",
    readingTime: "6 min",
    quickAnswer: "A toxina botulínica relaxa os músculos e suaviza rugas de expressão, como os pés de galinha e as linhas entre as sobrancelhas. O ácido hialurônico preenche o sulco profundo das olheiras. A blefaroplastia é o único tratamento eficaz para remover o excesso de pele e as bolsas de gordura das pálpebras.",
    relatedProcedure: "/procedimientos/blefaroplastia",
    cluster: "blefaroplastia",
    componentName: "BotoxVsAhVsBlefaroPostPtBr",
    featuredImage: "/images/blog/blefaroplastia.jpg",
    faqs: [
      {
        question: "É possível combinar os três tratamentos?",
        answer: "Sim. A blefaroplastia pode ser complementada, no pós-operatório, com toxina botulínica na testa e nos pés de galinha."
      },
      {
        question: "O ácido hialurônico serve para pálpebras caídas?",
        answer: "Não. O preenchimento acrescenta volume, mas não remove pele flácida. Aplicá-lo em uma pálpebra muito caída pode deixá-la com aspecto inchado."
      }
    ]
  },
  {
    slug: "rinoplastia-preservacion-tecnica-preserve",
    locale: 'pt-BR',
    title: "Rinoplastia de preservação: o que é e quais são suas vantagens?",
    subtitle: "Entenda como corrigir o dorso do nariz sem lixar nem fraturar o osso de forma agressiva.",
    metaDescription: "Saiba mais sobre a rinoplastia de preservação em Bogotá: conheça a técnica Let Down, suas vantagens e a recuperação.",
    category: "Lifting Hamaca",
    date: "2026-04-25",
    readingTime: "6 min",
    quickAnswer: "A rinoplastia de preservação (Preserve) reduz a altura do dorso nasal por meio de cortes profundos no septo, em vez de fraturar ou lixar o dorso. A técnica busca preservar o contorno natural do nariz, reduzir o inchaço e manter a função respiratória.",
    relatedProcedure: "/procedimientos/rinoplastia",
    cluster: "rinoplastia",
    componentName: "RinoplastiaPreservacionPostPtBr",
    featuredImage: "/images/blog/rinoplastia.jpg",
    faqs: [
      {
        question: "A técnica Preserve é indicada para todos os casos?",
        answer: "Ela pode ser indicada para gibas primárias (narizes ainda não operados). Em rinoplastias secundárias ou em desvios acentuados, podem ser preferidas técnicas estruturais."
      },
      {
        question: "A recuperação é mais rápida?",
        answer: "Sim. Como a técnica não danifica o periósteo nem os vasos do dorso nasal, os hematomas e o inchaço pós-operatório são mínimos."
      }
    ]
  },
  {
    slug: "perfiloplastia-nariz-menton",
    locale: 'pt-BR',
    title: "Perfiloplastia em Bogotá: equilíbrio entre nariz e queixo",
    subtitle: "Por que alterar apenas o nariz às vezes não basta e como equilibrar o perfil em uma única cirurgia.",
    metaDescription: "O que é a perfiloplastia em Bogotá? Entenda como a combinação de rinoplastia e mentoplastia busca um perfil harmonioso e natural.",
    category: "Lifting Hamaca",
    date: "2026-04-26",
    readingTime: "6 min",
    quickAnswer: "A perfiloplastia combina rinoplastia e mentoplastia em um único procedimento. A combinação pode equilibrar a projeção do nariz e do queixo e harmonizar o perfil facial.",
    relatedProcedure: "/procedimientos/mentoplastia",
    cluster: "rinoplastia",
    componentName: "PerfiloplastiaPostPtBr",
    featuredImage: "/images/blog/rinoplastia.jpg",
    faqs: [
      {
        question: "Que tipo de implante de queixo é utilizado?",
        answer: "Em geral, são utilizados implantes de silicone sólido ou Medpor, com ajuste personalizado à anatomia da mandíbula."
      },
      {
        question: "A cicatriz da mentoplastia fica do lado de fora?",
        answer: "Não necessariamente. Muitas vezes, o acesso é feito pela parte interna da boca, sem deixar cicatrizes externas visíveis."
      }
    ]
  },
  {
    slug: "recuperacion-blefaroplastia-cuidados",
    locale: 'pt-BR',
    title: "Recuperação de blefaroplastia: guia e cuidados pós-operatórios",
    subtitle: "Saiba como cuidar das pálpebras, aplicar compressas frias e controlar o inchaço em casa.",
    metaDescription: "Guia detalhado da recuperação da cirurgia das pálpebras em Bogotá: cuidados diários, hematomas, retirada dos pontos e retorno ao trabalho.",
    category: "Blefaroplastia",
    date: "2026-04-27",
    readingTime: "6 min",
    quickAnswer: "A recuperação de uma blefaroplastia exige repouso com a cabeça elevada e compressas frias nos três primeiros dias. Os pontos são retirados no sexto dia e a maioria dos hematomas desaparece por volta do décimo dia, quando é possível retomar atividades normais e usar óculos de sol.",
    relatedProcedure: "/procedimientos/blefaroplastia",
    cluster: "blefaroplastia",
    componentName: "RecuperacionBlefaroPostPtBr",
    featuredImage: "/images/blog/blefaroplastia.jpg",
    faqs: [
      {
        question: "Quando posso usar maquiagem nos olhos?",
        answer: "Recomendamos esperar pelo menos 10 a 12 dias após a cirurgia, até que os pontos sejam retirados e as incisões estejam completamente fechadas."
      },
      {
        question: "O pós-operatório das pálpebras dói?",
        answer: "Em geral, a cirurgia causa pouca dor. Pode haver sensação de repuxamento e ressecamento ocular, que costuma ser controlada com analgésicos comuns e colírios lubrificantes."
      }
    ]
  },
  {
    slug: "lifting-sin-cirugia-vs-quirurgico",
    locale: 'pt-BR',
    title: "Lifting sem cirurgia ou cirúrgico: qual escolher em 2026?",
    subtitle: "Compare tecnologias não invasivas, como HIFU e fios tensores, com o lifting facial cirúrgico.",
    metaDescription: "Lifting não cirúrgico ou lifting facial em Bogotá? Compare os resultados de fios tensores, Morpheus e cirurgia de plano profundo.",
    category: "Lifting Hamaca",
    date: "2026-04-28",
    readingTime: "6 min",
    quickAnswer: "Os tratamentos sem cirurgia (HIFU, radiofrequência) melhoram a qualidade da pele e previnem flacidez leve em pacientes jovens. para flacidez moderado a severo e definição de pescoço, o lifting cirúrgico é a única solução definitiva e estrutural.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "LiftingSinCirugiaPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "Os fios tensores substituem o lifting?",
        answer: "Não. Os fios oferecem tração temporária, que pode durar poucos meses, e não removem o excesso de pele. O lifting reposiciona a musculatura."
      },
      {
        question: "A partir de que grau de flacidez a cirurgia pode ser necessária?",
        answer: "Quando há flacidez na mandíbula e bandas musculares no pescoço, preenchedores e aparelhos podem não ser suficientes."
      }
    ]
  },
  {
    slug: "pexia-mamaria-que-es",
    locale: 'pt-BR',
    title: "Lifting de mama (mastopexia): o que é e quais são as técnicas",
    subtitle: "Saiba mais sobre a mastopexia, a correção da ptose e como obter um busto firme sem próteses.",
    metaDescription: "Guia sobre lifting de mama ou mastopexia em Bogotá: conheça as técnicas e os tipos de incisão e saiba como remodelar a mama caída.",
    category: "Filosofia Dr. Face",
    date: "2026-04-29",
    readingTime: "6 min",
    quickAnswer: "O lifting de mama (mastopexia) eleva e remodela as mamas com ptose. O procedimento reposiciona o tecido mamário e remove o excesso de pele flácida. As incisões podem ser periareolares, verticais ou em T invertido, conforme o grau de ptose.",
    relatedProcedure: "/procedimientos/pexia",
    cluster: "explantacion-mamaria",
    componentName: "PexiaMamariaQueEsPostPtBr",
    featuredImage: "/images/blog/explantacion-mamaria.jpg",
    faqs: [
      {
        question: "É obrigatório usar implantes em um lifting de mama?",
        answer: "Não. É possível fazer o lifting usando a própria glândula mamária para dar forma e projeção ou associar a transferência de gordura."
      },
      {
        question: "Como ficam as cicatrizes do lifting?",
        answer: "No início, elas podem ficar avermelhadas e firmes. Com os cuidados pós-operatórios e o passar dos meses, tendem a clarear e ficar menos perceptíveis."
      }
    ]
  },
  {
    slug: "rinoplastia-ultrasonica-vs-tradicional",
    locale: 'pt-BR',
    title: "Rinoplastia ultrassônica ou tradicional: principais diferenças",
    subtitle: "Compare a tecnologia piezoelétrica de alta precisão com os métodos manuais.",
    metaDescription: "Rinoplastia ultrassônica piezoelétrica ou tradicional em Bogotá: conheça as diferenças de dor, inchaço e precisão na remodelação óssea nasal.",
    category: "Lifting Hamaca",
    date: "2026-04-30",
    readingTime: "6 min",
    quickAnswer: "A rinoplastia ultrassônica utiliza tecnologia piezoelétrica para remodelar o osso nasal por meio de vibrações ultrassônicas, respeitando os vasos sanguíneos e a pele. O método tradicional usa limas mecânicas e osteótomos manuais, causando mais trauma e inchaço no pós-operatório.",
    relatedProcedure: "/procedimientos/rinoplastia",
    cluster: "rinoplastia",
    componentName: "RinoUltrasonicaVsTradicionalPostPtBr",
    featuredImage: "/images/blog/rinoplastia.jpg",
    faqs: [
      {
        question: "A rinoplastia ultrassônica dói menos?",
        answer: "Sim. Como a técnica não danifica os vasos sanguíneos, o inchaço inicial e a dor no pós-operatório são muito menores, o que reduz a necessidade de analgésicos."
      },
      {
        question: "As incisões externas são obrigatórias?",
        answer: "Em geral, a técnica é realizada por uma abordagem aberta para permitir a visualização direta das estruturas ósseas e o uso do instrumento ultrassônico."
      }
    ]
  },
  {
    slug: "combinacion-procedimientos-faciales",
    locale: 'pt-BR',
    title: "Combinação de procedimentos faciais: rejuvenescimento global",
    subtitle: "Conheça os benefícios de combinar lifting, cirurgia das pálpebras e enxerto de gordura em um único procedimento.",
    metaDescription: "Saiba mais sobre a combinação de cirurgias faciais em Bogotá, sua segurança e como buscar resultados harmoniosos e naturais.",
    category: "Lifting Hamaca",
    date: "2026-05-01",
    readingTime: "6 min",
    quickAnswer: "Combinar procedimentos faciais (como lifting com blefaroplastia e injertos de gordura com células-tronco) permite tratar de forma simultánea a flacidez, o excesso de pele e a perda de volume, proporcionando um resultado muito mais equilibrado e natural em uma sola recuperação.",
    relatedProcedure: "/procedimientos/lipofilling-celulas-madre",
    cluster: "lifting-facial",
    componentName: "CombinacionProcedimientosPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "É seguro passar muitas horas em uma cirurgia combinada?",
        answer: "A segurança depende da saúde do paciente, de uma avaliação pré-operatória rigorosa, do tempo cirúrgico e da equipe de anestesia."
      },
      {
        question: "O pós-operatório é mais difícil?",
        answer: "Pode haver inchaço em uma área maior, mas o período inicial de recuperação costuma ser de 10 a 14 dias, como em uma cirurgia isolada mais extensa."
      }
    ]
  },
  {
    slug: "recuperacion-rinoplastia-mes-a-mes",
    locale: 'pt-BR',
    title: "Recuperação da rinoplastia: o que esperar mês a mês",
    subtitle: "Guia detalhado do inchaço e das mudanças na ponta nasal durante o primeiro ano.",
    metaDescription: "Acompanhe mês a mês o pós-operatório da rinoplastia em Bogotá: retirada da tala, redução do inchaço na ponta e evolução até o resultado final.",
    category: "Lifting Hamaca",
    date: "2026-05-02",
    readingTime: "6 min",
    quickAnswer: "Após a rinoplastia, a tala costuma ser retirada no sétimo dia. Por volta da terceira semana, grande parte do inchaço já diminuiu. Entre o segundo e o sexto mês, a ponta nasal amolece e desincha; o resultado final pode ser observado após um ano.",
    relatedProcedure: "/procedimientos/rinoplastia",
    cluster: "rinoplastia",
    componentName: "RecuperacionRinoplastiaPostPtBr",
    featuredImage: "/images/blog/rinoplastia.jpg",
    faqs: [
      {
        question: "Quando posso voltar a fazer exercício físico?",
        answer: "Atividades cardiovasculares leves podem ser retomadas a partir da quarta semana. Esportes de contato e levantamento de peso devem ser evitados por pelo menos dois meses."
      },
      {
        question: "A ponta nasal se cae depois da cirurgia?",
        answer: "Durante o primeiro mês, a ponta pode parecer artificialmente elevada por causa do inchaço do lábio superior. Com o passar dos meses, ela pode baixar alguns milímetros e se acomodar na posição natural."
      }
    ]
  },
  {
    slug: "mentoplastia-aumento-menton",
    locale: 'pt-BR',
    title: "Mentoplastia de aumento em Bogotá: implante ou avanço ósseo",
    subtitle: "Compare duas técnicas para definir o perfil mandibular e projetar o queixo retraído.",
    metaDescription: "Mentoplastia de aumento em Bogotá: compare próteses de silicone e osteotomia de avanço ósseo, seus critérios, cicatrizes e resultados.",
    category: "Lifting Hamaca",
    date: "2026-05-03",
    readingTime: "6 min",
    quickAnswer: "O aumento do queixo com prótese de silicone é um procedimento ambulatorial breve (cerca de 30 minutos). No avanço ósseo, um corte preciso permite deslocar o próprio osso para a frente; essa técnica também pode modificar a altura do queixo e evita o uso de prótese.",
    relatedProcedure: "/procedimientos/mentoplastia",
    cluster: "rinoplastia",
    componentName: "MentoplastiaAumentoPostPtBr",
    featuredImage: "/images/blog/rinoplastia.jpg",
    faqs: [
      {
        question: "É possível sentir o implante ao toque?",
        answer: "Quando o implante é colocado no plano correto, abaixo do periósteo, e bem fixado, tende a permanecer estável e integrado ao contorno mandibular."
      },
      {
        question: "Qual técnica tem uma recuperação mais rápida?",
        answer: "A mentoplastia com implante é menos invasiva e o inchaço costuma diminuir em cinco a sete dias. No avanço ósseo, a recuperação inicial leva de 10 a 14 dias."
      }
    ]
  },
  {
    slug: "deep-plane-facelift-in-colombia",
    locale: 'pt-BR',
    title: "Deep Plane Facelift na Colômbia: o guia internacional definitivo",
    subtitle: "Tudo o que pacientes internacionais precisam saber sobre o lifting facial profundo em Bogotá.",
    metaDescription: "guia completo sobre o Deep Plane Facelift na Colômbia: técnica, segurança, recuperação e por que Bogotá é uma referência internacional.",
    category: "Lifting Hamaca",
    date: "2026-05-04",
    readingTime: "7 min",
    quickAnswer: "Na Colômbia, o Deep Plane Facelift é uma cirurgia de rejuvenescimento facial realizada abaixo do SMAS. A técnica libera os ligamentos e reposiciona verticalmente toda a estrutura da face, proporcionando um resultado natural e duradouro.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "DeepPlaneFaceliftColEnPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "O que é um Deep Plane Facelift?",
        answer: "É uma técnica de rejuvenescimento facial que atua abaixo do SMAS e reposiciona em bloco a musculatura, os ligamentos e os tecidos do terço médio da face."
      },
      {
        question: "por que pacientes internacionais escolhem a Colômbia?",
        answer: "A Colômbia reúne cirurgiõé plásticos certificados, técnicas avançadas e custos mais acessíveis em comparação com os Estados Unidos e a Europa."
      }
    ]
  },
  {
    slug: "breast-explant-surgery-in-colombia",
    locale: 'pt-BR',
    title: "Cirurgia de explantação mamária na Colômbia: guia da capsulectomia total",
    subtitle: "Entenda a remoção dos implantes, a técnica em Bloc e a recuperação em Bogotá.",
    metaDescription: "Conheça a explantação mamária na Colômbia, incluindo capsulectomia total, técnica em Bloc, recuperação e cuidados pós-operatórios.",
    category: "Filosofia Dr. Face",
    date: "2026-05-05",
    readingTime: "7 min",
    quickAnswer: "Na Colômbia, a cirurgia de explantação mamária pode incluir a remoção dos implantes e de toda a cápsula cicatricial. Quando indicada, a técnica em Bloc remove a prótese e a cápsula juntas como uma única peça.",
    relatedProcedure: "/procedimientos/explantacion-mamaria",
    cluster: "explantacion-mamaria",
    componentName: "BreastExplantColEnPostPtBr",
    featuredImage: "/images/blog/explantacion-mamaria.jpg",
    faqs: [
      {
        question: "O que é a explantação mamária?",
        answer: "É a remoção cirúrgica definitiva das próteses mamárias e, na maioria dos casos, de parte ou de toda a cápsula cicatricial ao redor delas."
      },
      {
        question: "Qual é a diferença entre capsulectomia total e em Bloc?",
        answer: "Na capsulectomia total, a cápsula é removida por completo. Na técnica em Bloc, o implante e a cápsula são removidos juntos, fechados como uma única peça."
      }
    ]
  },
  {
    slug: "is-plastic-surgery-in-colombia-safe",
    locale: 'pt-BR',
    title: "A cirurgia plástica na Colômbia é segura? Orientação de cirurgião certificado",
    subtitle: "como avaliar credenciais, centro cirúrgico e critérios de segurança antes de viajar.",
    metaDescription: "Saiba como a cirurgia plástica na Colômbia pode ser segura: escolha um cirurgião certificado, um centro médico acreditado e uma preparação adequada.",
    category: "Filosofia Dr. Face",
    date: "2026-05-06",
    readingTime: "6 min",
    quickAnswer: "A cirurgia plástica na Colômbia é segura quando realizada por um cirurgião plástico certificado, em um centro cirúrgico acreditado, com avaliação médica completa e plano de recuperação adequado.",
    relatedProcedure: "/conoce-doctor",
    cluster: "consejos",
    componentName: "IsSurgerySafeColEnPostPtBr",
    featuredImage: "/images/blog/consejos.jpg",
    faqs: [
      {
        question: "como verificar a certificação de um cirurgião na Colômbia?",
        answer: "Confirme a titulação junto ao conselho médico colombiano e ao diretório oficial da Sociedade Colombiana de Cirurgia Plástica."
      },
      {
        question: "É seguro viajar a Bogotá para fazer cirurgia plástica?",
        answer: "Sim, desde que o paciente escolha uma equipe qualificada, planeje uma permanência pós-operatória adequada e siga rigorosamente as orientaçõé médicas."
      }
    ]
  },
  {
    slug: "envejecimiento-cuello-bandas-platismales",
    locale: 'pt-BR',
    title: "O pescoço também envelhece: bandas, papada e flacidez",
    subtitle: "A importância de tratar a musculatura e a gordura profunda no rejuvenescimento do pescoço.",
    metaDescription: "Entenda por que o pescoço envelhece e como tratar as bandas platismais, a papada e a flacidez profunda com a técnica Hamaca Lift em Bogotá.",
    category: "Lifting Hamaca",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "O envelhecimento do pescoço pode combinar flacidez da pele, bandas do platisma e acúmulo de gordura submentoniana e subplatismal. Para obter um contorno natural, o tratamento pode incluir a suspensão das estruturas profundas com técnicas como o Hamaca Lift, em vez de apenas tracionar a pele.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "EnvejecimientoCuelloPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "O que são as bandas platismais?",
        answer: "São faixas musculares verticais associadas à flacidez e à hiperatividade da borda anterior do músculo platisma."
      },
      {
        question: "Como é tratado o excesso de gordura profunda abaixo do queixo?",
        answer: "Pode-se dissecar o plano subplatismal para remover ou reposicionar a gordura profunda, em combinação com a platismoplastia."
      }
    ]
  },
  {
    slug: "lifting-facial-despues-rellenos-complicaciones",
    locale: 'pt-BR',
    title: "Lifting facial após preenchimento com ácido hialurônico",
    subtitle: "Complicações e aspectos técnicos do lifting de plano profundo após preenchimentos prévios.",
    metaDescription: "É seguro fazer lifting facial após o uso de ácido hialurônico? Conheça os possíveis efeitos sobre os planos anatômicos e o uso de hialuronidase em Bogotá.",
    category: "Lifting Hamaca",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "Fazer um lifting facial após o uso de ácido hialurônico pode trazer desafios técnicos, como fibrose, migração do produto e alteração dos planos anatômicos. Em alguns casos, recomenda-se aplicar hialuronidase semanas antes da cirurgia para dissolver o preenchimento e facilitar uma dissecção segura.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "LiftingDespuesRellenosPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "É possível fazer lifting quando há preenchimento?",
        answer: "Sim, mas pode ser necessário dissolver previamente o ácido hialurônico com hialuronidase e ter cuidado especial com a fibrose durante a cirurgia."
      },
      {
        question: "Quanto tempo antes da cirurgia devo dissolver os preenchedores?",
        answer: "Pode-se recomendar a aplicação de hialuronidase de duas a quatro semanas antes do lifting, para reduzir o inchaço e regularizar os tecidos."
      }
    ]
  },
  {
    slug: "lifting-facial-despues-hilos-tensores-fibrosis",
    locale: 'pt-BR',
    title: "Lifting facial após fios tensores",
    subtitle: "Como a fibrose e os fragmentos de fios podem afetar o plano cirúrgico e a recuperação.",
    metaDescription: "Saiba como tratar complicações de fios tensores antes de fazer lifting facial em Bogotá e como a fibrose é contornada em plano profundo.",
    category: "Lifting Hamaca",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "O lifting facial após fios tensores é tecnicamente mais complexo devido à fibrose, às reações ao material estranho e aos fragmentos retidos que podem apagar os planos anatômicos. É necessária uma dissecção cuidadosa em plano profundo para reposicionar o SMAS sem lesar estruturas faciais.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "LiftingDespuesHilosPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "Os fios tensores dificultam um lifting posterior?",
        answer: "Sim. A fibrose causada pelos fios pode apagar os planos de dissecção e aumentar a aderência do SMAS à pele."
      },
      {
        question: "É possível remover os fios durante a cirurgia?",
        answer: "Sim. O cirurgião pode remover com cuidado os fragmentos visíveis e acessíveis durante a dissecção em plano profundo."
      }
    ]
  },
  {
    slug: "lifting-facial-hombres-cicatriz-patilla",
    locale: 'pt-BR',
    title: "Lifting facial em homens: considerações especiais",
    subtitle: "Como planejar as cicatrizes, preservar a têmpora e reduzir o risco de hematoma no rosto masculino.",
    metaDescription: "Guia sobre lifting facial masculino em Bogotá: conheça o planejamento das cicatrizes na têmpora, os cuidados com a barba e a prevenção de hematomas.",
    category: "Lifting Hamaca",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "O lifting facial masculino exige cuidados anatômicos específicos, como evitar cicatrizes atrás do trago para impedir o deslocamento de pelos da barba para o ouvido, preservar a posição da têmpora e realizar hemostasia cuidadosa devido ao maior risco de hematoma em homens.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "LiftingHombresPostPtBr",
    featuredImage: "/images/blog/lifting-facial.jpg",
    faqs: [
      {
        question: "Como ficam as cicatrizes do lifting em homens?",
        answer: "Elas são planejadas na região pré-auricular, acompanhando as dobras naturais e contornando a têmpora para evitar deformar a linha do cabelo ou da barba."
      },
      {
        question: "Por que os homens têm mais sangramento nessa cirurgia?",
        answer: "A pele masculina é mais espessa e tem maior vascularização para nutrir os folículos da barba, o que pode aumentar o risco de hematoma."
      }
    ]
  },
  {
    slug: "envejecimiento-ojos-mirada-cansada",
    locale: 'pt-BR',
    title: "O envelhecimento dos olhos começa antes do que você imagina",
    subtitle: "A ciência por trás do olhar cansado, da perda de volume ao redor dos olhos e das rugas dinâmicas.",
    metaDescription: "Entenda como o olhar envelhece precocemente. Conheça as causas do aspecto cansado, das rugas dinâmicas e as diferenças entre ptose e dermatocálase em Bogotá.",
    category: "Blefaroplastia",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "O envelhecimento ao redor dos olhos pode começar precocemente com a atrofia da gordura e a perda de volume periorbital. Diferenciar dermatocálase (excesso de pele) de ptose (fraqueza do músculo elevador) é importante para escolher o tratamento adequado, em vez de apenas remover pele.",
    relatedProcedure: "/procedimientos/blefaroplastia",
    cluster: "blefaroplastia",
    componentName: "EnvejecimientoOjosPostPtBr",
    featuredImage: "/images/blog/blefaroplastia.jpg",
    faqs: [
      {
        question: "Por que o olhar pode parecer cansado desde cedo?",
        answer: "Isso pode ocorrer principalmente pela reabsorção óssea da órbita e pela atrofia da gordura periorbital, que formam sulcos e sombras escuras."
      },
      {
        question: "Qual é a diferença entre ptose e dermatocálase?",
        answer: "Dermatocálase é o excesso de pele flácida na pálpebra; ptose é a queda da pálpebra causada pela fraqueza muscular."
      }
    ]
  },
  {
    slug: "quitar-piel-parpados-error-blefaroplastia",
    locale: 'pt-BR',
    title: "Por que remover pele nem sempre rejuvenesce o olhar",
    subtitle: "Os riscos da ressecção excessiva e a importância da blefaroplastia com preservação.",
    metaDescription: "Entenda por que remover pele demais das pálpebras pode ser um erro na blefaroplastia tradicional e saiba por que preservar o volume é importante em Bogotá.",
    category: "Blefaroplastia",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "A blefaroplastia clássica muitas vezes removia pele e gordura em excesso, o que podia causar olho seco, exposição da esclera ou um olhar assustado. A abordagem moderna busca preservar e redistribuir os tecidos para manter o formato natural dos olhos.",
    relatedProcedure: "/procedimientos/blefaroplastia",
    cluster: "blefaroplastia",
    componentName: "QuitarPielParpadosPostPtBr",
    featuredImage: "/images/blog/blefaroplastia.jpg",
    faqs: [
      {
        question: "O que acontece se muita pele for removida na blefaroplastia?",
        answer: "Isso pode causar lagoftalmo (dificuldade para fechar o olho), ectrópio (eversão da pálpebra inferior) e ressecamento ocular intenso."
      },
      {
        question: "Como evitar que os olhos fiquem arredondados após a cirurgia?",
        answer: "Pode-se recorrer à cantopexia para dar sustentação à pálpebra inferior e reposicionar a gordura, em vez de removê-la indiscriminadamente."
      }
    ]
  },
  {
    slug: "conservar-grasa-parpados-ojo-hundido",
    locale: 'pt-BR',
    title: "A importância de preservar a gordura na blefaroplastia",
    subtitle: "Como evitar olhos fundos e esqueletizados por meio da preservação e transposição da gordura orbital.",
    metaDescription: "Saiba por que a blefaroplastia moderna preserva a gordura das pálpebras, ajudando a evitar olhos fundos ou esqueletizados e a tratar olheiras profundas em Bogotá.",
    category: "Blefaroplastia",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "A blefaroplastia moderna prioriza preservar a gordura orbital, em vez de removê-la. Isso evita olhos fundos ou esqueletizados e permite deslocar a gordura da pálpebra para preencher permanentemente a olheira e o sulco lacrimal.",
    relatedProcedure: "/procedimientos/blefaroplastia",
    cluster: "blefaroplastia",
    componentName: "ConservarGrasaParpadosPostPtBr",
    featuredImage: "/images/blog/blefaroplastia.jpg",
    faqs: [
      {
        question: "Por que não se deve remover toda a gordura das pálpebras?",
        answer: "Porque o rosto perde gordura naturalmente com o envelhecimento. Removê-la cirurgicamente pode deixar a órbita vazia, escura e com aspecto envelhecido."
      },
      {
        question: "Como o sulco lacrimal profundo é tratado na cirurgia?",
        answer: "O ligamento de retenção suborbicular pode ser liberado, e a gordura excedente da pálpebra pode ser deslocada para preencher essa região."
      }
    ]
  },
  {
    slug: "blefaroplastia-deep-plane-grasa-orbital",
    locale: 'pt-BR',
    title: "Blefaroplastia Deep Plane: reposicionamento da gordura orbital",
    subtitle: "Dissecção submuscular e transposição suborbicular para um rejuvenescimento avançado do olhar.",
    metaDescription: "Entenda a blefaroplastia Deep Plane, ou de plano profundo, e como reposicionar a gordura abaixo do músculo orbicular para preencher olheiras em Bogotá.",
    category: "Blefaroplastia",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "A blefaroplastia Deep Plane acessa o plano submuscular, abaixo do músculo orbicular. Isso facilita a liberação dos ligamentos de retenção da pálpebra inferior e a transposição da gordura para o plano suborbicular, criando uma transição mais suave para a maçã do rosto.",
    relatedProcedure: "/procedimientos/blefaroplastia",
    cluster: "blefaroplastia",
    componentName: "BlefaroplastiaDeepPlanePostPtBr",
    featuredImage: "/images/blog/blefaroplastia.jpg",
    faqs: [
      {
        question: "Quais são as vantagens da abordagem submuscular, ou Deep Plane?",
        answer: "Ela preserva o tônus do músculo orbicular e permite acesso direto aos ligamentos e à gordura sem tracionar a pele."
      },
      {
        question: "O que são os ligamentos de retenção da pálpebra?",
        answer: "São pontos de fixação fibrosos que conectam a pele e o músculo à borda óssea da órbita e contribuem para a depressão da olheira."
      }
    ]
  },
  {
    slug: "lipofilling-periocular-grasa-ojos",
    locale: 'pt-BR',
    title: "Lipofilling periocular: restaurando o volume ao redor dos olhos",
    subtitle: "Rejuvenescimento celular da olhar por meio de microinjertos gordurosos e nanofat.",
    metaDescription: "Saiba como o lipofilling periocular pode restaurar o volume ao redor dos olhos e tratar olheiras. Conheça as técnicas microfat e nanofat em Bogotá.",
    category: "Blefaroplastia",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "O lipofilling periocular consiste em injetar microenxertos de gordura purificada do próprio paciente na região suborbital para restaurar o volume perdido. O procedimento pode ser complementado com nanofat, gordura emulsionada rica em células-tronco, para melhorar a qualidade da pele.",
    relatedProcedure: "/procedimientos/lipofilling-celulas-madre",
    cluster: "celulas",
    componentName: "LipofillingPeriocularPostPtBr",
    featuredImage: "/images/blog/inyectables.jpg",
    faqs: [
      {
        question: "Qual é a diferença entre microfat e nanofat?",
        answer: "O microfat preenche sulcos periorbitais profundos e oferece sustentação estrutural. O nanofat é aplicado superficialmente, é rico em células-tronco e busca melhorar a qualidade e o tom da pele sem acrescentar volume."
      },
      {
        question: "A gordura injetada nas pálpebras é reabsorvida?",
        answer: "Uma parte (aproximadamente 30% a 40%) pode ser reabsorvida nas primeiras semanas. A gordura que sobrevive e recebe irrigação sanguínea permanece de forma duradoura."
      }
    ]
  },
  {
    slug: "resultados-naturales-blefaroplastia-evitar-mirada-operada",
    locale: 'pt-BR',
    title: "Resultados naturais na blefaroplastia: como evitar olhos arredondados",
    subtitle: "Como prevenir o olhar assustado e o ectrópio com suporte cantal e vetores oblíquos.",
    metaDescription: "Saiba como evitar um olhar operado ou olhos arredondados após a blefaroplastia inferior e entenda a importância da cantopexia em Bogotá.",
    category: "Blefaroplastia",
    date: "2026-07-06",
    readingTime: "6 min",
    quickAnswer: "O aspecto arredondado ou assustado após a blefaroplastia pode ser evitado com ressecção conservadora da pele e suspensão do tendão cantal externo por meio da cantopexia. Isso dá sustentação à pálpebra inferior, ajuda a prevenir o ectrópio e preserva o formato amendoado dos olhos.",
    relatedProcedure: "/procedimientos/blefaroplastia",
    cluster: "blefaroplastia",
    componentName: "ResultadosNaturalesBlefaroPostPtBr",
    featuredImage: "/images/blog/blefaroplastia.jpg",
    faqs: [
      {
        question: "O que é e como ocorre o ectrópio?",
        answer: "É a eversão da pálpebra inferior, que expõe a conjuntiva. Pode ocorrer após a remoção excessiva de pele ou por falta de sustentação lateral da pálpebra."
      },
      {
        question: "Qual é a diferença entre cantopexia e cantoplastia?",
        answer: "A cantopexia reforça e eleva o tendão cantal sem seccioná-lo. A cantoplastia envolve seccionar e encurtar o tendão e pode ser indicada para flacidez acentuada."
      }
    ]
  },
  {
    slug: "rinoplastia-8-meses-postoperatorio-evolucion",
    locale: 'pt-BR',
    title: "Rinoplastia aos oito meses: inchaço, mudanças na ponta e evolução",
    subtitle: "Guia médica sobre o que esperar no oitavo mês de recuperação e por que a paciência é importante após a cirurgia do nariz.",
    metaDescription: "Como evolui a rinoplastia aos oito meses? Conheça o estado da ponta nasal, o inchaço residual e os cuidados com o Dr. Andrés Pérez Nieto em Bogotá.",
    category: "Rinoplastia",
    date: "2026-09-02",
    readingTime: "6 min",
    quickAnswer: "Aos oito meses da rinoplastia, cerca de 80% a 85% do inchaço já diminuiu. O dorso está mais definido, mas a ponta nasal ainda pode apresentar edema e rigidez, que levam de 12 a 18 meses para desaparecer por completo, especialmente em pessoas com pele espessa.",
    relatedProcedure: "/procedimientos/rinoplastia",
    cluster: "rinoplastia",
    componentName: "Rinoplastia8MesesPostPtBr",
    featuredImage: "/images/blog/rinoplastia-8-meses.jpg",
    faqs: [
      {
        question: "É normal que a ponta da nariz siga dura aos 8 meses?",
        answer: "Sim, é completamente normal. A rigidez está relacionada aos enxertos de cartilagem de sustentação e à fibrose biológica, que é reabsorvida lentamente ao longo de cerca de um ano e meio."
      },
      {
        question: "É possível fazer uma revisão nasal aos oito meses?",
        answer: "Em geral, recomenda-se aguardar pelo menos 12 a 14 meses para que os tecidos e as cicatrizes estejam estabilizados antes de considerar uma cirurgia de revisão."
      }
    ]
  },
  {
    slug: "blefaroplastia-bogota-guia-completa-tecnicas",
    locale: 'pt-BR',
    title: "Blefaroplastia em Bogotá: guia médica para escolher a técnica adequada",
    subtitle: "Conheça as diferenças entre as abordagens superior, inferior e transconjuntival e a preservação das bolsas para um olhar natural.",
    metaDescription: "Guia de blefaroplastia em Bogotá com o Dr. Andrés Pérez Nieto: compare as técnicas superior, inferior e transconjuntival para rejuvenescer o olhar no Santa Ana Medical Center.",
    category: "Blefaroplastia",
    date: "2026-09-04",
    readingTime: "7 min",
    quickAnswer: "A blefaroplastia em Bogotá deve ser escolhida de acordo com as características de cada paciente. A técnica superior remove o excesso de pele que pesa sobre os cílios, enquanto a inferior reposiciona as bolsas de gordura em direção às olheiras para evitar olhos fundos.",
    relatedProcedure: "/procedimientos/blefaroplastia",
    cluster: "blefaroplastia",
    componentName: "BlefaroplastiaBogotaGuiaPostPtBr",
    featuredImage: "/images/blog/blefaroplastia-bogota-guia.jpg",
    faqs: [
      {
        question: "Quanto tempo dura a recuperação de uma blefaroplastia em Bogotá?",
        answer: "A recuperação inicial dura de sete a dez dias, período para retomar o trabalho e a vida social. Os pontos finos costumam ser retirados no quinto dia."
      },
      {
        question: "Como evitar o efeito de olho arredondado após a cirurgia das pálpebras?",
        answer: "Pode-se associar a cantopexia para suspender o tendão lateral da pálpebra e evitar a retirada excessiva de pele, preservando o formato amendoado dos olhos."
      }
    ]
  },
  {
    slug: "retiro-implantes-mamarios-bogota-explantacion",
    locale: 'pt-BR',
    title: "Remoção de implantes mamários em Bogotá: por que cada vez mais mulheres escolhem a explantação",
    subtitle: "Entenda as causas médicas, a ruptura silenciosa, a contratura e o desejo de retornar a um contorno natural.",
    metaDescription: "Conheça a remoção de implantes mamários em Bogotá, as técnicas de capsulectomia e as opções de reconstrução com o Dr. Andrés Pérez Nieto.",
    category: "Explantação mamária",
    date: "2026-09-07",
    readingTime: "7 min",
    quickAnswer: "A remoção de implantes mamários em Bogotá pode ser realizada em casos de contratura capsular, ruptura da prótese, sintomas inflamatórios ou decisão de voltar a um busto natural. O procedimento inclui capsulectomia completa e mastopexia para remodelar a mama.",
    relatedProcedure: "/procedimientos/explantacion-mamaria",
    cluster: "explantacion-mamaria",
    componentName: "RetiroImplantesBogotaPostPtBr",
    featuredImage: "/images/blog/retiro-implantes-bogota.jpg",
    faqs: [
      {
        question: "O que acontece com a pele da mama após a remoção das próteses?",
        answer: "A pele se adapta por retração natural e pode ser remodelada com mastopexia, utilizando os próprios tecidos glandulares da paciente."
      },
      {
        question: "É obrigatório remover a cápsula ao redor do implante?",
        answer: "Sim. A retirada da cápsula (capsulectomia total ou em bloco) previne seromas e inflamação crônica e garante a saúde do tecido mamário."
      }
    ]
  },
  {
    slug: "lifting-facial-colombia-deep-plane-bogota",
    locale: 'pt-BR',
    title: "Lifting facial na Colômbia: por que Bogotá é referência em Deep Plane",
    subtitle: "Pacientes dos Estados Unidos, Canadá e da América Latina escolhem Bogotá para rejuvenescimento facial profundo com a técnica Hamaca.",
    metaDescription: "Por que Bogotá é referência em lifting facial Deep Plane? Conheça a técnica Hamaca do Dr. Andrés Pérez Nieto no Santa Ana Medical Center.",
    category: "Lifting Hamaca",
    date: "2026-09-09",
    readingTime: "8 min",
    quickAnswer: "A Colômbia e, especialmente, Bogotá tornaram-se destinos importantes para o lifting facial Deep Plane graças a cirurgiões plásticos com formação avançada, tecnologia hospitalar acreditada e custos entre 60% e 70% menores do que na América do Norte.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "LiftingFacialColombiaPostPtBr",
    featuredImage: "/images/blog/lifting-facial-colombia.jpg",
    faqs: [
      {
        question: "Por que pacientes viajam a Bogotá para fazer lifting facial?",
        answer: "Eles buscam a experiência do Dr. Andrés Pérez Nieto, a técnica Deep Plane Hamaca e instituições de alto padrão como o Santa Ana Medical Center."
      },
      {
        question: "Quanto tempo o paciente estrangeiro deve permanecer em Bogotá?",
        answer: "Em geral, recomenda-se uma permanência de 12 a 14 dias para avaliação pré-operatória, cirurgia, remoção de pontos e liberação médica para viajar."
      }
    ]
  },
  {
    slug: "pexia-de-senos-levantamiento-sin-protesis",
    locale: 'pt-BR',
    title: "Lifting de mama: como recuperar a firmeza, a altura e a projeção sem implantes",
    subtitle: "A mastopexia autóloga transforma o tecido mamário caído em um busto cheio, firme e jovial usando a própria anatomia.",
    metaDescription: "Mamas caídas após a amamentação ou a perda de peso? Saiba como o lifting de mama sem próteses pode remodelá-las em Bogotá com o Dr. Andrés Pérez Nieto.",
    category: "Explantação mamária",
    date: "2026-09-12",
    readingTime: "6 min",
    quickAnswer: "O lifting de mama (mastopexia) sem próteses eleva as mamas com ptose e remove o excesso de pele, redistribuindo o próprio tecido glandular para restaurar o contorno do colo.",
    relatedProcedure: "/procedimientos/pexia",
    cluster: "explantacion-mamaria",
    componentName: "PexiaDeSenosPostPtBr",
    featuredImage: "/images/blog/pexia-de-senos.jpg",
    faqs: [
      {
        question: "É possível obter um bom contorno do colo com lifting sem próteses?",
        answer: "Sim. Algumas técnicas de retalho autoprotético dobram o polo inferior da glândula para preencher o polo superior do colo."
      },
      {
        question: "Como são as cicatrizes de uma mastopexia?",
        answer: "Conforme o grau de ptose, elas podem ser ao redor da aréola (periareolares), verticais ou em T invertido, e são planejadas para ficarem escondidas sob o sutiã ou o biquíni."
      }
    ]
  },
  {
    slug: "cirugias-de-rejuvenecimiento-facial-guia-edad",
    locale: 'pt-BR',
    title: "Cirurgias de rejuvenescimento facial: qual procedimento é indicado para cada idade?",
    subtitle: "Aos 40, 50 e 60 anos: saiba como escolher entre blefaroplastia, lifting cervical, lipofilling e Deep Plane sem excessos.",
    metaDescription: "Qual cirurgia facial pode ser indicada para você? Conheça os procedimentos considerados aos 40, 50 e 60 anos ou mais com o Dr. Andrés Pérez Nieto, em Bogotá.",
    category: "Lifting Hamaca",
    date: "2026-09-15",
    readingTime: "7 min",
    quickAnswer: "O rejuvenescimento facial depende mais do grau de envelhecimento anatômico do que da idade cronológica. Por volta dos 40 anos, podem ser considerados procedimentos nas pálpebras e microenxertos de gordura; aos 50, lifting cervical e mandibular; e, a partir dos 60, Deep Plane com reposicionamento do SMAS.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "CirugiasRejuvenecimientoFacialPostPtBr",
    featuredImage: "/images/blog/cirugias-rejuvenecimiento-facial.jpg",
    faqs: [
      {
        question: "Com que idade é indicado fazer o primeiro lifting facial?",
        answer: "A idade mais comum varia entre 45 e 55 anos, quando os ligamentos começam a ceder, mas a pele ainda pode manter boa elasticidade."
      },
      {
        question: "Podem-se realizar varios procedimentos faciais na mesma cirurgia?",
        answer: "Sim. Combinar o lifting do terço médio e do pescoço com blefaroplastia e lipofilling pode proporcionar um resultado global harmonioso em um único período de recuperação."
      }
    ]
  },
  {
    slug: "que-es-el-smas-cirugia-facial-natural",
    locale: 'pt-BR',
    title: "O que é o SMAS e por que ele é essencial para um lifting facial natural e duradouro",
    subtitle: "Conheça a camada anatômica que sustenta o rosto, como ela é reposicionada e por que a pele não deve ser tracionada.",
    metaDescription: "O que é o SMAS na cirurgia plástica facial? Conheça o sistema músculo-aponeurótico superficial e seu papel no rejuvenescimento com o Dr. Andrés Pérez Nieto.",
    category: "Lifting Hamaca",
    date: "2026-09-18",
    readingTime: "6 min",
    quickAnswer: "O SMAS (sistema músculo-aponeurótico superficial) é uma rede contínua de músculo e tecido fibroso que conecta os músculos da face à pele. Essa estrutura dá sustentação ao rosto e pode ser tensionada em um lifting para evitar tracionar a pele.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "QueEsSmasPostPtBr",
    featuredImage: "/images/blog/que-es-el-smas.jpg",
    faqs: [
      {
        question: "Por que é um erro esticar a pele em vez de trabalhar o SMAS?",
        answer: "A pele é elástica e, se for tracionada, pode ceder novamente, alargar as cicatrizes e criar um aspecto artificial de “rosto operado”."
      },
      {
        question: "Quanto tempo dura um lifting que atua sobre o SMAS?",
        answer: "Um lifting de SMAS ou Deep Plane reposiciona as estruturas profundas, e os resultados podem durar de 10 a 15 anos."
      }
    ]
  },
  {
    slug: "blefaroplastia-superior-bogota-parpados-pesados",
    locale: 'pt-BR',
    title: "Blefaroplastia superior em Bogotá: alivie pálpebras pesadas e o olhar cansado",
    subtitle: "Saiba como abrir o olhar, ampliar o campo visual e rejuvenescer a região com um procedimento ambulatorial de 45 minutos.",
    metaDescription: "Pálpebras superiores caídas e pesadas? Conheça a blefaroplastia superior em Bogotá com o Dr. Andrés Pérez Nieto: procedimento ambulatorial e resultados naturais.",
    category: "Blefaroplastia",
    date: "2026-09-20",
    readingTime: "5 min",
    quickAnswer: "A blefaroplastia superior remove o excesso de pele e gordura da pálpebra superior que causa sensação de peso e cansaço no olhar. É um procedimento ambulatorial, realizado com anestesia local em cerca de 45 minutos, e a recuperação inicial costuma levar cinco dias.",
    relatedProcedure: "/procedimientos/blefaroplastia",
    cluster: "blefaroplastia",
    componentName: "BlefaroplastiaSuperiorBogotaPostPtBr",
    featuredImage: "/images/blog/blefaroplastia-superior-bogota.jpg",
    faqs: [
      {
        question: "A cicatriz da blefaroplastia superior é visível?",
        answer: "Não. A incisão fica escondida na dobra natural da pálpebra e costuma se tornar pouco perceptível após algumas semanas."
      },
      {
        question: "A blefaroplastia superior melhora a visión?",
        answer: "Sim, quando a pele caída cobre a margem dos cílios (pseudoptose mecânica), sua remoção pode liberar o campo visual periférico superior."
      }
    ]
  },
  {
    slug: "otoplastia-bogota-cirugia-orejas-aladas",
    locale: 'pt-BR',
    title: "Otoplastia em Bogotá: correção de orelhas proeminentes ou em abano",
    subtitle: "Harmonia facial, cicatriz discreta e recuperação para crianças, jovens e adultos com o Dr. Andrés Pérez Nieto.",
    metaDescription: "Orelhas proeminentes ou em abano? Conheça a otoplastia em Bogotá com o Dr. Andrés Pérez Nieto, cirurgia corretiva com cicatriz escondida no Santa Ana Medical Center.",
    category: "Lifting Hamaca",
    date: "2026-09-23",
    readingTime: "6 min",
    quickAnswer: "A otoplastia reposiciona orelhas proeminentes ou “em abano”, dobrando a cartilagem da anti-hélice e reduzindo a concha auricular para aproximá-las da cabeça. As cicatrizes ficam atrás da orelha.",
    relatedProcedure: "/procedimientos/otoplastia",
    cluster: "procedimientos-faciales",
    componentName: "OtoplastiaBogotaPostPtBr",
    featuredImage: "/images/blog/otoplastia-bogota.jpg",
    faqs: [
      {
        question: "A partir de que idade é possível fazer uma otoplastia?",
        answer: "O procedimento pode ser realizado a partir dos seis ou sete anos, quando a cartilagem da orelha já completou mais de 90% do crescimento."
      },
      {
        question: "As orelhas podem voltar a se afastar após a cirurgia?",
        answer: "Não. A cartilagem é enfraquecida e fixada com pontos permanentes não absorvíveis, o que mantém a nova posição por toda a vida."
      }
    ]
  },
  {
    slug: "pexia-mamaria-bogota-tecnicas-mastopexia",
    locale: 'pt-BR',
    title: "Lifting de mama em Bogotá: técnicas de mastopexia com e sem próteses",
    subtitle: "Conheça os padrões de incisão, a redistribuição glandular e os critérios para escolher a técnica adequada à anatomia mamária.",
    metaDescription: "Está pensando em fazer um lifting de mama em Bogotá? Compare as técnicas de mastopexia com ou sem implantes e conheça os resultados com o Dr. Andrés Pérez Nieto.",
    category: "Explantação mamária",
    date: "2026-09-25",
    readingTime: "7 min",
    quickAnswer: "O lifting de mama em Bogotá é planejado conforme o grau de flacidez e o volume existente. Quando há tecido glandular suficiente, pode ser feita mastopexia autóloga sem implantes; em mamas atróficas ou com pouco volume, podem ser associadas próteses de perfil moderado.",
    relatedProcedure: "/procedimientos/pexia",
    cluster: "explantacion-mamaria",
    componentName: "PexiaMamariaBogotaPostPtBr",
    featuredImage: "/images/blog/pexia-mamaria-bogota.jpg",
    faqs: [
      {
        question: "Quando é necessário colocar próteses em um lifting de mama?",
        answer: "O implante pode ser recomendado quando há pouco tecido glandular próprio e se deseja aumentar a projeção e o volume do polo superior."
      },
      {
        question: "É possível amamentar após uma mastopexia?",
        answer: "Na maioria dos casos, sim, desde que sejam preservados o pedículo vascular e os ductos lactíferos em direção ao mamilo."
      }
    ]
  },
  {
    slug: "cirugia-de-nariz-bogota-rinoplastia-moderna",
    locale: 'pt-BR',
    title: "Cirurgia do nariz em Bogotá: mitos, verdades e avanços da rinoplastia moderna",
    subtitle: "Preservação dorsal, ultrassom e função respiratória: como buscar um nariz harmonioso que respire bem.",
    metaDescription: "Conheça as técnicas de rinoplastia estrutural e de preservação com o Dr. Andrés Pérez Nieto no Santa Ana Medical Center, em Bogotá.",
    category: "Rinoplastia",
    date: "2026-09-28",
    readingTime: "7 min",
    quickAnswer: "A rinoplastia moderna em Bogotá busca combinar a harmonia estética do perfil com a preservação ou melhora da respiração (septoplastia funcional), utilizando técnicas de preservação que evitam fraturar o dorso e ajudam a prevenir um aspecto artificial ou colapsado.",
    relatedProcedure: "/procedimientos/rinoplastia",
    cluster: "rinoplastia",
    componentName: "CirugiaNarizBogotaPostPtBr",
    featuredImage: "/images/blog/cirugia-nariz-bogota.jpg",
    faqs: [
      {
        question: "São colocados tampões nasais incômodos após a cirurgia?",
        answer: "Não. Na técnica moderna, são usadas talas internas de silicone perfuradas, em vez de tampões, permitindo respirar desde o primeiro dia."
      },
      {
        question: "É possível corrigir o desvio de septo na mesma cirurgia?",
        answer: "Sim. A rinoseptoplastia pode alinhar o septo desviado e reduzir os cornetos hipertrofiados, ao mesmo tempo que remodela a estrutura nasal."
      }
    ]
  },
  {
    slug: "deep-plane-facelift-colombia-dr-andres-perez",
    locale: 'pt-BR',
    title: "Deep Plane Facelift na Colômbia: técnica explicada pelo Dr. Andrés Pérez Nieto",
    subtitle: "Conheça o plano profundo sub-SMAS, a liberação dos ligamentos e o reposicionamento mandibular no Santa Ana Medical Center.",
    metaDescription: "Conheça o Deep Plane Facelift na Colômbia com o Dr. Andrés Pérez Nieto: anatomia sub-SMAS, técnica Hamaca e rejuvenescimento facial em Bogotá.",
    category: "Lifting Hamaca",
    date: "2026-09-30",
    readingTime: "8 min",
    quickAnswer: "O Deep Plane Facelift atua abaixo do SMAS para liberar os ligamentos zigomáticos e massetéricos e reposicionar as maçãs do rosto e a mandíbula sem tracionar a pele. Os resultados podem durar até 15 anos.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "DeepPlaneColombiaPostPtBr",
    featuredImage: "/images/blog/deep-plane-colombia.jpg",
    faqs: [
      {
        question: "Qual é a diferença entre um lifting tradicional e o Deep Plane?",
        answer: "O lifting tradicional separa a pele do músculo e traciona a derme; o Deep Plane atua abaixo do músculo e eleva os tecidos profundos em bloco, sem tensionar a pele."
      },
      {
        question: "O Deep Plane deixa cicatrizes visíveis?",
        answer: "Não. Como a pele não é tracionada, as incisões podem ser fechadas sem tensão e posicionadas no contorno da orelha, onde tendem a ficar pouco perceptíveis."
      }
    ]
  },
  {
    slug: "explantacion-de-senos-bogota-sindrome-asia",
    locale: 'pt-BR',
    title: "Explantação de seios em Bogotá: diagnóstico e manejo integral da síndrome ASIA",
    subtitle: "Sintomas autoimunes, exames diagnósticos, capsulectomia em bloco e recuperação da qualidade de vida.",
    metaDescription: "Tem sintomas da síndrome ASIA ou fadiga crônica por próteses mamárias? Conheça o protocolo de explantação em Bogotá com o Dr. Andrés Pérez Nieto.",
    category: "Explantação mamária",
    date: "2026-10-02",
    readingTime: "8 min",
    quickAnswer: "A síndrome ASIA é uma síndrome autoimune induzida por adjuvantes, associada à resposta inflamatória aos implantes. A explantação com capsulectomia total ou En Bloc pode aliviar os sintomas em muitas pacientes.",
    relatedProcedure: "/procedimientos/explantacion-mamaria",
    cluster: "explantacion-mamaria",
    componentName: "ExplantacionSenosAsiaPostPtBr",
    featuredImage: "/images/blog/explantacion-senos-asia.jpg",
    faqs: [
      {
        question: "Quais são os sintomas mais comuns da síndrome ASIA?",
        answer: "Os sinais incluem fadiga crônica inexplicável, dor muscular ou articular, queda de cabelo, dificuldade de concentração, alterações da tireoide e alergias cutâneas."
      },
      {
        question: "O que é a capsulectomia En Bloc?",
        answer: "É uma técnica que remove o implante e a cápsula cicatricial juntos, em uma única peça fechada, impedindo o contato da silicona ou dos fluidos internos com tecidos saudáveis."
      }
    ]
  },
  {
    slug: "blefaroplastia-transconjuntival-sin-cicatriz-bolsas",
    locale: 'pt-BR',
    title: "Blefaroplastia transconjuntival: como remover bolsas sem cicatriz visível na pele",
    subtitle: "A abordagem pela parte interna da pálpebra preserva o músculo orbicular e reduz o risco de ectrópio.",
    metaDescription: "Bolsas nos olhos sem excesso de pele? Conheça a blefaroplastia transconjuntival em Bogotá com o Dr. Andrés Pérez Nieto, sem cortes externos nem cicatrizes na pele.",
    category: "Blefaroplastia",
    date: "2026-10-05",
    readingTime: "6 min",
    quickAnswer: "A blefaroplastia transconjuntival acessa as bolsas de gordura da pálpebra inferior pela parte interna da conjuntiva. Não exige cortes externos na pele e não deixa cicatriz visível na superfície.",
    relatedProcedure: "/procedimientos/blefaroplastia",
    cluster: "blefaroplastia",
    componentName: "BlefaroplastiaTransconjuntivalPostPtBr",
    featuredImage: "/images/blog/blefaroplastia-transconjuntival.jpg",
    faqs: [
      {
        question: "Quem é candidato à blefaroplastia transconjuntival?",
        answer: "Pessoas jovens ou maduras com bolsas de gordura proeminentes abaixo dos olhos, mas com pele firme e elástica, sem excesso cutâneo acentuado."
      },
      {
        question: "É possível reposicionar as bolsas de gordura pela via transconjuntival?",
        answer: "Sim. A gordura pode ser liberada e deslocada em direção ao sulco lacrimal para preencher a olheira profunda, abaixo da borda óssea da órbita."
      }
    ]
  },
  {
    slug: "postoperatorio-rinoplastia-mes-a-mes-guia-completa",
    locale: 'pt-BR',
    title: "Pós-operatório de rinoplastia mês a mês: o que esperar da primeira semana ao primeiro ano",
    subtitle: "Um guia da evolução biológica: inchaço, retração da pele, sensibilidade e cuidados em cada fase.",
    metaDescription: "Fez ou está planejando uma rinoplastia? Acompanhe a evolução mês a mês com o Dr. Andrés Pérez Nieto em Bogotá e conheça os prazos e cuidados.",
    category: "Rinoplastia",
    date: "2026-10-07",
    readingTime: "8 min",
    quickAnswer: "A recuperação da rinoplastia é um processo biológico de um ano: a tala é retirada no sétimo dia, quando cerca de 60% do inchaço já diminuiu; no primeiro mês, o perfil começa a aparecer; aos seis meses, o dorso fica mais definido; e entre 12 e 18 meses a ponta alcança sua definição máxima.",
    relatedProcedure: "/procedimientos/rinoplastia",
    cluster: "rinoplastia",
    componentName: "PostoperatorioRinoplastiaMesAMesPostPtBr",
    featuredImage: "/images/blog/postoperatorio-rinoplastia-mes-a-mes.jpg",
    faqs: [
      {
        question: "Quando é possível fazer exercícios intensos após a rinoplastia?",
        answer: "Caminhadas leves podem ser retomadas por volta do décimo dia; exercícios cardiovasculares moderados, após quatro semanas; e esportes de contato ou levantamento de peso, após dois meses."
      },
      {
        question: "Por que o nariz fica mais inchado pela manhã?",
        answer: "A posição horizontal durante o sono pode favorecer o acúmulo de líquido linfático nos tecidos moles do rosto e na ponta nasal."
      }
    ]
  },
  {
    slug: "lifting-cuello-papada-platismoplastia-bogota",
    locale: 'pt-BR',
    title: "Lifting de pescoço e papada: platismoplastia e redefinição do ângulo mandibular",
    subtitle: "Bandas platismais, gordura subplatismal e flacidez cervical exigem tratamento cirúrgico preciso.",
    metaDescription: "Tem papada persistente ou bandas no pescoço? Conheça o lifting de pescoço e a platismoplastia em Bogotá com o Dr. Andrés Pérez Nieto.",
    category: "Lifting Hamaca",
    date: "2026-10-09",
    readingTime: "7 min",
    quickAnswer: "No lifting cervical com platismoplastia, as bordas do músculo platisma são aproximadas na linha média, criando uma estrutura interna de sustentação. A gordura profunda pode ser removida e os tecidos reposicionados lateralmente para redefinir o ângulo entre o pescoço e a mandíbula, sem aspecto excessivamente esticado.",
    relatedProcedure: "/procedimientos/lifting-en-hamaca-de-mejilla-y-cuello",
    cluster: "lifting-facial",
    componentName: "LiftingCuelloPapadaPostPtBr",
    featuredImage: "/images/blog/lifting-cuello-papada.jpg",
    faqs: [
      {
        question: "Por que a simples lipoaspiração da papada pode não ser suficiente em adultos?",
        answer: "A lipoaspiração remove apenas a gordura superficial. Quando há bandas musculares abertas ou gordura profunda abaixo do platisma, pode ser necessária uma platismoplastia direta."
      },
      {
        question: "Onde ficam as cicatrizes de um lifting de pescoço?",
        answer: "Há uma pequena incisão quase imperceptível sob o queixo, no sulco submentoniano, além de extensões ocultas atrás das orelhas e na linha do cabelo."
      }
    ]
  },
  {
    slug: "cuanto-cuesta-retirar-implantes-senos-colombia",
    locale: 'pt-BR',
    title: "Quanto custa remover implantes mamários na Colômbia? Valores e custos da cirurgia",
    subtitle: "Guia de custos da explantação mamária, capsulectomia, mastopexia e segurança hospitalar em Bogotá.",
    metaDescription: "Quanto custa remover implantes mamários na Colômbia? Conheça os valores aproximados em Bogotá, o que está incluído na cirurgia e os fatores que influenciam o preço.",
    category: "Explantação mamária",
    date: "2026-10-12",
    readingTime: "6 min",
    quickAnswer: "O custo da remoção de implantes mamários na Colômbia varia de 14.000.000 a 24.000.000 COP (aproximadamente US$ 3.500 a US$ 6.000), dependendo da necessidade de capsulectomia em bloco, mastopexia reconstrutiva ou lipofilling no Santa Ana Medical Center.",
    relatedProcedure: "/procedimientos/explantacion-mamaria",
    cluster: "explantacion-mamaria",
    componentName: "CuantoCuestaRetirarImplantesPostPtBr",
    featuredImage: "/images/blog/cuanto-cuesta-retirar-implantes.jpg",
    faqs: [
      {
        question: "Por que a remoção de implantes custa mais do que um aumento mamário simples?",
        answer: "Porque pode exigir dissecção cuidadosa da cápsula aderida às costelas e remodelação complexa da glândula para deixar a mama sem próteses."
      },
      {
        question: "O que está incluído no valor total de uma explantação em Bogotá?",
        answer: "O valor inclui o uso do centro cirúrgico em uma clínica acreditada, anestesia, honorários cirúrgicos, análise da cápsula e consultas pós-operatórias."
      }
    ]
  },
  {
    slug: "lipofilling-facial-celulas-madre-rejuvenecimiento",
    locale: 'pt-BR',
    title: "Lipofilling facial com células-tronco: como restaurar o volume perdido de forma natural",
    subtitle: "Microfat, nanofat e células-tronco são usados para obter rejuvenescimento biológico e duradouro.",
    metaDescription: "Conheça o lipofilling facial enriquecido com células-tronco em Bogotá e como ele restaura volume perdido de forma natural.",
    category: "Lipofilling celular",
    date: "2026-10-14",
    readingTime: "7 min",
    quickAnswer: "O lipofilling facial retira uma pequena quantidade de gordura do próprio paciente, purifica o tecido e o injeta em camadas microscópicas. O objetivo é recuperar volume nas maçãs do rosto, olheiras e sulcos com resultados biológicos duradouros.",
    relatedProcedure: "/procedimientos/lipofilling-celulas-madre",
    cluster: "procedimientos-faciales",
    componentName: "LipofillingCelulasMadrePostPtBr",
    featuredImage: "/images/blog/lipofilling-celulas-madre.jpg",
    faqs: [
      {
        question: "O lipofilling facial é permanente ou o corpo reabsorve a gordura?",
        answer: "Cerca de 70% a 80% da gordura que recebe irrigação sanguínea nas primeiras semanas pode permanecer de forma duradoura; o restante é reabsorvido pelo organismo."
      },
      {
        question: "Qual é a diferença entre ácido hialurônico e gordura autóloga?",
        answer: "O ácido hialurônico é sintético e se degrada com o tempo. A gordura é tecido vivo próprio do paciente e contém células-tronco que podem melhorar a qualidade e a luminosidade da pele."
      }
    ]
  },
  {
    slug: "lip-lift-bogota-rejuvenecimiento-labio-superior",
    locale: 'pt-BR',
    title: "Lifting de lábio superior em Bogotá: rejuvenesça o sorriso e encurte a distância entre o nariz e o lábio",
    subtitle: "A cirurgia de encurtamento subnasal (Bullhorn) projeta o vermelhão e deixa os dentes mais visíveis ao sorrir.",
    metaDescription: "O espaço entre o nariz e o lábio superior é longo? Conheça o lifting de lábio superior em Bogotá com o Dr. Andrés Pérez Nieto e saiba mais sobre cicatriz e rejuvenescimento do sorriso.",
    category: "Lifting Hamaca",
    date: "2026-10-16",
    readingTime: "5 min",
    quickAnswer: "O lifting de lábio superior é uma cirurgia ambulatorial de cerca de 45 minutos que remove uma pequena faixa de pele abaixo da base do nariz para encurtar o lábio alongado, projetar o vermelhão e mostrar os incisivos superiores ao sorrir.",
    relatedProcedure: "/procedimientos/lip-lift",
    cluster: "procedimientos-faciales",
    componentName: "LipLiftBogotaPostPtBr",
    featuredImage: "/images/blog/lip-lift-bogota.jpg",
    faqs: [
      {
        question: "Onde fica a cicatriz do lifting de lábio superior?",
        answer: "A incisão em forma de chifre de touro (Bullhorn) fica camuflada na dobra natural abaixo das narinas e da columela."
      },
      {
        question: "O lifting de lábio superior substitui os preenchedores de ácido hialurônico?",
        answer: "Para pacientes com o lábio alongado, o lifting pode ser uma opção duradoura; o preenchimento com ácido hialurônico pode projetar o lábio para a frente e criar o aspecto conhecido como “bico de pato”."
      }
    ]
  },
  {
    slug: "cirugia-mamaria-secundaria-bogota-contractura-capsular",
    locale: 'pt-BR',
    title: "Cirurgia mamária secundária em Bogotá: correção de assimetrias e contratura capsular",
    subtitle: "Quando uma mamoplastia anterior apresenta problemas: troca de próteses, bolsos dual-plane, matrizes dérmicas e revisão estética.",
    metaDescription: "Dor, assimetria ou implantes endurecidos após uma mamoplastia? Conheça a cirurgia mamária secundária em Bogotá com o Dr. Andrés Pérez Nieto.",
    category: "Explantação mamária",
    date: "2026-10-19",
    readingTime: "8 min",
    quickAnswer: "A cirurgia mamária secundária trata complicações de operações anteriores, como contratura capsular dolorosa (Baker III/IV), rippling, mau posicionamento ou assimetrias importantes. As opções podem incluir capsulectomia, mudança do bolso para o plano retromuscular e troca ou remoção segura do implante.",
    relatedProcedure: "/procedimientos/pexia",
    cluster: "explantacion-mamaria",
    componentName: "CirugiaMamariaSecundariaPostPtBr",
    featuredImage: "/images/blog/cirugia-mamaria-secundaria.jpg",
    faqs: [
      {
        question: "O que causa a contratura capsular e como ela pode ser tratada?",
        answer: "Biofilmes bacterianos ou um sangramento prévio podem causar o espessamento da cicatriz ao redor do implante. O tratamento consiste em remover a cápsula e alterar o plano anatômico."
      },
      {
        question: "A cirurgia mamária secundária é mais complexa do que a primária?",
        answer: "Sim. Ela exige experiência cirúrgica para dissecar tecidos com cicatrizes prévias e preservar a vascularização da mama."
      }
    ]
  },
  {
    slug: "bichectomia-vs-lifting-mejillas-afinar-rostro",
    locale: 'pt-BR',
    title: "Bichectomia ou lifting das bochechas: qual procedimento afina o rosto?",
    subtitle: "Por que a remoção excessiva das bolsas de Bichat pode envelhecer o rosto e como o reposicionamento malar pode rejuvenescê-lo sem esvaziar os traços.",
    metaDescription: "Bichectomia ou lifting das bochechas? Saiba qual procedimento pode afinar o rosto sem envelhecer os traços, com o Dr. Andrés Pérez Nieto em Bogotá.",
    category: "Lifting Hamaca",
    date: "2026-10-21",
    readingTime: "6 min",
    quickAnswer: "A bichectomia remove a gordura profunda das bochechas e pode ser indicada para rostos muito redondos e jovens. Em pessoas com mais de 35 anos ou com flacidez, o lifting das bochechas eleva os tecidos sem esvaziar o rosto, ajudando a evitar o envelhecimento precoce.",
    relatedProcedure: "/procedimientos/bichectomia",
    cluster: "procedimientos-faciales",
    componentName: "BichectomiaVsLiftingMejillasPostPtBr",
    featuredImage: "/images/blog/bichectomia-vs-lifting.jpg",
    faqs: [
      {
        question: "Por que a bichectomia pode fazer uma pessoa parecer mais velha com o passar dos anos?",
        answer: "Porque o rosto perde gordura naturalmente com a idade. Se a bolsa de Bichat tiver sido retirada na juventude, a região pode ficar mais escavada e a flacidez pode se acentuar."
      },
      {
        question: "O lifting das bochechas afina o contorno facial?",
        answer: "Ao elevar a gordura que cedeu em direção às maçãs do rosto, a técnica pode afinar a parte inferior da face e definir o ângulo mandibular sem remover volume necessário."
      }
    ]
  },
  {
    slug: "botox-vs-blefaroplastia-arrugas-parpados-diferencias",
    locale: 'pt-BR',
    title: "Toxina botulínica ou blefaroplastia: quando usar injetáveis e quando operar as pálpebras",
    subtitle: "Rugas dinâmicas, excesso de pele e bolsas de gordura: um guia para entender as diferenças entre os tratamentos.",
    metaDescription: "Toxina botulínica ou blefaroplastia? Entenda qual procedimento pode ser indicado para seus olhos com o Dr. Andrés Pérez Nieto em Bogotá.",
    category: "Blefaroplastia",
    date: "2026-10-23",
    readingTime: "6 min",
    quickAnswer: "A toxina botulínica relaxa os músculos e suaviza rugas de expressão, como os pés de galinha e as linhas entre as sobrancelhas, mas não remove o excesso de pele nem as bolsas de gordura das pálpebras. Quando há pele caída ou bolsas de gordura, a blefaroplastia é o único tratamento eficaz.",
    relatedProcedure: "/procedimientos/blefaroplastia",
    cluster: "blefaroplastia",
    componentName: "BotoxVsBlefaroplastiaPostPtBr",
    featuredImage: "/images/blog/botox-vs-blefaroplastia.jpg",
    faqs: [
      {
        question: "A toxina botulínica pode elevar as pálpebras caídas?",
        answer: "Não. Ela pode elevar levemente a cauda da sobrancelha em um ou dois milímetros, mas não remove o excesso de pele que pesa sobre a pálpebra."
      },
      {
        question: "É possível combinar toxina botulínica e blefaroplastia?",
        answer: "Sim. A blefaroplastia remove as bolsas e o excesso de pele, enquanto a toxina botulínica suaviza os pés de galinha ao redor dos olhos."
      }
    ]
  },
  {
    slug: "rejuvenecimiento-facial-hombres-bogota-dr-andres",
    locale: 'pt-BR',
    title: "Rejuvenescimento facial em homens em Bogotá: naturalidade sem feminizar os traços",
    subtitle: "Lifting facial masculino, preservação da têmpora e dos pelos, prevenção de hematomas e respeito à estrutura mandibular.",
    metaDescription: "Lifting facial para homens em Bogotá? conheça as técnicas especializadas que respeitam os traços masculinos com o Dr. Andrés Pérez Nieto em Santa Ana Medical Center.",
    category: "Lifting Hamaca",
    date: "2026-10-25",
    readingTime: "7 min",
    quickAnswer: "O rejuvenescimento facial masculino exige técnicas específicas: cicatrizes planejadas para preservar os pelos da têmpora, vetores oblíquos que respeitam a mandíbula quadrada e controle rigoroso da pressão para prevenir hematomas.",
    relatedProcedure: "/procedimientos/lifting-facial-hamaca",
    cluster: "lifting-facial",
    componentName: "RejuvenecimientoFacialHombresPostPtBr",
    featuredImage: "/images/blog/rejuvenecimiento-facial-hombres.jpg",
    faqs: [
      {
        question: "O lifting facial em homens altera os traços masculinos?",
        answer: "O planejamento pode preservar esses traços, reforçando o contorno mandibular e evitando maçãs do rosto exageradas que possam feminilizar a face."
      },
      {
        question: "O que acontece com a barba e a têmpora depois da cirurgia?",
        answer: "A incisão é planejada para respeitar a têmpora e evitar que os folículos pilosos se desloquem para dentro do canal auditivo."
      }
    ]
  },
  {
    slug: "turismo-medico-cirugia-plastica-bogota-seguridad",
    locale: 'pt-BR',
    title: "Turismo médico em cirurgia plástica em Bogotá: guia de segurança para pacientes internacionais",
    subtitle: "Como escolher um cirurgião certificado (SCCP/ISAPS), verificar clínicas acreditadas e planejar uma estadia segura.",
    metaDescription: "Planeja viajar à Colômbia para fazer cirurgia plástica? Conheça o guia de turismo médico seguro em Bogotá com o Dr. Andrés Pérez Nieto.",
    category: "Lifting Hamaca",
    date: "2026-10-26",
    readingTime: "8 min",
    quickAnswer: "Bogotá é um dos destinos de turismo médico da América Latina, com cirurgiões plásticos certificados pela SCCP e ISAPS, clínicas acreditadas como o Santa Ana Medical Center e protocolos de acompanhamento. Os custos podem ser cerca de 60% menores do que nos Estados Unidos.",
    relatedProcedure: "/paciente-extranjero",
    cluster: "paciente-internacional",
    componentName: "TurismoMedicoBogotaPostPtBr",
    featuredImage: "/images/blog/turismo-medico-bogota.jpg",
    faqs: [
      {
        question: "Como verificar se um cirurgião plástico na Colômbia é certificado?",
        answer: "Confirme o registro no RETHUS do Ministério da Saúde e consulte o diretório oficial da Sociedade Colombiana de Cirurgia Plástica (SCCP)."
      },
      {
        question: "Quantos dias devo esperar antes de pegar o voo de volta?",
        answer: "Para procedimentos faciais ou mamários, recomenda-se permanecer em Bogotá entre 12 e 14 dias para retirar os pontos e obter autorização médica para voar."
      }
    ]
  }
];


export function getPostBySlug(slug: string, locale: string): BlogPostMetadata | undefined {
  return blogPosts.find(post => post.slug === slug && post.locale === locale)
    ?? (locale === 'ko' ? blogPosts.find(post => post.slug === slug && post.locale === 'en') : undefined);
}

export function getPostsByLocale(locale: string): BlogPostMetadata[] {
  const localizedPosts = blogPosts.filter(post => post.locale === locale);
  return locale === 'ko' && localizedPosts.length === 0
    ? blogPosts.filter(post => post.locale === 'en')
    : localizedPosts;
}
