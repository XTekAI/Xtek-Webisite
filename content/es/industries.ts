/**
 * Spanish copy of the industry pages, shown when the visitor picks Spanish. Same rules as the English
 * file: no invented figures, no client names, no compliance promises. Keep it in step with
 * content/industries.ts; the cards in `solutions` match the English ones by position (same links).
 */
export interface IndustryCopy {
    name: string;
    short: string;
    metaTitle: string;
    metaDescription: string;
    heroTitle: string;
    heroSub: string;
    intro: string[];
    painPoints: string[];
    solutions: { title: string; text: string }[];
    steps: { title: string; text: string }[];
    faqs: { q: string; a: string }[];
}

const AUDIT_STEP = { title: 'Auditoría', text: 'Revisamos cómo tu negocio maneja hoy las llamadas, los mensajes, las citas, los pagos y el marketing, y encontramos dónde se pierden tiempo y clientes.' };
const LIVE_STEP = { title: 'Lanzamiento y soporte', text: 'Lanzamos, vigilamos de cerca las primeras semanas, corregimos lo que no se sienta bien y seguimos mejorando el sistema contigo.' };

export const industriesEs: Record<string, IndustryCopy> = {
    'tattoo-studios': {
        name: 'Estudios de tatuajes y piercing',
        short: 'Estudios de tatuajes',
        metaTitle: 'Automatización con IA para estudios de tatuajes y piercing',
        metaDescription:
            'Citas, depósitos, formularios de consulta y seguimiento en piloto automático para estudios de tatuajes y piercing. Agentes de IA que responden mensajes y llamadas mientras tatúas.',
        heroTitle: 'Automatización con IA para estudios de tatuajes y piercing',
        heroSub:
            'Tus artistas deberían estar tatuando, no contestando el mismo mensaje cincuenta veces al día. Automatizamos consultas, citas, depósitos y cuidados posteriores para que el estudio funcione mientras trabajan las agujas.',
        intro: [
            'Los estudios de tatuajes viven entre mensajes de Instagram, llamadas y clientes sin cita. Cada consulta necesita las mismas respuestas: rangos de precio, disponibilidad, qué artista, cómo funcionan los depósitos, qué traer. Cuando el equipo está ocupado, los mensajes se acumulan y los clientes serios reservan en otro lado.',
            'Creamos sistemas que responden esas preguntas al instante con la voz de tu estudio, reciben fotos de referencia y detalles de ubicación, agendan consultas con el artista correcto, cobran depósitos y envían las instrucciones de cuidado de forma automática. Tus artistas ven una agenda limpia y un resumen completo antes de que llegue el cliente.',
        ],
        painPoints: [
            'Mensajes y comentarios sin respuesta por horas mientras los artistas trabajan',
            'Los clientes preguntan lo mismo sobre precios, depósitos y disponibilidad',
            'Las ausencias y cancelaciones de último minuto dejan huecos costosos en la agenda',
            'Las imágenes de referencia, tamaños y ubicaciones llegan regadas por varias apps',
            'Pedir fotos del tatuaje sanado y reseñas depende de que alguien se acuerde',
        ],
        solutions: [
            { title: 'Agente de IA para mensajes y llamadas', text: 'Responde consultas de Instagram, Facebook, el chat de tu web y el teléfono 24/7, entiende la idea del cliente y agenda la consulta.' },
            { title: 'Citas con depósito', text: 'Reservas en línea por artista con cobro de depósito, recordatorios y una política de cancelación clara.' },
            { title: 'Seguimiento de cuidados', text: 'Instrucciones de cuidado justo después de la sesión, un mensaje durante la cicatrización y la petición de una foto del tatuaje sanado.' },
            { title: 'Contenido para redes en automático', text: 'Convierte los trabajos terminados en publicaciones e historias programadas para que el portafolio crezca sin horas extra.' },
        ],
        steps: [
            AUDIT_STEP,
            { title: 'Configuramos las reglas de tu estudio', text: 'Artistas, estilos, rangos de precio y políticas de depósito y cancelación: la IA aprende exactamente cómo funciona tu estudio.' },
            { title: 'Conectamos tus canales', text: 'Instagram, Facebook, tu sitio web y tu línea telefónica quedan conectados a un solo sistema de citas y una sola bandeja de entrada.' },
            LIVE_STEP,
        ],
        faqs: [
            { q: '¿Un agente de IA puede responder consultas de tatuajes sin sonar robótico?', a: 'Sí. Está entrenado con el tono de tu estudio, tus artistas y tus políticas, responde las preguntas comunes con naturalidad y pasa la conversación a una persona cuando el cliente necesita una cotización personalizada o hablar de verdad con el artista.' },
            { q: '¿Los clientes pueden pagar un depósito al reservar?', a: 'Sí. La reserva puede pedir un depósito mediante un enlace de pago o tu plataforma de citas, con recordatorios antes de la cita y tu política de cancelación aplicada automáticamente.' },
            { q: '¿Funciona para estudios que reciben clientes sin cita?', a: 'Sí. Los estudios sin cita usan el mismo sistema para preguntas, listas de espera y seguimiento, y las citas siguen siendo opcionales.' },
        ],
    },
    'barbershops-salons': {
        name: 'Barberías y salones de belleza',
        short: 'Barberías y salones',
        metaTitle: 'Automatización con IA para barberías y salones de belleza',
        metaDescription:
            'Reservas en línea, recepcionista de IA, recordatorios contra ausencias, lealtad y solicitudes de reseñas para barberías y salones de belleza. Más tiempo en la silla, menos en el teléfono.',
        heroTitle: 'Automatización con IA para barberías y salones de belleza',
        heroSub:
            'Mantén todas las sillas ocupadas sin vivir pegado al teléfono. Creamos sistemas de citas, recordatorios, lealtad y marketing que funcionan en segundo plano en tu barbería o salón.',
        intro: [
            'En una barbería o un salón, el teléfono suena justo cuando tienes la máquina o el tinte en las manos. Las llamadas perdidas se vuelven citas perdidas, y las ausencias se comen en silencio los ingresos de la semana.',
            'Configuramos reservas en línea por barbero o estilista, una recepcionista de IA que contesta llamadas y mensajes, recordatorios que reducen las ausencias y mensajes sencillos de lealtad y nueva cita que hacen volver a los clientes a tiempo. Todo funciona con las herramientas de citas que ya usas o con un sistema hecho a la medida de tu negocio.',
        ],
        painPoints: [
            'Llegan llamadas y mensajes mientras todos están atendiendo',
            'Las ausencias y cancelaciones tardías dejan sillas vacías',
            'Los clientes frecuentes olvidan volver a reservar hasta que ya se pasaron',
            'Las reseñas y publicaciones dependen de quien tenga tiempo ese día',
            'Es difícil equilibrar clientes sin cita y citas agendadas',
        ],
        solutions: [
            { title: 'Recepcionista de IA', text: 'Contesta llamadas y mensajes de texto, comparte precios y disponibilidad, y agenda, mueve o cancela citas 24/7.' },
            { title: 'Citas y recordatorios', text: 'Reservas en línea por barbero o estilista con confirmaciones, recordatorios y enlaces fáciles para cambiar la cita.' },
            { title: 'Nuevas citas y lealtad', text: 'Una tarjeta de lealtad digital en Apple Wallet o Google Wallet (MyLoyalink) y recordatorios cuando al cliente le toca su próxima visita.' },
            { title: 'Solicitudes de reseñas', text: 'Solicitudes de reseña automáticas después de cada visita, con un enlace directo a tu perfil de Google.' },
        ],
        steps: [
            AUDIT_STEP,
            { title: 'Cargamos servicios y personal', text: 'Servicios, duraciones, precios y el horario de cada barbero o estilista quedan en un solo sistema de citas.' },
            { title: 'Activamos el asistente', text: 'La recepcionista de IA empieza a funcionar en tu teléfono, tu web y tus redes sociales, junto con los recordatorios y mensajes de nueva cita.' },
            LIVE_STEP,
        ],
        faqs: [
            { q: '¿Puedo seguir usando la app de citas que ya tengo?', a: 'Normalmente sí. Nos conectamos con muchas plataformas de citas comunes y, cuando no es posible, creamos un flujo de reservas en tu propio sitio web.' },
            { q: '¿Una recepcionista de IA confundirá a mis clientes de siempre?', a: 'Se configura para sonar como tu negocio, conoce tus servicios y tu personal, y te pasa cualquier cosa fuera de lo común. La mayoría de los clientes simplemente notan respuestas más rápidas.' },
            { q: '¿Cómo reducen las ausencias los recordatorios?', a: 'El cliente recibe una confirmación al reservar y recordatorios antes de la cita con un enlace para cambiarla en un toque, así las cancelaciones llegan a tiempo para volver a llenar el espacio.' },
        ],
    },
    'auto-repair-shops': {
        name: 'Talleres mecánicos',
        short: 'Talleres mecánicos',
        metaTitle: 'Automatización con IA para talleres mecánicos',
        metaDescription:
            'Atención telefónica con IA, citas, avisos del estado de la reparación y recordatorios de servicio para talleres mecánicos. Menos interrupciones en el taller, más trabajos agendados.',
        heroTitle: 'Automatización con IA para talleres mecánicos',
        heroSub:
            'Tus técnicos deberían estar debajo del cofre, no en el teléfono. Automatizamos llamadas, citas, avisos de estado y recordatorios de servicio para que la recepción siga el ritmo del taller.',
        intro: [
            'Los talleres pierden tiempo con las mismas llamadas todos los días: “¿Pueden revisar mi carro hoy?”, “¿Ya está listo?”, “¿Cuánto cuestan los frenos?”. Cada una saca a alguien de un carro, y cada llamada perdida puede ser un trabajo que se va al taller de la esquina.',
            'Creamos un asistente de IA que contesta esas llamadas y mensajes, agenda la entrega del vehículo, toma los datos del carro y los síntomas, y envía al cliente avisos del estado y de cuándo recogerlo. Después de la visita, los recordatorios de cambio de aceite e inspección traen al cliente de vuelta en el momento justo.',
        ],
        painPoints: [
            'El teléfono suena sin parar mientras el equipo está en el taller',
            'Los clientes llaman una y otra vez para saber si su carro está listo',
            'Los presupuestos y aprobaciones se atrasan por llamadas que nadie contesta',
            'Los clientes olvidan el mantenimiento hasta que algo se rompe',
            'Las reseñas en línea no reflejan lo bueno que es realmente el trabajo',
        ],
        solutions: [
            { title: 'Asistente de IA para teléfono y chat', text: 'Responde preguntas comunes, agenda la entrega y toma marca, modelo y síntomas antes de que llegue el carro.' },
            { title: 'Avisos de estado y aprobaciones', text: 'Mensajes automáticos cuando el carro se recibe, cuando un presupuesto necesita aprobación y cuando está listo para recoger.' },
            { title: 'Recordatorios de servicio', text: 'Recordatorios de cambio de aceite, inspección y temporada que traen de vuelta al cliente sin que nadie tenga que llamar.' },
            { title: 'Sitio web que consigue trabajos', text: 'Un sitio rápido, pensado para el celular, con servicios, citas en línea y herramientas que los clientes de verdad usan.' },
        ],
        steps: [
            AUDIT_STEP,
            { title: 'Mapeamos el flujo de tu taller', text: 'Desde la primera llamada hasta la entrega: definimos cada mensaje, quién aprueba los presupuestos y qué dispara cada cambio de estado.' },
            { title: 'Conectamos teléfono, web y herramientas del taller', text: 'El asistente se conecta a tu línea telefónica, tu sitio web y, cuando es posible, al software de gestión que usas en el taller.' },
            LIVE_STEP,
        ],
        faqs: [
            { q: '¿La IA puede contestar las llamadas de un taller mecánico?', a: 'Sí. Un asistente de IA por voz o texto puede responder preguntas comunes, agendar citas y tomar mensajes detallados, y luego pasar las conversaciones complicadas a tu asesor de servicio.' },
            { q: '¿Les dará precios de reparación a los clientes?', a: 'Solo lo que tú permitas. Muchos talleres comparten precios de referencia para servicios comunes y dejan el diagnóstico y los presupuestos completos al equipo.' },
            { q: '¿Funciona con mi software de gestión de taller?', a: 'Nos conectamos con muchas herramientas comunes. Cuando no hay conexión directa, usamos calendarios compartidos, formularios y notificaciones que se adaptan a cómo ya trabaja tu taller.' },
        ],
    },
    'cleaning-companies': {
        name: 'Empresas de limpieza',
        short: 'Empresas de limpieza',
        metaTitle: 'Automatización con IA para empresas de limpieza',
        metaDescription:
            'Cotizaciones al instante, citas, horarios de cuadrillas, recordatorios y seguimiento de clientes recurrentes para empresas de limpieza residencial y comercial.',
        heroTitle: 'Automatización con IA para empresas de limpieza',
        heroSub:
            'Convierte las solicitudes de cotización en limpiezas agendadas más rápido. Automatizamos cotizaciones, horarios, recordatorios y seguimiento para que tu equipo dedique su tiempo a limpiar, no a perseguir mensajes.',
        intro: [
            'Las empresas de limpieza ganan trabajos por rapidez: la primera que envía una cotización clara suele quedarse con la cita. Pero cada cotización depende de los pies cuadrados, las habitaciones, la frecuencia y los extras, y responder cada solicitud a mano toma horas.',
            'Creamos formularios de cotización y asistentes de IA que reúnen los datos correctos y responden en minutos, flujos de reserva que ponen cada trabajo en el horario de la cuadrilla correcta, recordatorios para clientes y cuadrillas, y un seguimiento que convierte las limpiezas de una sola vez en servicio recurrente.',
        ],
        painPoints: [
            'Las solicitudes de cotización esperan horas o días por una respuesta',
            'Ida y vuelta de mensajes para saber el tamaño de la casa, las habitaciones y los extras',
            'Organizar cuadrillas y cambios de horario por mensaje de texto',
            'Los clientes de una sola vez nunca vuelven a saber de ti',
            'Las facturas y los recordatorios de pago se comen las noches',
        ],
        solutions: [
            { title: 'Asistente de cotización al instante', text: 'Un asistente de IA y un formulario inteligente que reúnen los datos, explican tus precios y agendan la limpieza.' },
            { title: 'Horarios y recordatorios', text: 'Los trabajos caen en el calendario de la cuadrilla correcta, con recordatorios para el cliente y el equipo y enlaces fáciles para cambiar la fecha.' },
            { title: 'Seguimiento para clientes recurrentes', text: 'Mensajes después de la primera limpieza que ofrecen servicio semanal o quincenal y permiten volver a reservar en un toque.' },
            { title: 'Sitio web hecho para convertir', text: 'Páginas de servicios, zonas que cubres y un formulario de cotización en línea diseñados para convertir visitas en reservas.' },
        ],
        steps: [
            AUDIT_STEP,
            { title: 'Definimos tus reglas de precios', text: 'El tamaño de la casa, las habitaciones, la frecuencia, los extras y las zonas que cubres se convierten en reglas claras para cotizar.' },
            { title: 'Conectamos reservas y cuadrillas', text: 'Cotizaciones, reservas, calendarios de las cuadrillas y recordatorios quedan conectados en un solo flujo.' },
            LIVE_STEP,
        ],
        faqs: [
            { q: '¿La IA puede dar cotizaciones de limpieza precisas?', a: 'Puede cotizar con tus propias reglas de precios, como tamaño, habitaciones, frecuencia y extras, y marcar los trabajos que necesitan una visita o un precio personalizado.' },
            { q: '¿También funciona para limpieza comercial?', a: 'Sí. Las solicitudes comerciales normalmente pasan a una visita o una propuesta personalizada, mientras el asistente se encarga de recibir los datos y agendar.' },
            { q: '¿Cómo se convierten los clientes de una vez en clientes recurrentes?', a: 'Con un seguimiento oportuno después de la primera limpieza, una oferta sencilla de servicio recurrente y recordatorios que permiten volver a reservar en un toque.' },
        ],
    },
    'construction-remodeling': {
        name: 'Contratistas de construcción y remodelación',
        short: 'Construcción y remodelación',
        metaTitle: 'Automatización con IA para contratistas de construcción y remodelación',
        metaDescription:
            'Recepción de prospectos, citas para presupuestos, seguimiento, avisos del proyecto y solicitudes de reseñas para contratistas de construcción y remodelación.',
        heroTitle: 'Automatización con IA para contratistas de construcción y remodelación',
        heroSub:
            'Deja de perder prospectos mientras estás en la obra. Automatizamos la recepción de prospectos, los presupuestos, el seguimiento y los avisos a clientes para que tus ventas sigan avanzando mientras construyes.',
        intro: [
            'Los contratistas reciben prospectos de Google, recomendaciones, redes sociales y plataformas de prospectos, muchas veces mientras están en un techo o en un sótano. Para cuando alguien devuelve la llamada, el dueño de la casa ya habló con otras tres empresas.',
            'Configuramos sistemas que responden a cada prospecto en minutos, hacen las preguntas correctas sobre el proyecto, reciben fotos, agendan la visita para el presupuesto y dan seguimiento hasta que el cliente decide. Cuando empieza el proyecto, el cliente recibe avisos automáticos, y cuando termina, una solicitud de reseña.',
        ],
        painPoints: [
            'Los prospectos esperan horas por una llamada mientras estás en la obra',
            'Es difícil agendar las visitas de presupuesto con llamadas que nadie contesta',
            'Se envían propuestas y nadie da seguimiento',
            'Los clientes llaman para preguntar cómo va el proyecto',
            'Los proyectos terminados casi nunca se convierten en reseñas y recomendaciones',
        ],
        solutions: [
            { title: 'Respuesta a prospectos en minutos', text: 'Un asistente de IA responde a prospectos de la web, el teléfono y las redes, hace preguntas sobre el proyecto, recibe fotos y agenda el presupuesto.' },
            { title: 'Seguimiento de propuestas', text: 'Seguimiento automático y personal después de cada presupuesto hasta que el cliente diga sí, no o todavía no.' },
            { title: 'Avisos del proyecto', text: 'Actualizaciones programadas y mensajes en cada etapa que mantienen informado al dueño de la casa sin llamadas extra.' },
            { title: 'Sitio web de portafolio', text: 'Un sitio web que muestra tu trabajo por tipo de proyecto y convierte a los visitantes en solicitudes de presupuesto.' },
        ],
        steps: [
            AUDIT_STEP,
            { title: 'Mapeamos tu proceso de ventas', text: 'Del prospecto al presupuesto y al contrato firmado: definimos cada paso, mensaje y recordatorio.' },
            { title: 'Conectamos tus fuentes de prospectos', text: 'Tu sitio web, teléfono, redes sociales y plataformas de prospectos llegan a un solo CRM con respuestas al instante.' },
            LIVE_STEP,
        ],
        faqs: [
            { q: '¿Qué tan rápido pueden responder a los nuevos prospectos?', a: 'En minutos, a cualquier hora. El asistente confirma que recibió la solicitud, hace las preguntas clave del proyecto y ofrece horarios para el presupuesto, y luego te avisa con un resumen.' },
            { q: '¿Pueden conectar prospectos de Angi, Thumbtack o plataformas similares?', a: 'En la mayoría de los casos sí, por correo o con integraciones directas, para que cada prospecto entre al mismo sistema de seguimiento.' },
            { q: '¿Necesito un CRM nuevo?', a: 'No necesariamente. Podemos trabajar con el CRM que ya tienes o configurar uno sencillo que se adapte a cómo funciona de verdad un negocio de contratista.' },
        ],
    },
    'paving-driveway-contractors': {
        name: 'Contratistas de pavimento, entradas de auto y aceras',
        short: 'Pavimento y entradas',
        metaTitle: 'Automatización con IA y marketing para contratistas de pavimento y entradas de auto',
        metaDescription:
            'Prospectos de temporada, citas para presupuestos al instante, horarios que se ajustan al clima y seguimiento para contratistas de pavimento, sellado de entradas y aceras.',
        heroTitle: 'Automatización con IA para contratistas de pavimento, entradas de auto y aceras',
        heroSub:
            'Tu temporada es corta, así que cada prospecto cuenta. Automatizamos solicitudes de presupuesto, horarios, recordatorios y marketing de temporada para contratistas de pavimento y entradas de auto.',
        intro: [
            'El trabajo de pavimento, sellado y aceras depende de la temporada y del clima. Cuando abre la temporada llueven las llamadas; cuando llueve de verdad, se mueve toda la agenda. Mantenerse al día por teléfono es agotador, y en las semanas más ocupadas se escapan prospectos.',
            'Creamos sistemas que reciben cada solicitud de presupuesto con dirección y fotos, agendan las visitas, reprograman a los clientes automáticamente cuando el clima cambia el plan y lanzan campañas de temporada que hacen volver a los clientes del año pasado para sellado y reparaciones.',
        ],
        painPoints: [
            'Una avalancha de llamadas al inicio de la temporada y luego silencio',
            'Los retrasos por lluvia obligan a reprogramar a decenas de clientes a mano',
            'Las solicitudes de presupuesto llegan sin dirección, tamaño ni fotos',
            'Nadie les recuerda a los clientes anteriores que toca sellar o reparar',
            'La competencia local te supera en Google en plena temporada',
        ],
        solutions: [
            { title: 'Asistente para solicitudes de presupuesto', text: 'Toma la dirección, el tipo de superficie, el tamaño aproximado y fotos, y agenda la visita para el presupuesto.' },
            { title: 'Horarios y cambios por clima', text: 'Calendarios de cuadrillas, recordatorios para clientes y mensajes rápidos para reprogramar cuando el clima mueve el trabajo.' },
            { title: 'Campañas de temporada', text: 'Recordatorios a clientes anteriores antes de la temporada de sellado, con una forma fácil de reservar.' },
            { title: 'SEO local', text: 'Un perfil de Google y contenido web pensados para ganar las búsquedas locales de pavimento, sellado y aceras en tus pueblos.' },
        ],
        steps: [
            AUDIT_STEP,
            { title: 'Planeamos tu temporada', text: 'Servicios, cuadrillas, pueblos que cubres y cómo manejas los retrasos por clima se convierten en las reglas del sistema.' },
            { title: 'Conectamos prospectos y calendario', text: 'Los prospectos del teléfono, la web y las redes llegan a una sola agenda con recordatorios automáticos.' },
            LIVE_STEP,
        ],
        faqs: [
            { q: '¿La automatización puede manejar los retrasos por lluvia?', a: 'Sí. Cuando marcas un día como suspendido por lluvia, los clientes afectados pueden recibir un mensaje con la nueva fecha o un enlace para elegir una, en lugar de llamadas una por una.' },
            { q: '¿Cómo consigo más trabajos de sellado de entradas con clientes anteriores?', a: 'Con recordatorios de temporada enviados a clientes anteriores antes de que empiece la temporada, un enlace sencillo para reservar y una solicitud de reseña después de cada trabajo.' },
            { q: '¿Ayudan con el posicionamiento en Google para búsquedas de pavimento?', a: 'Sí. El SEO local y tu Perfil de Empresa de Google son una parte importante para ganar las búsquedas de pavimento y sellado en pueblos específicos.' },
        ],
    },
    'plumbing-companies': {
        name: 'Empresas de plomería',
        short: 'Empresas de plomería',
        metaTitle: 'Automatización con IA para empresas de plomería',
        metaDescription:
            'Atención de llamadas con IA 24/7, clasificación de emergencias, despacho, recordatorios y seguimiento para empresas de plomería. No vuelvas a perder una llamada urgente.',
        heroTitle: 'Automatización con IA para empresas de plomería',
        heroSub:
            'Las emergencias no esperan al horario de oficina. Creamos sistemas de atención, clasificación y despacho con IA para que cada llamada se conteste y cada trabajo tenga seguimiento.',
        intro: [
            'Las llamadas de plomería suelen ser urgentes: una tubería rota de noche, un calentador que falla en fin de semana. Si nadie contesta, el cliente llama al siguiente plomero de la lista. Al mismo tiempo, las llamadas de rutina interrumpen a los plomeros que ya están en un trabajo.',
            'Configuramos un asistente de IA que contesta cada llamada y mensaje, separa las emergencias del trabajo de rutina, toma la dirección y los detalles del problema, agenda la visita o avisa al plomero de guardia, y da seguimiento después del trabajo para el pago, las reseñas y el mantenimiento.',
        ],
        painPoints: [
            'Las llamadas fuera de horario y en fin de semana se van al buzón de voz',
            'Los trabajos urgentes y las solicitudes de rutina llegan mezclados',
            'Interrumpen a los plomeros en la obra para contestar el teléfono',
            'Los clientes esperan sin saber cuándo llegará el plomero',
            'Nunca se ofrece mantenimiento, como el servicio del calentador',
        ],
        solutions: [
            { title: 'Atención y clasificación con IA 24/7', text: 'Contesta cada llamada y mensaje, marca las emergencias para el plomero de guardia y agenda las visitas de rutina.' },
            { title: 'Despacho y avisos de llegada', text: 'Los trabajos van al horario del plomero correcto, y el cliente recibe confirmaciones y mensajes de “vamos en camino”.' },
            { title: 'Seguimiento y mantenimiento', text: 'Un mensaje después de cada trabajo y recordatorios de mantenimiento, como el servicio del calentador, en el momento justo.' },
            { title: 'Visibilidad en búsquedas locales', text: 'Un perfil de Google y contenido web pensados para búsquedas de “plomero cerca de mí” y de emergencia.' },
        ],
        steps: [
            AUDIT_STEP,
            { title: 'Definimos qué cuenta como emergencia', text: 'Tú decides qué situaciones van directo al plomero de guardia y cuáles se agendan.' },
            { title: 'Conectamos teléfono y agenda', text: 'Tu línea telefónica, tu sitio web y tu calendario o herramienta de despacho quedan conectados al asistente.' },
            LIVE_STEP,
        ],
        faqs: [
            { q: '¿La IA puede contestar llamadas de plomería de noche?', a: 'Sí. Contesta 24/7, toma la dirección y el problema, y agenda la visita o avisa de inmediato al plomero de guardia si es una emergencia.' },
            { q: '¿Los clientes sabrán que hablan con una IA?', a: 'Recomendamos ser transparentes. El asistente puede presentarse como tu asistente virtual y pasar la llamada a una persona cuando haga falta.' },
            { q: '¿Funciona con mi software de despacho?', a: 'Nos conectamos con muchas herramientas comunes de servicio en campo. Si no, usamos calendarios y notificaciones que se adaptan a tu proceso actual.' },
        ],
    },
    'dental-practices': {
        name: 'Consultorios dentales',
        short: 'Consultorios dentales',
        metaTitle: 'Automatización con IA para consultorios dentales',
        metaDescription:
            'Recepcionista de IA, recordatorios de citas, campañas de revisión periódica, formularios de ingreso y solicitudes de reseñas para consultorios dentales. Menos carga en recepción, agendas más llenas.',
        heroTitle: 'Automatización con IA para consultorios dentales',
        heroSub:
            'Dale a tu recepción espacio para atender a los pacientes que están en el consultorio. Automatizamos llamadas, solicitudes de cita, recordatorios, revisiones periódicas y reseñas para consultorios dentales.',
        intro: [
            'La recepción de un consultorio dental atiende teléfonos, llegadas, preguntas de seguro y citas al mismo tiempo. En horas pico las llamadas se quedan sin contestar, los pacientes olvidan sus citas y las limpiezas periódicas se quedan atrás cuando nadie tiene tiempo de llamar.',
            'Creamos asistentes que responden las preguntas comunes de los pacientes y reciben solicitudes de cita, recordatorios que reducen las ausencias, campañas para las limpiezas periódicas, formularios digitales antes de la visita y solicitudes de reseña después. La información de los pacientes solo entra en herramientas aprobadas para ello, y todo se diseña alrededor del sistema de gestión que ya usa el consultorio.',
        ],
        painPoints: [
            'El teléfono suena sin respuesta en las horas de más llegadas',
            'Las ausencias y cancelaciones tardías dejan huecos en la agenda',
            'Las limpiezas periódicas dependen de que el personal tenga tiempo de llamar',
            'Los formularios en papel hacen más lenta cada primera visita',
            'Los pacientes contentos casi nunca dejan reseñas',
        ],
        solutions: [
            { title: 'Recepcionista de IA', text: 'Responde preguntas comunes sobre horarios, servicios y seguros aceptados, y recibe solicitudes de cita para tu equipo.' },
            { title: 'Recordatorios y revisiones periódicas', text: 'Confirmaciones de cita, recordatorios y mensajes para limpiezas y visitas de seguimiento.' },
            { title: 'Formularios digitales', text: 'Los formularios de paciente nuevo se llenan en línea antes de la visita, así el registro es más rápido.' },
            { title: 'Solicitudes de reseñas', text: 'Solicitudes de reseña automáticas después de cada visita, con un enlace directo a tu perfil de Google.' },
        ],
        steps: [
            AUDIT_STEP,
            { title: 'Revisamos privacidad y sistemas', text: 'Analizamos tu software de gestión y decidimos qué datos puede manejar cada herramienta.' },
            { title: 'Configuramos mensajes y asistente', text: 'Los recordatorios, las revisiones periódicas, los formularios y el asistente se configuran con la voz de tu consultorio.' },
            LIVE_STEP,
        ],
        faqs: [
            { q: '¿Es seguro usar IA en un consultorio dental?', a: 'Puede serlo si se configura con cuidado. Mantenemos la información de salud de los pacientes fuera de cualquier herramienta que no esté aprobada para ello; el asistente atiende preguntas generales y solicitudes, y tu equipo se encarga de lo clínico.' },
            { q: '¿Puede agendar citas directamente en nuestro software?', a: 'Depende de tu sistema. Algunos permiten agendar directamente; si no, el asistente recibe la solicitud y tu equipo la confirma en unos clics.' },
            { q: '¿Cómo funcionan las campañas de revisión periódica?', a: 'Los pacientes a los que les toca una limpieza o una visita de seguimiento reciben un recordatorio amable con una forma fácil de pedir un horario, sin que tu equipo tenga que hacer cada llamada.' },
        ],
    },
    'eye-care-practices': {
        name: 'Optometristas y consultorios de salud visual',
        short: 'Salud visual',
        metaTitle: 'Automatización con IA para optometristas y consultorios de salud visual',
        metaDescription:
            'Solicitudes de cita, recordatorios del examen anual, avisos de lentes listos y solicitudes de reseñas para optometristas y consultorios de salud visual.',
        heroTitle: 'Automatización con IA para optometristas y consultorios de salud visual',
        heroSub:
            'Desde los recordatorios del examen hasta el “tus lentes están listos”, automatizamos los mensajes que mantienen funcionando un consultorio de salud visual.',
        intro: [
            'Los consultorios de salud visual manejan exámenes, adaptación de lentes de contacto y una óptica al mismo tiempo. El personal pasa horas en llamadas de recordatorio, llamadas de “¿ya están mis lentes?” y preguntas sobre seguros y armazones.',
            'Automatizamos esos contactos: un asistente para preguntas comunes y solicitudes de cita, recordatorios del examen anual, avisos cuando los lentes o los lentes de contacto están listos, recordatorios para volver a pedir lentes de contacto y solicitudes de reseña. La información de los pacientes solo entra en herramientas aprobadas para ello, y todo se adapta a los sistemas que ya usa el consultorio.',
        ],
        painPoints: [
            'Los pacientes olvidan su examen de la vista anual',
            'El personal recibe llamadas constantes para saber si los lentes están listos',
            'Volver a pedir lentes de contacto depende de que el paciente se acuerde',
            'Los teléfonos se saturan durante los exámenes y las horas pico de la óptica',
            'A los pacientes nuevos les cuesta encontrar el consultorio en internet',
        ],
        solutions: [
            { title: 'Asistente de IA para pacientes', text: 'Responde preguntas sobre horarios, servicios y seguros aceptados, y recibe solicitudes de cita.' },
            { title: 'Recordatorios de examen y de pedido', text: 'Recordatorios del examen anual y mensajes para volver a pedir lentes de contacto en el momento justo.' },
            { title: 'Avisos de pedido listo', text: 'Mensajes automáticos cuando los lentes o los lentes de contacto están listos para recoger.' },
            { title: 'Visibilidad local', text: 'Un sitio web y un perfil de Google que ayudan a los pacientes que buscan un oculista cerca.' },
        ],
        steps: [
            AUDIT_STEP,
            { title: 'Revisamos privacidad y sistemas', text: 'Analizamos el software de tu consultorio y de la óptica, y decidimos qué datos puede manejar cada herramienta.' },
            { title: 'Configuramos recordatorios y asistente', text: 'Los recordatorios de examen, los avisos de pedido y el asistente se configuran con la voz de tu consultorio.' },
            LIVE_STEP,
        ],
        faqs: [
            { q: '¿Se puede avisar automáticamente al paciente cuando sus lentes están listos?', a: 'Sí. Cuando tu equipo marca un pedido como listo, el paciente recibe un mensaje de texto o un correo con los detalles para recogerlo.' },
            { q: '¿Es seguro usar IA con información de pacientes?', a: 'Lo diseñamos para que la información de salud de los pacientes se quede solo en herramientas aprobadas para ello. El asistente atiende preguntas generales y solicitudes, y tu equipo se encarga de todo lo clínico.' },
            { q: '¿Los recordatorios del examen anual de verdad hacen volver a los pacientes?', a: 'Un recordatorio amable y a tiempo, con una forma fácil de pedir cita, elimina la razón principal por la que los pacientes se saltan el examen: el olvido.' },
        ],
    },
};

