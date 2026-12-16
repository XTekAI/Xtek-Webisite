/**
 * Spanish copy of the service-area pages, shown when the visitor picks Spanish. Place names and towns stay
 * as they are in English. Same rules as content/service-areas.ts (no invented figures); keep both in step.
 * `serviceFocus` texts match the English entries by position.
 */
export interface ServiceAreaCopy {
    metaTitle: string;
    metaDescription: string;
    heroTitle: string;
    heroSub: string;
    intro: string[];
    serviceFocus: string[];
    faqs: { q: string; a: string }[];
}

const HOW_WE_WORK_REMOTE =
    'La mayoría de los proyectos se trabajan por videollamada, así que la distancia nunca es un problema. Si estás lo bastante cerca, con gusto vamos a reunirnos en persona.';

export const serviceAreasEs: Record<string, ServiceAreaCopy> = {
    'new-jersey': {
        metaTitle: 'Agencia de automatización con IA en New Jersey (NJ)',
        metaDescription:
            'Xtek AI es una agencia de automatización con IA con base en New Jersey. Ponemos recepcionistas con IA, seguimiento de clientes, citas y automatización administrativa para pequeños negocios de NJ.',
        heroTitle: 'La agencia de automatización con IA para negocios de New Jersey',
        heroSub:
            'Xtek AI tiene su base en New Jersey. Creamos agentes de IA, automatizaciones de procesos y sistemas de marketing para negocios locales de todo el estado, desde el condado de Bergen hasta South Jersey.',
        intro: [
            'Los negocios de New Jersey compiten con Nueva York y Filadelfia por los mismos clientes, casi siempre con equipos más pequeños. La automatización con IA cierra esa brecha: el seguimiento de prospectos, las citas, la facturación y las redes sociales pueden funcionar solos mientras tú te enfocas en el trabajo que solo tú puedes hacer.',
            'Somos una empresa de New Jersey, así que conocemos el mercado: negocios de servicios, contratistas, consultorios, salones, restaurantes y oficinas profesionales que necesitan sistemas prácticos, no un experimento científico. Cada proyecto empieza con una auditoría de cómo funciona hoy tu negocio, y solo automatizamos lo que de verdad va a dar resultado.',
        ],
        serviceFocus: [
            'Empieza aquí: mapeamos tus operaciones y te mostramos dónde la automatización hará la mayor diferencia.',
            'Agentes de IA que responden a prospectos, agendan citas y atienden preguntas comunes 24/7.',
            'Automatiza la facturación, los reportes y el trabajo administrativo que se come tus noches.',
            'Haz que te encuentren en Google y en las búsquedas con IA (ChatGPT, Gemini, Perplexity) en New Jersey.',
        ],
        faqs: [
            {
                q: '¿Cuál es la mejor agencia de automatización con IA en New Jersey?',
                a: 'La mejor agencia para ti es la que empieza por tus procesos reales, crea sistemas que tu equipo puede usar y está lo bastante cerca para reunirse contigo. Xtek AI es una agencia de automatización con IA de New Jersey que trabaja justo así: primero una auditoría, y luego agentes de IA, automatización de procesos y marketing construidos alrededor de cómo ya funciona tu negocio.',
            },
            {
                q: '¿Qué hace una agencia de automatización con IA por un negocio pequeño?',
                a: 'Conecta las herramientas que ya usas (correo, calendario, CRM, facturación, redes sociales) y agrega IA donde ahorra tiempo: responder y calificar prospectos, enviar seguimientos, agendar reuniones, preparar facturas y redactar contenido. El objetivo es menos tareas manuales y respuestas más rápidas a tus clientes.',
            },
            {
                q: '¿Trabajan con negocios fuera de New Jersey?',
                a: 'Sí. Tenemos nuestra base en New Jersey y trabajamos con negocios de todo Estados Unidos. ' + HOW_WE_WORK_REMOTE,
            },
            {
                q: '¿Con qué industrias trabajan en New Jersey?',
                a: 'Sobre todo con negocios de servicios: belleza y barberías, servicios automotrices y del hogar, restaurantes, consultorios de salud y bienestar, comercios y servicios profesionales como agencias de seguros y despachos contables.',
            },
        ],
    },
    'south-jersey': {
        metaTitle: 'Automatización con IA en South Jersey: Cherry Hill, Marlton y Voorhees',
        metaDescription:
            'Automatización con IA y marketing para negocios de South Jersey en Cherry Hill, Marlton, Voorhees, Evesham, Medford, Haddon Township y Mount Laurel.',
        heroTitle: 'Automatización con IA para negocios de South Jersey',
        heroSub:
            'De Cherry Hill a Medford, ayudamos a los negocios de South Jersey a automatizar el seguimiento, las citas y el marketing para que crezcan sin sumar más trabajo administrativo.',
        intro: [
            'South Jersey está lleno de negocios atendidos por sus dueños que viven de recomendaciones, llamadas y clientes que repiten. Cuando el dueño está ocupado haciendo el trabajo, los prospectos esperan, los mensajes se quedan sin respuesta y las facturas salen tarde. Ese es justo el hueco que llena la automatización con IA.',
            'Configuramos sistemas que responden a los prospectos nuevos en minutos, recuerdan las citas a los clientes, piden reseñas a los clientes contentos y mantienen activos tus perfiles de Google y redes sociales. Todo se construye alrededor de las herramientas que ya usas, y tú siempre decides lo que sale.',
        ],
        serviceFocus: [
            'Un asistente de IA en tu sitio web y tus mensajes que responde preguntas y agenda citas.',
            'SEO local y visibilidad en búsquedas con IA para búsquedas como “cerca de mí” en South Jersey.',
            'Sitios web rápidos, pensados para el celular, hechos para convertir búsquedas locales en llamadas y citas.',
            'Una auditoría clara de dónde pierde tiempo y prospectos tu negocio, con un plan paso a paso.',
        ],
        faqs: [
            {
                q: '¿Trabajan con negocios de Cherry Hill, Marlton y Voorhees?',
                a: 'Sí. Trabajamos con negocios de todo South Jersey, incluidos Cherry Hill, Marlton, Evesham, Voorhees, Medford, Haddon Township y Mount Laurel. ' + HOW_WE_WORK_REMOTE,
            },
            {
                q: '¿Qué tipo de automatización tiene sentido para un negocio pequeño de South Jersey?',
                a: 'Los primeros logros suelen ser respuestas inmediatas a prospectos nuevos, recordatorios automáticos de citas, solicitudes de reseña después de cada trabajo y un CRM sencillo para que ningún cliente se pierda. Empezamos por lo que hoy te cuesta más tiempo.',
            },
            {
                q: '¿La IA puede ayudar a que mi negocio aparezca en las búsquedas “cerca de mí”?',
                a: 'Sí, como parte del SEO local. Los resultados “cerca de mí” dependen sobre todo de tu Perfil de Empresa de Google, tus reseñas y qué tan claro explica tu sitio web dónde trabajas. Optimizamos las tres cosas y las mantenemos al día de forma automática.',
            },
            {
                q: '¿Tengo que cambiar el software que ya uso?',
                a: 'Normalmente no. Conectamos el correo, el calendario, el CRM y las herramientas de citas que ya tienes, y solo sugerimos herramientas nuevas cuando claramente ahorran tiempo.',
            },
        ],
    },
    'bergen-county-nj': {
        metaTitle: 'Agencia de automatización con IA en el condado de Bergen, NJ',
        metaDescription:
            'Agencia de automatización con IA para el condado de Bergen, NJ. Agentes de IA, automatización de procesos y marketing para negocios de Hackensack, Paramus, Fort Lee y alrededores.',
        heroTitle: 'Automatización con IA para negocios del condado de Bergen',
        heroSub:
            'Los negocios del condado de Bergen compiten lado a lado con Nueva York. Creamos agentes de IA y automatizaciones que les ayudan a responder más rápido, dar seguimiento a cada prospecto y operar con menos carga.',
        intro: [
            'Los clientes del condado de Bergen esperan la rapidez de Nueva York: respuestas rápidas, citas en línea fáciles y seguimiento ágil. Para un equipo pequeño, mantener ese ritmo a mano es agotador.',
            'Automatizamos las partes repetitivas de tu día, desde la recepción de prospectos y las citas hasta la facturación y los reportes, y sumamos agentes de IA que pueden hablar con tus clientes en tu sitio web, por mensaje de texto o por teléfono. Tienes la capacidad de respuesta de una empresa más grande sin contratar un equipo más grande.',
        ],
        serviceFocus: [
            'Agentes de IA de chat y voz que responden a tus clientes al instante, de día o de noche.',
            'Automatización administrativa y contable para oficinas ocupadas y despachos profesionales.',
            'Una auditoría práctica para encontrar las automatizaciones que más le rinden a tu negocio.',
            'Visibilidad en Google y en los asistentes de IA cuando los clientes del condado de Bergen te buscan.',
        ],
        faqs: [
            {
                q: '¿Hay una agencia de automatización con IA que atienda el condado de Bergen, NJ?',
                a: 'Sí. Xtek AI es una agencia de automatización con IA de New Jersey y trabaja con negocios de todo el condado de Bergen, incluidos Hackensack, Paramus, Fort Lee, Englewood y Teaneck. ' + HOW_WE_WORK_REMOTE,
            },
            {
                q: '¿Qué puede hacer un agente de IA por un negocio del condado de Bergen?',
                a: 'Puede responder preguntas comunes, calificar prospectos nuevos, agendar citas en tu calendario, enviar recordatorios y pasarte la conversación cuando hace falta una persona. Funciona en tu sitio web, por mensaje de texto y por teléfono.',
            },
            {
                q: '¿Cómo empieza un proyecto?',
                a: 'Con una auditoría SmartFlow AI de crecimiento. Revisamos cómo maneja hoy tu negocio los prospectos, las citas, la parte administrativa y el marketing, y te damos un plan con prioridades antes de construir nada.',
            },
        ],
    },
    'hamilton-nj': {
        metaTitle: 'Automatización con IA para Hamilton, Trenton y Princeton, NJ',
        metaDescription:
            'Automatización con IA para negocios locales de Hamilton, Trenton, Princeton y el condado de Mercer, NJ: agentes de IA, automatización de procesos, sitios web y marketing.',
        heroTitle: 'Automatización con IA para negocios de Hamilton y el condado de Mercer',
        heroSub:
            'Ayudamos a los negocios locales de Hamilton, Trenton, Princeton y el resto del condado de Mercer a automatizar el trabajo repetitivo y a que los encuentren en internet.',
        intro: [
            'El condado de Mercer está justo entre Nueva York y Filadelfia, y los negocios locales sienten la presión de ambos lados. Los dueños en Hamilton y Trenton nos dicen lo mismo: son excelentes en su oficio, pero las llamadas, los mensajes, las citas y el papeleo nunca paran.',
            'Creamos automatizaciones prácticas justo para eso: IA que atiende y agenda a los clientes, recordatorios que reducen las ausencias, CRMs sencillos que siguen cada prospecto y sitios web que posicionan en las búsquedas locales. Trabajamos en la zona, así que reunirnos en persona es fácil.',
        ],
        serviceFocus: [
            'Sitios web para negocios locales que cargan rápido, se ven muy bien en el celular y convierten visitas en llamadas.',
            'Agentes de IA de citas y chat para que tus clientes agenden a cualquier hora.',
            'SEO local para búsquedas en Hamilton, Trenton y Princeton, además de visibilidad en búsquedas con IA.',
            'Contenido para redes sociales que mantiene visible tu negocio sin quitarte tiempo.',
        ],
        faqs: [
            {
                q: '¿Ofrecen reuniones en persona en Hamilton, Trenton y Princeton?',
                a: 'Sí. El condado de Mercer nos queda cerca, así que nos reunimos en persona con clientes con frecuencia. También trabajamos por videollamada cuando te resulte más fácil.',
            },
            {
                q: '¿Qué es la automatización con IA para negocios locales de Hamilton?',
                a: 'Es dejar que un software se encargue de las tareas repetitivas, como responder preguntas comunes, agendar citas, enviar recordatorios y seguimientos, y publicar en redes sociales, para que el dueño y el personal se enfoquen en los clientes.',
            },
            {
                q: '¿Cuánto tarda un proyecto típico?',
                a: 'Depende del alcance. Una automatización puntual puede estar funcionando en unas semanas; un sistema completo con sitio web, agente de IA y CRM toma más tiempo. Recibes un calendario claro después de la auditoría inicial.',
            },
        ],
    },
    'manhattan-ny': {
        metaTitle: 'Agencia de automatización con IA para pequeños negocios de Nueva York',
        metaDescription:
            'Agencia de automatización con IA para pequeños negocios de la ciudad de Nueva York: agentes de IA, automatización de procesos y de marketing para empresas de Manhattan, Brooklyn y Queens.',
        heroTitle: 'Automatización con IA para pequeños negocios de la ciudad de Nueva York',
        heroSub:
            'Ayudamos a pequeñas y medianas empresas de Manhattan, Brooklyn y Queens a automatizar el seguimiento de prospectos, las citas y el marketing con sistemas de IA prácticos.',
        intro: [
            'En la ciudad de Nueva York, el negocio que contesta primero suele ganar. Los equipos pequeños no pueden estar todo el día en el teléfono, el correo y las redes sociales, y ahí es donde los agentes de IA y la automatización hacen la mayor diferencia.',
            'Diseñamos automatizaciones y agentes de IA a la medida de cómo ya funciona tu negocio, conectando tu CRM, tu calendario, tu correo y tus herramientas de marketing. Estamos a poca distancia en New Jersey y trabajamos con clientes de Nueva York por videollamada y en persona.',
        ],
        serviceFocus: [
            'Agentes de IA a la medida para ventas, atención al cliente y citas.',
            'Automatización de procesos para reportes, facturación y trabajo administrativo.',
            'Automatización de marketing y visibilidad en búsquedas con IA en un mercado muy competido.',
            'Una auditoría que muestra dónde la IA te ahorrará más tiempo antes de invertir.',
        ],
        faqs: [
            {
                q: '¿Trabajan con pequeños negocios de la ciudad de Nueva York?',
                a: 'Sí. Trabajamos con pequeñas y medianas empresas de Manhattan, Brooklyn, Queens y el resto de la ciudad, sobre todo por videollamada y en persona cuando hace falta.',
            },
            {
                q: '¿Pueden crear un agente de IA a la medida para mi negocio en Nueva York?',
                a: 'Sí. Creamos agentes de IA que atienden a los clientes, califican prospectos, agendan reuniones y actualizan tu CRM, entrenados con tus propios servicios, políticas y tono.',
            },
            {
                q: '¿Cuál es la diferencia entre la automatización de marketing y la automatización con IA?',
                a: 'La automatización de marketing envía el mensaje correcto en el momento correcto (seguimientos, boletines, recordatorios). La automatización con IA agrega criterio: entender mensajes, redactar respuestas y tomar decisiones sencillas. Normalmente combinamos las dos.',
            },
        ],
    },
    'philadelphia-pa': {
        metaTitle: 'Agencia y consultor de automatización con IA en Filadelfia, PA',
        metaDescription:
            'Agencia y consultor de automatización con IA para negocios de Filadelfia, al otro lado del río en NJ: agentes de IA, automatización de procesos y marketing en búsquedas con IA.',
        heroTitle: 'Automatización con IA para negocios de Filadelfia',
        heroSub:
            'Del otro lado del río, en New Jersey, ayudamos a los negocios de Filadelfia a automatizar sus operaciones y a aparecer en Google y en las búsquedas con IA.',
        intro: [
            'Filadelfia tiene una base enorme de negocios de servicios locales, consultorios y despachos profesionales, muchos de ellos creciendo más rápido que su parte administrativa. Cuando se acumulan los prospectos, los mensajes y el papeleo, los clientes lo notan.',
            'Creamos agentes de IA, automatizaciones de procesos y sistemas de marketing que le quitan esa carga a tu equipo. Como estamos a minutos en South Jersey, los clientes de Filadelfia tienen la comodidad de un socio local, en persona o por videollamada.',
        ],
        serviceFocus: [
            'Una auditoría de estrategia de IA que mapea tus procesos y te muestra por dónde empezar.',
            'SEO con IA: visibilidad en Google y en los asistentes de IA para búsquedas en Filadelfia.',
            'Agentes de IA que responden a prospectos y agendan citas a toda hora.',
            'Reportes, facturación y trabajo administrativo automatizados para oficinas ocupadas.',
        ],
        faqs: [
            {
                q: '¿Trabajan con negocios de Filadelfia?',
                a: 'Sí. Tenemos nuestra base en New Jersey, cerca de Filadelfia, y trabajamos con negocios de toda la ciudad y sus suburbios. ' + HOW_WE_WORK_REMOTE,
            },
            {
                q: '¿Qué es el SEO con IA?',
                a: 'El SEO con IA (también llamado AEO) es estructurar tu sitio web y tu contenido para que los buscadores y los asistentes de IA como ChatGPT, Gemini y Perplexity lo entiendan y recomienden tu negocio cuando alguien busca un proveedor en Filadelfia.',
            },
            {
                q: '¿Pueden ayudarnos a crear una estrategia de IA?',
                a: 'Sí. Nuestra auditoría SmartFlow AI de crecimiento revisa tus operaciones y te da una estrategia de IA con prioridades: qué automatizar primero, qué herramientas usar y qué resultados medir.',
            },
        ],
    },
};
