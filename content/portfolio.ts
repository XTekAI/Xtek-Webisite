// Generic sales presentation (future portfolio.xtekai.com). Shown to prospects after a meeting.
// Everything here is real: client work, Google ratings and reviews come from "Clientes Reales/".
// PRICES ARE A DRAFT (2026-12-18): taken from the package proposal the owner shared; change them here only.

export type Lang = 'en' | 'es';
type T = Record<Lang, string>;

export const CONTACT = { phone: '(609) 912-6800', tel: '+16099126800', email: 'tekmanager@xtekai.com' };

export const CHAPTERS: { id: string; label: T }[] = [
    { id: 'inicio', label: { es: 'Inicio', en: 'Intro' } },
    { id: 'que-hacemos', label: { es: 'Qué hacemos', en: 'What we do' } },
    { id: 'proceso', label: { es: 'Proceso', en: 'Process' } },
    { id: 'webs', label: { es: 'Webs', en: 'Websites' } },
    { id: 'google', label: { es: 'Google', en: 'Google' } },
    { id: 'videos', label: { es: 'Videos', en: 'Videos' } },
    { id: 'voz', label: { es: 'Agente de voz', en: 'Voice agent' } },
    { id: 'automatizacion', label: { es: 'Automatización', en: 'Automation' } },
    { id: 'resenas', label: { es: 'Reseñas', en: 'Reviews' } },
    { id: 'paquetes', label: { es: 'Paquetes', en: 'Packages' } },
    { id: 'siguiente', label: { es: 'Siguiente paso', en: 'Next step' } },
];

export const UI = {
    start: { es: 'Empezar', en: 'Start' },
    next: { es: 'Siguiente', en: 'Next' },
    prev: { es: 'Anterior', en: 'Previous' },
    hint: { es: 'Usa las flechas o desliza', en: 'Use the arrows or swipe' },
    tapSound: { es: 'Toca para escuchar', en: 'Tap for sound' },
};

export const INTRO = {
    kicker: { es: 'Presentación de servicios', en: 'Services overview' },
    title: {
        es: ['Hacemos que tu negocio', 'se encuentre, se vea', 'y funcione solo.'],
        en: ['We make your business', 'easy to find, great to see', 'and able to run itself.'],
    },
    sub: {
        es: 'Páginas web, Google, contenido y automatización con IA para negocios locales.',
        en: 'Websites, Google, content and AI automation for local businesses.',
    },
    chips: {
        es: ['Web', 'Google', 'Reels', 'IA', 'Citas 24/7', 'Reseñas ★', 'Instagram', 'SEO local', 'CRM', 'Recordatorios'],
        en: ['Web', 'Google', 'Reels', 'AI', '24/7 booking', 'Reviews ★', 'Instagram', 'Local SEO', 'CRM', 'Reminders'],
    },
};

export const PILLARS: { icon: string; title: T; line: T; detail: T }[] = [
    { icon: 'web', title: { es: 'Página web', en: 'Website' }, line: { es: 'Que te encuentren', en: 'Get found' },
      detail: { es: 'Rápida, bilingüe y hecha para convertir visitas en citas o llamadas.', en: 'Fast, bilingual and built to turn visits into bookings or calls.' } },
    { icon: 'google', title: { es: 'Google', en: 'Google' }, line: { es: 'Que te elijan', en: 'Get chosen' },
      detail: { es: 'Perfil de Google Business completo, con fotos, servicios y reseñas.', en: 'A complete Google Business Profile with photos, services and reviews.' } },
    { icon: 'video', title: { es: 'Contenido', en: 'Content' }, line: { es: 'Que te recuerden', en: 'Stay top of mind' },
      detail: { es: 'Reels y posts editados con calidad profesional, listos para publicar.', en: 'Professionally edited reels and posts, ready to publish.' } },
    { icon: 'ai', title: { es: 'Automatización con IA', en: 'AI automation' }, line: { es: 'Que funcione solo', en: 'Runs on its own' },
      detail: { es: 'Respuestas, citas, recordatorios y reseñas sin que tengas que estar pendiente.', en: 'Replies, bookings, reminders and reviews without you watching the phone.' } },
];

export const STEPS: { title: T; text: T }[] = [
    { title: { es: 'Reunión', en: 'Meeting' }, text: { es: 'Conocemos tu negocio y lo que quieres lograr.', en: 'We learn your business and your goals.' } },
    { title: { es: 'Auditoría', en: 'Audit' }, text: { es: 'Revisamos dónde se te escapan clientes hoy.', en: 'We find where customers slip away today.' } },
    { title: { es: 'Construcción', en: 'Build' }, text: { es: 'Diseñamos, configuramos y probamos todo contigo.', en: 'We design, set up and test everything with you.' } },
    { title: { es: 'Lanzamiento y soporte', en: 'Launch & support' }, text: { es: 'Lo activamos y lo mantenemos funcionando.', en: 'We go live and keep it running.' } },
];

export const SITES = [
    { name: 'Inked City Tattoo', kind: { es: 'Estudio de tatuajes', en: 'Tattoo studio' }, video: '/landing/inked-city-site.mp4', poster: '/landing/inked-city-site.jpg' },
    { name: 'Yoja Hair Lounge', kind: { es: 'Salón de belleza', en: 'Hair salon' }, video: '/landing/yoja-site.mp4', poster: '/landing/yoja-site.jpg' },
    { name: 'Zambranos Auto Center', kind: { es: 'Taller mecánico', en: 'Auto repair shop' }, video: '/landing/zambranos-site.mp4', poster: '/landing/zambranos-site.jpg' },
    // Recorded 2026-12-18 from the live sites (escapebarnj.com, mayan-art-tattoo.vercel.app) at phone size.
    { name: 'Escape Bar', kind: { es: 'Bar y restaurante', en: 'Bar & restaurant' }, video: '/portfolio/sites/escape-bar-site.mp4', poster: '/portfolio/sites/escape-bar-site.jpg' },
    { name: 'Mayan Art Tattoo', kind: { es: 'Estudio de tatuajes', en: 'Tattoo studio' }, video: '/portfolio/sites/mayan-art-site.mp4', poster: '/portfolio/sites/mayan-art-site.jpg' },
];

export const WEBS_COPY = {
    title: { es: ['Webs que se ven', 'bien en el celular'], en: ['Websites that shine', 'on a phone'] },
    sub: { es: 'Grabaciones reales de páginas que diseñamos. Toca una para verla.', en: 'Real screen recordings of sites we built. Tap one to view it.' },
};

// Ratings verified from Google Maps screenshots (Clientes Reales/INDICE.md).
export const GBP = [
    { name: 'Yoja Hair Lounge', img: '/landing/yoja-gbp.webp', rating: '4.8', count: '366' },
    { name: 'Zambranos Auto Center', img: '/landing/zambranos-gbp.webp', rating: '4.4', count: '273' },
    { name: 'Inked City Tattoo', img: '/landing/inked-city-gbp.webp', rating: '4.4', count: '208' },
    { name: 'Chicho Barbershop', img: '/landing/chicho-gbp.webp' },
    { name: 'Rollitos Ice Cream Rolls', img: '/landing/rollitos-gbp.webp' },
    { name: 'Mayan Art Tattoo', img: '/landing/mayan-art-gbp.webp' },
];

export const GOOGLE_COPY = {
    title: { es: ['Cuando te buscan,', 'apareces completo'], en: ['When they search,', 'you show up complete'] },
    sub: {
        es: 'Perfiles de Google de negocios con los que trabajamos: fotos, horarios, servicios y reseñas en orden.',
        en: 'Google profiles of businesses we work with: photos, hours, services and reviews in order.',
    },
    reviews: { es: 'reseñas', en: 'reviews' },
};

export const REELS = [
    // Chosen by the owner 2026-12-18. Chicho and the people reel were made for My Loyalink (Instagram @myloyalink_es).
    { name: 'Chicho Barbershop', kind: { es: 'Barbería', en: 'Barbershop' }, src: { es: 'chicho', en: 'chicho' } },
    { name: 'My Loyalink', kind: { es: 'Comercial con clientes reales', en: 'Ad with real customers' }, src: { es: 'loyalink-real', en: 'loyalink-real' } },
    { name: 'DoodyBuster Cleaning', kind: { es: 'Video a cámara', en: 'On-camera video' }, src: { es: 'doodybuster-andrea', en: 'doodybuster-andrea' } },
    { name: 'Performance Auto Group', kind: { es: 'Concesionario', en: 'Car dealership' }, src: { es: 'auto-group', en: 'auto-group' } },
    { name: 'My Loyalink', kind: { es: 'Animación', en: 'Animation' }, src: { es: 'loyalink-barberos', en: 'loyalink-barberos' } },
];

export const VIDEOS_COPY = {
    title: { es: ['Videos que', 'detienen el scroll'], en: ['Videos that', 'stop the scroll'] },
    sub: { es: 'Reels que editamos para clientes reales. Toca uno para escucharlo.', en: 'Reels we edited for real clients. Tap one to hear it.' },
};

// Voice chapter plays a short recorded sample (public/portfolio/voice), not a live agent:
// XTEK's real agent books real appointments, so it must not be used in the demo.
export const VOICE_COPY = {
    title: { es: ['Un agente que', 'contesta por ti'], en: ['An agent that', 'answers for you'] },
    sub: {
        es: 'Atiende llamadas, responde preguntas y agenda citas a cualquier hora, en inglés o en español, con el nombre de tu negocio.',
        en: 'It takes calls, answers questions and books appointments at any hour, in English or Spanish, under your business name.',
    },
    cta: { es: 'Escúchalo ahora', en: 'Hear it now' },
    playing: { es: 'Reproduciendo…', en: 'Playing…' },
    note: {
        es: 'Muestra de audio de 10 segundos. No es una conversación en vivo: tu agente real conversa, responde y agenda.',
        en: 'A 10-second audio sample, not a live conversation: your real agent talks, answers and books.',
    },
    audio: { es: '/portfolio/voice/sample-es.mp3', en: '/portfolio/voice/sample-en.mp3' },
    transcript: {
        es: '¡Hola, gracias por llamar! Soy Sofía, la asistente virtual del negocio. Puedo darte nuestros precios, nuestro horario o agendarte una cita. ¿Cómo te puedo ayudar hoy?',
        en: "Hi, thanks for calling! I'm Sophie, the virtual assistant for the business. I can give you our prices, our hours, or book an appointment for you. How can I help you today?",
    },
};

export const FLOW_COPY = {
    title: { es: ['Tu negocio,', 'en piloto automático'], en: ['Your business,', 'on autopilot'] },
    sub: { es: 'Así se ve un día normal cuando la IA hace el trabajo repetitivo.', en: 'This is a normal day when AI does the repetitive work.' },
    ideasTitle: { es: 'Ideas para tu tipo de negocio', en: 'Ideas for your kind of business' },
};

export const FLOW: { title: T; chat: { from: 'client' | 'ai'; text: T }[] }[] = [
    { title: { es: 'Llega un mensaje', en: 'A message comes in' },
      chat: [{ from: 'client', text: { es: 'Hola, ¿cuánto cuesta y tienen espacio el sábado?', en: 'Hi, how much is it and do you have Saturday open?' } }] },
    { title: { es: 'La IA responde al instante', en: 'AI replies instantly' },
      chat: [{ from: 'ai', text: { es: '¡Hola! Te paso precios y horarios. El sábado hay espacio a las 10:00 y a las 2:00.', en: 'Hi! Here are prices and times. Saturday has 10:00 and 2:00 open.' } }] },
    { title: { es: 'Agenda la cita', en: 'Books the appointment' },
      chat: [{ from: 'client', text: { es: 'A las 10 por favor.', en: '10 please.' } }, { from: 'ai', text: { es: 'Listo, quedó agendada. ✅', en: 'Done, you are booked. ✅' } }] },
    { title: { es: 'Recordatorio automático', en: 'Automatic reminder' },
      chat: [{ from: 'ai', text: { es: 'Te recuerdo tu cita de mañana a las 10:00. ¡Te esperamos!', en: 'Reminder: your appointment is tomorrow at 10:00. See you!' } }] },
    { title: { es: 'Pide la reseña', en: 'Asks for the review' },
      chat: [{ from: 'ai', text: { es: '¡Gracias por venir! ¿Nos dejas tu opinión en Google? ⭐', en: 'Thanks for coming! Would you leave us a Google review? ⭐' } }] },
];

export const IDEAS: { key: string; label: T; items: T[] }[] = [
    { key: 'salon', label: { es: 'Salón y estética', en: 'Salon & beauty' }, items: [
        { es: 'Recordatorio de retoque cuando toca volver', en: 'Touch-up reminder when it is time to come back' },
        { es: 'Instrucciones de cuidado después del servicio', en: 'Aftercare instructions after the service' },
        { es: 'Lista de espera que llena huecos de cancelaciones', en: 'Waitlist that fills cancelled slots' } ] },
    { key: 'barber', label: { es: 'Barbería', en: 'Barbershop' }, items: [
        { es: 'Reservas desde Instagram sin escribirte', en: 'Bookings from Instagram without texting you' },
        { es: 'Aviso a clientes que no vienen hace semanas', en: 'Nudge for clients who have not been back in weeks' },
        { es: 'Pedido de reseña después de cada corte', en: 'Review request after every cut' } ] },
    { key: 'auto', label: { es: 'Taller y servicios', en: 'Auto & home services' }, items: [
        { es: 'Cotizaciones rápidas por mensaje o SMS', en: 'Quick quotes by message or text' },
        { es: 'Aviso cuando el trabajo está listo', en: 'Notice when the job is ready' },
        { es: 'Recordatorio del próximo mantenimiento', en: 'Next maintenance reminder' } ] },
    { key: 'food', label: { es: 'Restaurante', en: 'Restaurant' }, items: [
        { es: 'Respuestas sobre menú, horario y reservas', en: 'Answers about menu, hours and reservations' },
        { es: 'Promos a clientes frecuentes', en: 'Promos for regulars' },
        { es: 'Encuesta y reseña después de la visita', en: 'Survey and review after the visit' } ] },
];

// Real Google reviews of XTek AI LLC (Clientes Reales/Reseñas Google XTEK AI/resenas.json), verbatim.
export const REVIEWS = {
    title: { es: ['Lo que dicen', 'nuestros clientes'], en: ['What our', 'clients say'] },
    profile: { rating: '5.0', count: '8' },
    googleLabel: { es: 'reseñas en Google', en: 'Google reviews' },
    // Google reviews: English originals, Spanish translations. Star-only reviews have no text.
    items: [
        { author: 'Jose lopez', text: {
            en: 'Excellent work. Very professional, creative, and attentive to every detail. The website is modern, fast, and has a very attractive design. 100% recommended for any individual or business needing a professional website.',
            es: 'Excelente trabajo. Muy profesional, creativo y atento a cada detalle. La página web es moderna, rápida y tiene un diseño muy atractivo. 100% recomendado para cualquier persona o negocio que necesite una página web profesional.' } },
        { author: 'Charmander Gamer51', note: 'Inked City Tattoos', text: {
            en: "Excellent work, very professional, and I'm grateful for the work you've done for our tattoo studio, Inked City Tattoos. You've helped us a lot.",
            es: 'Excelente trabajo, muy profesional. Agradezco el trabajo que hicieron para nuestro estudio de tatuajes, Inked City Tattoos. Nos han ayudado mucho.' } },
        { author: 'Franklin Zambrano', note: 'Local Guide', text: {
            en: 'Fantastic and great to work with. I highly recommend Lisandro for all your digital marketing needs.',
            es: 'Fantástico, un gusto trabajar con él. Recomiendo mucho a Lisandro para todo lo que necesites de marketing digital.' } },
        { author: 'elisa lopez', text: {
            en: 'Great service! They helped me grow and organize my small business.',
            es: '¡Excelente servicio! Me ayudaron a hacer crecer y organizar mi pequeño negocio.' } },
        { author: 'Maxi Menatv' },
        { author: 'Emanuel Argueta' },
    ] as { author: string; note?: string; text?: T }[],
};

export type Package = {
    key: string; name: T; for: T; price: string; priceNote: T; monthly?: T; featured?: boolean; badge?: T; split?: boolean; highlight?: T; items: T[];
};

export const PACKAGES_COPY = {
    title: { es: ['Tres paquetes,', 'sin mensualidad obligatoria'], en: ['Three packages,', 'no monthly lock-in'] },
    oneTime: { es: 'pago único', en: 'one-time' },
    from: { es: 'desde', en: 'from' },
    split: { es: '50% al iniciar · 50% al entregar', en: '50% to start · 50% on delivery' },
    addonsTitle: { es: 'Mensual, solo si lo quieres', en: 'Monthly, only if you want it' },
    foot: {
        es: 'Precios en USD. Los créditos de IA y APIs, y la inversión en anuncios, los pagas directo a cada proveedor.',
        en: 'Prices in USD. AI and API credits and ad spend are paid directly to each provider.',
    },
};

// Prices agreed with the owner 2026-12-18. No WhatsApp for now (Meta charges per message).
export const PACKAGES: Package[] = [
    { key: 'presencia', name: { es: 'Presencia Digital', en: 'Digital Presence' }, split: true,
      for: { es: 'Para negocios que todavía no aparecen en Google.', en: 'For businesses that do not show up on Google yet.' },
      price: '$897', priceNote: { es: 'pago único', en: 'one-time' },
      items: [
        { es: 'Diseño de página web bilingüe', en: 'Bilingual website design' },
        { es: 'Hosting y dominio incluidos el primer año', en: 'Hosting and domain included for the first year' },
        { es: 'Google Business Profile configurado y optimizado', en: 'Google Business Profile set up and optimized' },
        { es: 'Conexión con Instagram y Facebook', en: 'Instagram and Facebook connected' },
        { es: 'SEO, AEO y GEO profesional: que te encuentren Google y las IA', en: 'Professional SEO, AEO and GEO: found by Google and by AI' },
        { es: 'Formularios conectados a tu base de datos de clientes', en: 'Forms connected to your lead database' },
        { es: 'De regalo: 1 video editado + 3 posts', en: 'Bonus: 1 edited video + 3 posts' } ] },
    { key: 'crecimiento', name: { es: 'Crecimiento Automatizado', en: 'Automated Growth' }, featured: true, split: true,
      badge: { es: 'El más elegido', en: 'Most popular' },
      for: { es: 'Para atender, agendar y ordenar el negocio sin estar pegado al teléfono.', en: 'To answer, book and organize the business without living on your phone.' },
      price: '$1,797', priceNote: { es: 'pago único', en: 'one-time' },
      items: [
        { es: 'Todo lo de Presencia Digital', en: 'Everything in Digital Presence' },
        { es: 'Auditoría completa de tus procesos administrativos y de venta', en: 'Full audit of your admin and sales processes' },
        { es: 'Manual de operaciones paso a paso, con el mapa de cada proceso, para entrenar a tu equipo', en: 'Step-by-step operations logbook mapping every process, to train your team' },
        { es: 'Agentes de IA de servicio al cliente 24/7 en Instagram y Messenger', en: '24/7 AI customer-service agents on Instagram and Messenger' },
        { es: 'Automatización de reseñas en Google y seguimiento a clientes', en: 'Automated Google review requests and client follow-up' },
        { es: 'De regalo: 3 videos editados + 5 posts', en: 'Bonus: 3 edited videos + 5 posts' } ] },
    { key: 'socio', name: { es: 'Socio Estratégico', en: 'Strategic Partner' },
      for: { es: 'Para dueños que quieren aprender a hacerlo todo y no depender de ninguna agencia.', en: 'For owners who want to learn it all and never depend on an agency.' },
      price: '$3,500', priceNote: { es: 'pago único · 3 meses', en: 'one-time · 3 months' },
      monthly: { es: 'Extiéndelo si quieres: $900/mes', en: 'Extend if you like: $900/mo' },
      highlight: {
          es: 'Te llevas nuestro kit de +40 skills de IA, probadas y ajustadas durante año y medio de trabajo real con clientes: diseño web, SEO e IA, video, voz, anuncios y contenido. Te ahorras meses de prueba y error.',
          en: 'You get our kit of 40+ AI skills, tested and tuned over a year and a half of real client work: web design, SEO and AI, video, voice, ads and content. You skip months of trial and error.' },
      items: [
        { es: 'Consultoría 1 a 1 desde cero, a tu ritmo', en: '1-on-1 coaching from scratch, at your pace' },
        { es: 'Páginas web: cómo se hacen, se optimizan y se conectan', en: 'Websites: how they are built, optimized and connected' },
        { es: 'Edición de video y creación de posts con IA', en: 'Video editing and post creation with AI' },
        { es: 'Cómo conectar todas las herramientas y automatizar', en: 'How to connect every tool and automate' },
        { es: 'Lo básico de Meta Ads', en: 'Meta Ads basics' },
        { es: 'Una inversión a largo plazo: al terminar, tu negocio lo maneja solo', en: 'A long-term investment: when we finish, you run it all yourself' } ] },
];

// Monthly options (owner 2026-12-18): API/AI credits are always paid by the client, never by XTEK.
export const ADDONS: { name: T; price: T }[] = [
    { name: { es: 'Mantenimiento básico de tu web', en: 'Basic website upkeep' }, price: { es: '$55/mes', en: '$55/mo' } },
    { name: { es: 'Mantenimiento + agente de voz IA', en: 'Upkeep + AI voice agent' }, price: { es: '$75/mes', en: '$75/mo' } },
    { name: { es: '5 videos + 5 posts + mantenimiento', en: '5 videos + 5 posts + upkeep' }, price: { es: '$350/mes', en: '$350/mo' } },
    { name: { es: '10 videos + 10 posts + mantenimiento', en: '10 videos + 10 posts + upkeep' }, price: { es: '$495/mes', en: '$495/mo' } },
    { name: { es: 'Anuncios en Facebook e Instagram', en: 'Facebook & Instagram ads' }, price: { es: '$300/mes + inversión', en: '$300/mo + ad spend' } },
];

export const CLOSE = {
    title: { es: ['¿Empezamos', 'esta semana?'], en: ['Shall we start', 'this week?'] },
    sub: {
        es: 'Elige el paquete que más te sirve y lo arrancamos. Si tienes dudas, escríbeme o llámame.',
        en: 'Pick the package that fits you best and we get going. Questions? Call or text me.',
    },
    call: { es: 'Llamar', en: 'Call' },
    text: { es: 'Enviar mensaje', en: 'Send a text' },
    whatsapp: { es: 'Escribir por WhatsApp', en: 'Message on WhatsApp' },
    email: { es: 'Escribir por email', en: 'Send an email' },
    sign: { es: 'Lisandro Orellana · Fundador, Xtek AI', en: 'Lisandro Orellana · Founder, Xtek AI' },
};
