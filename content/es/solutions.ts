/**
 * Spanish copy of the solution pages, shown when the visitor picks Spanish. Same rules as
 * content/solutions.ts (no invented figures, no client names, no compliance promises); keep both in step.
 * Links come from the English file, so only the text lives here.
 */
export interface SolutionCopy {
    name: string;
    short: string;
    metaTitle: string;
    metaDescription: string;
    heroTitle: string;
    heroSub: string;
    intro: string[];
    includes: string[];
    steps: { title: string; text: string }[];
    worksWith: string[];
    parent: { label: string; text: string };
    product?: { label: string; text: string };
    faqs: { q: string; a: string }[];
}

export const solutionsEs: Record<string, SolutionCopy> = {
    'ai-receptionist': {
        name: 'Recepcionista de IA para llamadas, mensajes de texto y redes',
        short: 'Recepcionista de IA',
        metaTitle: 'Recepcionista de IA para llamadas, mensajes de texto y redes sociales',
        metaDescription:
            'Una recepcionista de IA que contesta llamadas, mensajes de texto, el chat de tu web y los mensajes de redes 24/7, agenda citas y pasa a tu equipo las conversaciones que lo necesitan.',
        heroTitle: 'Una recepcionista de IA que contesta cada llamada, mensaje de texto y mensaje directo',
        heroSub:
            'No vuelvas a perder un cliente porque todos están ocupados. Tu recepcionista de IA responde con la voz de tu negocio, agenda citas y te pasa todo lo importante.',
        intro: [
            'La mayoría de los negocios pequeños pierden clientes en el primer minuto: el teléfono suena mientras todos trabajan, un mensaje directo se queda sin leer, alguien visita la web y se va sin respuesta. El siguiente negocio de la lista sí contesta.',
            'Una recepcionista de IA atiende todos los canales a la vez, de día y de noche. Conoce tus servicios, horarios, los precios que decidas compartir y tus políticas; agenda o solicita citas, toma mensajes detallados y te avisa al instante cuando hace falta que intervenga una persona.',
        ],
        includes: [
            'Contesta llamadas con una voz natural, además de mensajes de texto, el chat de tu web y los mensajes de Instagram y Facebook',
            'Entrenada con tus servicios, horarios, políticas y tono de voz',
            'Agenda, cambia o solicita citas en tu calendario o sistema de reservas',
            'Separa lo urgente de lo rutinario y avisa a la persona correcta',
            'Te envía un resumen corto de cada conversación',
            'Pasa la conversación a una persona cuando el cliente lo pide o el tema lo requiere',
        ],
        steps: [
            { title: 'Conocemos tu negocio', text: 'Reunimos tus servicios, preguntas frecuentes, políticas y la forma en que te gusta hablar con tus clientes.' },
            { title: 'Conectamos tus canales', text: 'Tu línea telefónica, el chat de tu web y las bandejas de tus redes quedan conectados al asistente.' },
            { title: 'Probamos con casos reales', text: 'Simulamos conversaciones comunes y difíciles hasta que las respuestas te suenen bien.' },
            { title: 'Lanzamos y mejoramos', text: 'Revisamos las conversaciones de las primeras semanas y seguimos afinando las instrucciones.' },
        ],
        worksWith: ['El número de teléfono de tu negocio', 'Chat de tu sitio web', 'Mensajes de Instagram y Facebook', 'SMS', 'Google Calendar y herramientas de citas comunes'],
        parent: { label: 'Agentes y Chatbots IA', text: 'La recepcionista de IA es parte de nuestro servicio de Agentes y Chatbots IA.' },
        faqs: [
            { q: '¿Una recepcionista de IA reemplaza a mi personal?', a: 'No. Le quita a tu equipo las preguntas repetitivas y los mensajes fuera de horario, para que dedique su tiempo a los clientes que tiene enfrente.' },
            { q: '¿Los clientes sabrán que hablan con una IA?', a: 'Recomendamos ser transparentes. El asistente puede presentarse como tu asistente virtual y pasar la llamada a una persona cuando haga falta.' },
            { q: '¿Qué pasa con las preguntas que no puede responder?', a: 'Toma un mensaje detallado, le dice al cliente cuándo esperar una respuesta y te avisa de inmediato.' },
        ],
    },
    'online-booking-reminders': {
        name: 'Citas en línea, depósitos y recordatorios',
        short: 'Citas en línea',
        metaTitle: 'Citas en línea con depósitos y recordatorios de cita',
        metaDescription:
            'Reservas en línea para tu negocio con depósitos, confirmaciones, recordatorios y cambios de cita fáciles, para que se pierdan menos citas.',
        heroTitle: 'Citas en línea con depósitos y recordatorios que reducen las ausencias',
        heroSub:
            'Deja que tus clientes reserven solos a cualquier hora, paguen un depósito cuando tenga sentido y reciban recordatorios que mantienen llena tu agenda.',
        intro: [
            'Reservar por teléfono o por mensaje significa ida y vuelta, citas duplicadas y ningún registro de quién confirmó. Las ausencias duelen todavía más cuando el espacio estaba apartado para un servicio largo.',
            'Configuramos reservas en línea en tu sitio web y tus perfiles sociales, organizadas por persona y por servicio, con depósitos opcionales, confirmaciones automáticas, recordatorios antes de la cita y cambios de cita en un toque. Tu política de cancelación se aplica igual cada vez.',
        ],
        includes: [
            'Página o widget de reservas en tu sitio web, tu perfil de Google y tus redes sociales',
            'Servicios, duraciones y horarios por persona',
            'Depósitos o pago por adelantado opcionales mediante un enlace de pago seguro',
            'Mensajes de confirmación y recordatorio por texto y correo',
            'Enlaces fáciles para cambiar o cancelar que siguen tu política',
            'Una agenda diaria clara para tu equipo',
        ],
        steps: [
            { title: 'Definimos servicios y reglas', text: 'Servicios, duraciones, personal, depósitos y política de cancelación.' },
            { title: 'Configuramos las reservas', text: 'Configuramos tu herramienta de citas o creamos un flujo de reservas en tu sitio web.' },
            { title: 'Activamos los mensajes', text: 'Confirmaciones, recordatorios y enlaces para cambiar la cita, con la voz de tu negocio.' },
            { title: 'Lanzamos y ajustamos', text: 'Vigilamos las primeras semanas y ajustamos los tiempos y el texto.' },
        ],
        worksWith: ['Tu sitio web', 'Enlaces de reserva del Perfil de Empresa de Google', 'Instagram y Facebook', 'Plataformas de citas comunes', 'Enlaces de pago'],
        parent: { label: 'Diseño y Desarrollo Web', text: 'Las citas en línea se crean como parte de nuestro servicio de Diseño y Desarrollo Web.' },
        faqs: [
            { q: '¿Puedo seguir usando mi app de citas actual?', a: 'Muchas veces sí. Nos conectamos con muchas plataformas comunes; cuando no es posible, integramos las reservas en tu sitio web.' },
            { q: '¿Los clientes pueden pagar un depósito al reservar?', a: 'Sí. Se puede pedir depósito o pago por adelantado para servicios específicos, mostrando tu política de cancelación antes de que confirmen.' },
            { q: '¿Cómo reducen las ausencias los recordatorios?', a: 'El cliente recibe una confirmación y recordatorios con una forma fácil de cambiar la cita, así las cancelaciones llegan a tiempo para llenar el espacio.' },
        ],
    },
    'follow-up-reminders': {
        name: 'Seguimiento, revisiones periódicas y recordatorios de servicio',
        short: 'Seguimiento y recordatorios',
        metaTitle: 'Seguimiento automático de clientes, revisiones periódicas y recordatorios de servicio',
        metaDescription:
            'Mensajes de cuidado posterior, recordatorios de revisión, mantenimiento y temporada que hacen volver a los clientes en el momento justo, de forma automática.',
        heroTitle: 'Seguimiento y recordatorios que hacen volver a tus clientes',
        heroSub:
            'Cuidados posteriores, recordatorios de revisión, de mantenimiento y de temporada enviados en el momento justo, para que los clientes que repiten no dependan de que alguien se acuerde.',
        intro: [
            'La mayoría de las ventas repetidas se pierden en silencio. Los clientes piensan volver para su próximo servicio, revisión o mantenimiento, pero la vida se complica y nadie se los recuerda.',
            'Automatizamos los mensajes que van después de la visita: instrucciones de cuidado, un mensaje unos días después, un recordatorio cuando toca una revisión o un servicio, ofertas de temporada para clientes anteriores y recordatorios de mantenimiento. Cada mensaje sale en el momento justo, suena como tu negocio e incluye una forma fácil de reservar.',
        ],
        includes: [
            'Mensajes de cuidado o de agradecimiento justo después de la visita o el trabajo',
            'Un mensaje unos días después (fotos de cicatrización, satisfacción, preguntas)',
            'Recordatorios cuando toca una revisión, examen, limpieza o servicio',
            'Campañas de temporada para clientes anteriores (temporada de sellado, preparación para el invierno y similares)',
            'Recordatorios de mantenimiento y de volver a pedir',
            'Enlaces fáciles para reservar en cada mensaje, y los mensajes se detienen solos cuando el cliente reserva',
        ],
        steps: [
            { title: 'Mapeamos el recorrido del cliente', text: 'Definimos qué debe pasar después de cada tipo de visita o trabajo, y cuándo.' },
            { title: 'Escribimos los mensajes', text: 'Textos y correos cortos y amables con tu voz, en inglés o en español.' },
            { title: 'Conectamos tus registros', text: 'Las visitas o trabajos llegan desde tu herramienta de citas, tu CRM o un formulario sencillo que usa tu equipo.' },
            { title: 'Lanzamos y medimos', text: 'Revisamos las respuestas y las reservas, y ajustamos los tiempos y el texto.' },
        ],
        worksWith: ['Herramientas de citas y agenda', 'Tu CRM o lista de clientes', 'Correo y SMS', 'Google Sheets o formularios sencillos'],
        parent: { label: 'Executive AI: Auditoría Administrativa', text: 'Las secuencias de seguimiento y recordatorios son parte de nuestro servicio de automatización administrativa y de procesos.' },
        faqs: [
            { q: '¿Los clientes sentirán que les mando spam?', a: 'No, porque son pocos mensajes, a tiempo y sobre su propia visita, y se detienen en cuanto el cliente reserva o responde.' },
            { q: '¿Los mensajes pueden salir en español?', a: 'Sí. Cada cliente puede recibir los mensajes en el idioma que prefiera.' },
            { q: '¿Funciona para consultorios de salud?', a: 'Sí, para recordatorios y revisiones periódicas. Mantenemos la información de salud de los pacientes solo en herramientas aprobadas para ello y los mensajes son generales.' },
        ],
    },
    'reviews-reputation': {
        name: 'Solicitudes de reseñas y reputación',
        short: 'Reseñas y reputación',
        metaTitle: 'Solicitudes automáticas de reseñas en Google y manejo de reputación',
        metaDescription:
            'Solicitudes de reseña automáticas después de cada visita, avisos de clientes inconformes y ayuda para responder reseñas, para que tu perfil de Google refleje tu trabajo real.',
        heroTitle: 'Más reseñas en Google sin pedírselas a cada cliente a mano',
        heroSub:
            'Las reseñas impulsan la búsqueda local y la confianza. Le pedimos una reseña a cada cliente contento en el momento justo y te avisamos cuando alguien necesita atención.',
        intro: [
            'Los clientes revisan las reseñas antes de llamar, y Google las usa para decidir quién aparece en los resultados “cerca de mí”. La mayoría de los clientes contentos dejarían una reseña, pero solo si alguien se la pide en el momento justo.',
            'Enviamos una solicitud de reseña corta y amable después de cada visita o trabajo, con un enlace directo a tu perfil de Google. Los clientes que reportan un problema llegan a ti en privado para que puedas resolverlo, y te ayudamos a responder las reseñas rápido y con profesionalismo.',
        ],
        includes: [
            'Solicitud de reseña por texto o correo después de cada visita o trabajo terminado',
            'Enlace directo a tu página de reseñas de Google (y a otras plataformas que elijas)',
            'Aviso privado cuando un cliente reporta un problema',
            'Respuestas sugeridas a las reseñas nuevas para que tú las apruebes',
            'Tiempos constantes para que las reseñas lleguen de forma pareja, mes a mes',
        ],
        steps: [
            { title: 'Elegimos el momento', text: 'Decidimos cuándo pedirla, por ejemplo el día después del servicio.' },
            { title: 'Conectamos tus visitas', text: 'Cada visita o trabajo terminado dispara la solicitud automáticamente.' },
            { title: 'Escribimos el mensaje', text: 'Corto, personal y con tu voz.' },
            { title: 'Monitoreamos y respondemos', text: 'Las reseñas nuevas y los avisos te llegan con respuestas sugeridas.' },
        ],
        worksWith: ['Perfil de Empresa de Google', 'Herramientas de citas y trabajos', 'Correo y SMS'],
        parent: { label: 'Marketing Digital & AEO', text: 'La automatización de reseñas es parte de nuestro servicio de Marketing Digital & AEO, junto con el SEO local.' },
        faqs: [
            { q: '¿Está permitido pedir reseñas a los clientes?', a: 'Sí. Google permite pedir reseñas a los clientes. Lo que no está permitido es comprarlas u ofrecer recompensas a cambio, y nosotros nunca lo hacemos.' },
            { q: '¿Pueden filtrar a los clientes inconformes?', a: 'Invitamos a todos los clientes a dejar una reseña, y además les damos a los inconformes una forma directa de contactarte para que puedas resolver el problema.' },
            { q: '¿Las reseñas de verdad ayudan al posicionamiento local?', a: 'Las reseñas son una de las señales que Google usa para los resultados locales, junto con la relevancia y la distancia, y pesan mucho en la decisión del cliente de llamar.' },
        ],
    },
    'loyalty-rebooking': {
        name: 'Programas de lealtad y nuevas citas',
        short: 'Lealtad y nuevas citas',
        metaTitle: 'Tarjetas de lealtad digitales y recordatorios para volver a reservar',
        metaDescription:
            'Tarjetas de lealtad digitales en Apple Wallet y Google Wallet con MyLoyalink, más recordatorios que hacen volver a tus clientes frecuentes a tiempo.',
        heroTitle: 'Tarjetas de lealtad y nuevas citas que hacen volver a tus clientes frecuentes',
        heroSub:
            'Premia a tus clientes que repiten con una tarjeta de lealtad digital que guardan en la cartera de su celular, y recuérdales cuándo toca volver a reservar.',
        intro: [
            'Los clientes frecuentes son el corazón de una barbería, un salón, un estudio o una cafetería, pero las tarjetas de papel se pierden y los clientes se alejan cuando nadie les recuerda que ya toca volver.',
            'Configuramos MyLoyalink, nuestra propia app de lealtad, para que tus clientes guarden una tarjeta de sellos en Apple Wallet o Google Wallet sin descargar ninguna app, y conectamos recordatorios que salen cuando a cada cliente le toca su próxima visita.',
        ],
        includes: [
            'Tarjeta de sellos digital en Apple Wallet y Google Wallet, sin descargar apps',
            'Recompensas que tú defines, por ejemplo un servicio gratis después de cierto número de visitas',
            'Recordatorios basados en el ritmo de visitas de cada cliente',
            'Enlace fácil para reservar en cada recordatorio',
            'Mensajes opcionales de cumpleaños o fechas especiales',
        ],
        steps: [
            { title: 'Diseñamos tu programa', text: 'Definimos los sellos, las recompensas y cómo se unen los clientes.' },
            { title: 'Configuramos MyLoyalink', text: 'Tu tarjeta con tu marca queda lista para compartir con un código QR o un enlace.' },
            { title: 'Conectamos las nuevas citas', text: 'Los recordatorios quedan ligados a las visitas y a tu página de reservas.' },
            { title: 'Lanzamos en el local', text: 'Códigos QR en el mostrador y mensajes invitan a los clientes a unirse.' },
        ],
        worksWith: ['Apple Wallet', 'Google Wallet', 'Tu página de reservas', 'SMS y correo'],
        parent: { label: 'Productos Digitales', text: 'El programa de lealtad funciona con MyLoyalink, uno de nuestros Productos Digitales.' },
        product: { label: 'MyLoyalink', text: 'Conoce MyLoyalink, nuestra app de tarjetas de lealtad digitales.' },
        faqs: [
            { q: '¿Los clientes tienen que descargar una app?', a: 'No. La tarjeta de lealtad se guarda directamente en Apple Wallet o Google Wallet.' },
            { q: '¿Puedo elegir las recompensas?', a: 'Sí. Tú decides cuántos sellos se necesitan y cuál es la recompensa.' },
            { q: '¿Cómo saben los recordatorios cuándo enviarse?', a: 'Siguen el tiempo habitual entre visitas de cada cliente, o un calendario que tú eliges por servicio.' },
        ],
    },
    'lead-response-follow-up': {
        name: 'Respuesta inmediata a prospectos y seguimiento de propuestas',
        short: 'Respuesta y seguimiento a prospectos',
        metaTitle: 'Respuesta inmediata a prospectos y seguimiento automático de propuestas',
        metaDescription:
            'Responde a cada prospecto en minutos, entiende el proyecto, agenda el presupuesto y da seguimiento a las propuestas automáticamente hasta que el cliente decida.',
        heroTitle: 'Responde a cada prospecto en minutos y da seguimiento hasta que decida',
        heroSub:
            'El primer negocio que responde suele quedarse con el trabajo. Nos aseguramos de que seas tú, y de que ninguna propuesta se olvide después de enviarla.',
        intro: [
            'Los prospectos llegan de tu sitio web, Google, las redes sociales y las plataformas de prospectos a todas horas. Cuando la respuesta llega al día siguiente, el cliente ya habló con alguien más. Y después de enviar un presupuesto, el seguimiento suele ser lo primero que se olvida.',
            'Conectamos todas tus fuentes de prospectos a un solo sistema que responde en minutos, hace las preguntas clave, recibe fotos o detalles, agenda el presupuesto o la llamada, y luego da seguimiento a tu propuesta con mensajes cortos y personales hasta que el cliente diga sí, no o ahora no.',
        ],
        includes: [
            'Respuesta inmediata a formularios web, llamadas, mensajes de redes y plataformas de prospectos',
            'Preguntas para calificar al prospecto y recepción de fotos',
            'Citas para presupuesto o llamada en tu calendario',
            'Secuencia de seguimiento de propuestas que se detiene cuando el cliente responde',
            'Todos los prospectos en un solo CRM con etapas claras',
            'Resumen diario de prospectos nuevos y pendientes',
        ],
        steps: [
            { title: 'Mapeamos tus fuentes de prospectos', text: 'Sitio web, teléfono, Google, redes sociales y plataformas como Angi o Thumbtack.' },
            { title: 'Definimos las preguntas', text: 'Lo que necesitas saber para cotizar o agendar.' },
            { title: 'Creamos el seguimiento', text: 'Mensajes después de cada presupuesto, con buenos tiempos y escritos con tu voz.' },
            { title: 'Lanzamos y revisamos', text: 'Revisamos los tiempos de respuesta y las conversiones, y afinamos el flujo.' },
        ],
        worksWith: ['Formularios de tu sitio web', 'Teléfono y SMS', 'Facebook e Instagram', 'Plataformas de prospectos por correo', 'Tu CRM o uno nuevo y sencillo'],
        parent: { label: 'Agentes y Chatbots IA', text: 'La respuesta a prospectos funciona con nuestro servicio de Agentes y Chatbots IA.' },
        faqs: [
            { q: '¿Qué tan rápido es “inmediato”?', a: 'En minutos, a cualquier hora. El cliente recibe una respuesta y los siguientes pasos, y tú recibes un resumen.' },
            { q: '¿Los mensajes de seguimiento molestarán a los clientes?', a: 'Son cortos, espaciados y se detienen en cuanto el cliente responde, reserva o dice que no.' },
            { q: '¿Los prospectos de Angi o Thumbtack pueden entrar al mismo sistema?', a: 'En la mayoría de los casos sí, mediante las notificaciones por correo o conexiones directas.' },
        ],
    },
    'quotes-estimates': {
        name: 'Cotizaciones al instante y solicitudes de presupuesto',
        short: 'Cotizaciones y presupuestos',
        metaTitle: 'Asistente de cotización al instante y solicitudes de presupuesto automáticas',
        metaDescription:
            'Un asistente y formularios inteligentes que reúnen los detalles del trabajo y fotos, cotizan con tus propias reglas de precios y agendan las visitas de presupuesto.',
        heroTitle: 'Cotizaciones en minutos y visitas de presupuesto agendadas solas',
        heroSub:
            'Deja de pedir los mismos datos por teléfono. El cliente describe el trabajo, envía fotos y recibe una cotización o una visita de presupuesto, según tus propias reglas de precios.',
        intro: [
            'Toda solicitud de cotización empieza con las mismas preguntas: dirección, tamaño, tipo de trabajo, fechas, fotos. Reunir eso por teléfono y mensajes toma tiempo, y las cotizaciones lentas pierden trabajos.',
            'Creamos un asistente de cotización y formularios inteligentes que preguntan exactamente lo que necesitas, aplican tus reglas de precios en los trabajos estándar, marcan los que necesitan una visita y agendan esa visita en el calendario correcto. Recibes un resumen completo en lugar de un mensaje de voz.',
        ],
        includes: [
            'Formulario de cotización inteligente y asistente de chat en tu sitio web y tus redes sociales',
            'Preguntas adaptadas a tus servicios (tamaño, habitaciones, superficie, frecuencia, extras)',
            'Recepción de fotos y dirección',
            'Cotizaciones con tus reglas de precios para trabajos estándar',
            'Citas de visita para trabajos personalizados',
            'Un resumen claro de cada solicitud',
        ],
        steps: [
            { title: 'Ponemos por escrito tus reglas de precios', text: 'Convertimos tu forma de cotizar en reglas claras y decidimos qué trabajos necesitan una visita.' },
            { title: 'Creamos la recepción de datos', text: 'El formulario y el asistente preguntan solo lo necesario para tus servicios.' },
            { title: 'Conectamos tu calendario', text: 'Las visitas de presupuesto caen en la agenda de la persona correcta.' },
            { title: 'Lanzamos y afinamos', text: 'Revisamos solicitudes reales y ajustamos las preguntas y los precios.' },
        ],
        worksWith: ['Tu sitio web', 'Facebook e Instagram', 'Google Calendar', 'Correo y SMS', 'Tu CRM'],
        parent: { label: 'Agentes y Chatbots IA', text: 'El asistente de cotización es parte de nuestro servicio de Agentes y Chatbots IA.' },
        faqs: [
            { q: '¿Las cotizaciones serán precisas?', a: 'Siguen las reglas de precios que tú apruebas. Los trabajos fuera de esas reglas se marcan para una visita o una cotización personalizada.' },
            { q: '¿Los clientes pueden enviar fotos?', a: 'Sí. Las fotos se reciben junto con la solicitud y se adjuntan al resumen que te llega.' },
            { q: '¿Y si prefiero cotizar todo yo mismo?', a: 'Entonces el asistente solo reúne los detalles y agenda la visita, y tú envías la cotización.' },
        ],
    },
    'scheduling-status-updates': {
        name: 'Agenda, despacho y avisos de estado',
        short: 'Agenda y avisos de estado',
        metaTitle: 'Agenda de trabajos, despacho y avisos automáticos de estado para clientes',
        metaDescription:
            'Pon los trabajos en el calendario correcto, avisa a tus cuadrillas y envía avisos automáticos a tus clientes: confirmado, en camino, listo para recoger, reprogramado.',
        heroTitle: 'Agenda y avisos de estado sin perseguir a nadie por teléfono',
        heroSub:
            'Los trabajos van a la persona correcta y los clientes siempre saben qué está pasando: confirmado, en camino, listo o movido por el clima.',
        intro: [
            'Una gran parte de las llamadas a un negocio de servicios son preguntas de estado: “¿Ya está listo mi carro?”, “¿A qué hora llega el plomero?”, “¿Sigue en pie lo de mañana si llueve?”. Cada una interrumpe a alguien que está trabajando.',
            'Conectamos tu agenda con mensajes automáticos. Cuando un trabajo se agenda, se asigna, empieza, se retrasa, está listo o termina, el cliente recibe un aviso y tu cuadrilla recibe los detalles que necesita. Reprogramar a muchos clientes a la vez, por ejemplo un día de lluvia, toma un clic en lugar de una tarde de llamadas.',
        ],
        includes: [
            'Trabajos y citas en el calendario de cada cuadrilla o técnico',
            'Avisos a la cuadrilla con la dirección y los detalles del trabajo',
            'Avisos al cliente: confirmado, en camino, listo, terminado',
            'Solicitudes de aprobación de presupuestos o trabajo extra',
            'Mensajes para reprogramar en grupo por clima o retrasos',
            'Avisos de pedido listo y de recogida',
        ],
        steps: [
            { title: 'Mapeamos las etapas de tus trabajos', text: 'De agendado a terminado: qué avisos le importan a tus clientes.' },
            { title: 'Conectamos tu agenda', text: 'Tu calendario, tu herramienta de despacho o el software del taller disparan los mensajes.' },
            { title: 'Escribimos los avisos', text: 'Textos y correos cortos con tu voz y en el idioma del cliente.' },
            { title: 'Lanzamos y ajustamos', text: 'Vigilamos las primeras semanas y afinamos los tiempos y el texto.' },
        ],
        worksWith: ['Google Calendar', 'Herramientas comunes de servicio en campo y de gestión de talleres', 'SMS y correo', 'Formularios sencillos para tu cuadrilla'],
        parent: { label: 'Executive AI: Auditoría Administrativa', text: 'La automatización de agenda y avisos de estado es parte de nuestro servicio de automatización administrativa y de procesos.' },
        faqs: [
            { q: '¿Necesito un software de despacho nuevo?', a: 'No necesariamente. Nos conectamos con muchas herramientas existentes, o usamos calendarios compartidos y formularios sencillos que tu cuadrilla ya entiende.' },
            { q: '¿Puedo reprogramar a muchos clientes a la vez?', a: 'Sí. Marcas el día o los trabajos afectados y los clientes reciben un mensaje con el nuevo horario o un enlace para elegir uno.' },
            { q: '¿Los clientes pueden aprobar trabajo extra por mensaje de texto?', a: 'Sí. Pueden recibir el presupuesto y aprobarlo o rechazarlo desde su celular.' },
        ],
    },
    'digital-intake-forms': {
        name: 'Formularios digitales de ingreso y bienvenida',
        short: 'Formularios digitales',
        metaTitle: 'Formularios digitales de ingreso y bienvenida para clientes nuevos',
        metaDescription:
            'Formularios de ingreso y bienvenida en línea que se llenan antes de la primera visita y se envían automáticamente después de reservar, para un registro más rápido y sin datos faltantes.',
        heroTitle: 'Formularios digitales que se llenan antes de la primera visita',
        heroSub:
            'Cambia las tablas con papeles y los correos de ida y vuelta por formularios en línea que se envían solos después de reservar, para empezar cada primera visita con la información completa.',
        intro: [
            'Los formularios en papel hacen más lento cada cliente o paciente nuevo: letra difícil de leer, respuestas faltantes y datos que se escriben dos veces. En los negocios de servicios, los datos de bienvenida suelen llegar regados entre correos y mensajes.',
            'Creamos formularios de ingreso y bienvenida en línea que se envían automáticamente después de reservar, funcionan en cualquier celular, guardan las respuestas en el lugar correcto y le recuerdan a quien no ha terminado. En los consultorios de salud, los formularios se configuran solo en herramientas aprobadas para información de pacientes.',
        ],
        includes: [
            'Formularios fáciles de usar en el celular, con tu marca, en inglés y en español',
            'Envío automático después de reservar, con recordatorios hasta que se completen',
            'Firmas y casillas de consentimiento donde haga falta',
            'Subida de archivos y fotos',
            'Respuestas guardadas en tu sistema o en una carpeta segura',
        ],
        steps: [
            { title: 'Revisamos tus formularios actuales', text: 'Decidimos qué preguntar, qué quitar y a dónde deben ir las respuestas.' },
            { title: 'Creamos los formularios', text: 'Formularios limpios, pensados primero para el celular, con tu marca.' },
            { title: 'Automatizamos el envío', text: 'Los formularios salen después de reservar y los recordatorios siguen hasta que se completan.' },
            { title: 'Lanzamos y afinamos', text: 'Revisamos cuántos se completan y ajustamos las preguntas.' },
        ],
        worksWith: ['Tu sistema de citas', 'Correo y SMS', 'Herramientas de formularios y almacenamiento aprobadas', 'Google Drive o el software de tu consultorio cuando está permitido'],
        parent: { label: 'Diseño y Desarrollo Web', text: 'Los formularios de ingreso se crean como parte de nuestro servicio de Diseño y Desarrollo Web.' },
        faqs: [
            { q: '¿Los pacientes pueden llenar los formularios en su celular?', a: 'Sí. Los formularios se diseñan primero para el celular y funcionan en cualquier dispositivo.' },
            { q: '¿Dónde se guardan las respuestas?', a: 'En el sistema que elijas. En los consultorios de salud, solo en herramientas aprobadas para información de pacientes.' },
            { q: '¿Los formularios pueden incluir firmas y consentimiento?', a: 'Sí, se pueden agregar firmas y casillas de consentimiento donde tu proceso las necesite.' },
        ],
    },
};
