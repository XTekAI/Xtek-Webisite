// The /faq page: the questions business owners most often ask about websites, search (SEO and AEO),
// digital marketing, AI chatbots and automation. Each answer opens with a direct answer and then
// explains it in a few sentences, so people and AI assistants can quote it as a complete answer.
// Brand rule: no prices and no invented figures. English and Spanish are kept in step.

export interface FaqText {
    q: string;
    a: string;
}

export interface FaqItem {
    /** Anchor on the page (/faq#id). */
    id: string;
    en: FaqText;
    es: FaqText;
}

export interface FaqCategory {
    id: string;
    en: { title: string };
    es: { title: string };
    items: FaqItem[];
}

export const FAQ_LAST_UPDATED = '2026-12-07';

export const faqCategories: FaqCategory[] = [
    {
        id: 'websites',
        en: { title: 'Websites' },
        es: { title: 'Páginas web' },
        items: [
            {
                id: 'does-my-business-need-a-website',
                en: {
                    q: 'Does a small business still need a website if it already has social media?',
                    a: 'Yes. Social media profiles are useful, but you do not own them: the platform decides who sees your posts and can change its rules at any time. A website is the one place you fully control, where Google and AI assistants like ChatGPT can read who you are, what you offer and where you work. It is also where you can take bookings, capture leads and show reviews in a way that turns visitors into customers.',
                },
                es: {
                    q: '¿Un negocio pequeño todavía necesita página web si ya tiene redes sociales?',
                    a: 'Sí. Las redes sociales son útiles, pero no son tuyas: la plataforma decide quién ve tus publicaciones y puede cambiar sus reglas en cualquier momento. La página web es el único lugar que controlas por completo, donde Google y asistentes de IA como ChatGPT pueden leer quién eres, qué ofreces y dónde trabajas. También es donde puedes recibir reservas, captar clientes potenciales y mostrar reseñas de forma que los visitantes se conviertan en clientes.',
                },
            },
            {
                id: 'how-much-does-a-website-cost',
                en: {
                    q: 'How much does a business website cost?',
                    a: 'The cost depends on what the website has to do, not just on how many pages it has. A simple informational site costs much less than one with online booking, payments, a customer portal or AI agents connected to it, and content such as copywriting and photos also changes the budget. The most reliable way to get a real number is to define the goals first and then ask for a quote based on them. At Xtek AI we adapt every package to the business after a free consultation.',
                },
                es: {
                    q: '¿Cuánto cuesta una página web para un negocio?',
                    a: 'El costo depende de lo que la página tiene que hacer, no solo de cuántas secciones tiene. Un sitio informativo sencillo cuesta mucho menos que uno con reservas en línea, pagos, un portal de clientes o agentes de IA conectados, y el contenido, como los textos y las fotos, también cambia el presupuesto. La forma más confiable de obtener un número real es definir primero los objetivos y luego pedir una cotización basada en ellos. En Xtek AI adaptamos cada paquete al negocio después de una consulta gratuita.',
                },
            },
            {
                id: 'how-long-does-a-website-take',
                en: {
                    q: 'How long does it take to build a website?',
                    a: 'It depends mostly on the size of the site and on how ready the content is. A focused site for a local business moves much faster than a large site with many services, locations or integrations, and the most common cause of delays is waiting for texts, photos or approvals. A clear plan at the start, with the pages, features and content agreed before design begins, keeps the project on schedule.',
                },
                es: {
                    q: '¿Cuánto tiempo toma hacer una página web?',
                    a: 'Depende sobre todo del tamaño del sitio y de qué tan listo esté el contenido. Un sitio enfocado para un negocio local avanza mucho más rápido que uno grande con muchos servicios, ubicaciones o integraciones, y la causa más común de retrasos es esperar textos, fotos o aprobaciones. Un plan claro desde el inicio, con las páginas, funciones y contenido acordados antes de empezar el diseño, mantiene el proyecto a tiempo.',
                },
            },
            {
                id: 'website-builder-or-professional',
                en: {
                    q: 'Should I use a website builder like Wix or hire a professional?',
                    a: 'A website builder works when you need a basic online presence quickly and have time to maintain it yourself. A professional is worth it when the website has to bring in customers: that takes fast loading, a clear structure for search engines, persuasive copy and features like booking or lead capture connected to your other tools. Many owners start with a builder and move to a custom site once they see that their current one is not generating calls or bookings.',
                },
                es: {
                    q: '¿Me conviene usar un creador de páginas como Wix o contratar a un profesional?',
                    a: 'Un creador de páginas sirve cuando necesitas una presencia básica en internet rápido y tienes tiempo para mantenerla tú mismo. Un profesional vale la pena cuando la página tiene que traer clientes: eso requiere carga rápida, una estructura clara para los buscadores, textos persuasivos y funciones como reservas o captura de clientes conectadas a tus otras herramientas. Muchos dueños empiezan con un creador de páginas y cambian a un sitio a medida cuando ven que el actual no genera llamadas ni reservas.',
                },
            },
            {
                id: 'what-should-a-business-website-include',
                en: {
                    q: 'What should a small business website include?',
                    a: 'At minimum, a clear home page that says what you do and for whom, a page for each main service, an about page, reviews or examples of your work, and an easy way to contact or book with you. It should also include your service area, frequently asked questions and the legal pages your forms need, such as a privacy policy. Every page should have one obvious next step, like calling, booking or requesting a quote.',
                },
                es: {
                    q: '¿Qué debe tener la página web de un negocio pequeño?',
                    a: 'Como mínimo, una página de inicio clara que diga qué haces y para quién, una página para cada servicio principal, una página sobre el negocio, reseñas o ejemplos de tu trabajo y una forma fácil de contactarte o reservar. También debe incluir tu zona de servicio, preguntas frecuentes y las páginas legales que exigen tus formularios, como la política de privacidad. Cada página debe tener un siguiente paso evidente, como llamar, reservar o pedir una cotización.',
                },
            },
            {
                id: 'why-website-not-getting-customers',
                en: {
                    q: 'Why is my website not bringing in customers?',
                    a: 'The most common reasons are that people cannot find it, that it loads slowly on phones, or that visitors do not understand quickly what you offer and what to do next. Other frequent problems are the lack of reviews, contact forms that are too long and pages that never mention the city or area you serve. An audit that checks search visibility, speed and the path from visit to contact usually shows which of these is costing you the most.',
                },
                es: {
                    q: '¿Por qué mi página web no me trae clientes?',
                    a: 'Las razones más comunes son que la gente no la encuentra, que carga lento en el celular o que los visitantes no entienden rápido qué ofreces y qué deben hacer después. Otros problemas frecuentes son la falta de reseñas, formularios de contacto demasiado largos y páginas que nunca mencionan la ciudad o la zona donde trabajas. Una auditoría que revise la visibilidad en buscadores, la velocidad y el camino desde la visita hasta el contacto suele mostrar cuál de estos te está costando más.',
                },
            },
            {
                id: 'mobile-friendly-website',
                en: {
                    q: 'Why does it matter that my website works well on phones?',
                    a: 'Most people looking for a local business search from their phone, often while they are ready to call or book. If the text is small, the buttons are hard to tap or the page takes too long to load, they go back and choose a competitor. Google also evaluates the mobile version of your site first, so a poor mobile experience hurts both your customers and your rankings.',
                },
                es: {
                    q: '¿Por qué importa que mi página funcione bien en el celular?',
                    a: 'La mayoría de las personas que buscan un negocio local lo hacen desde el celular, muchas veces cuando ya están listas para llamar o reservar. Si el texto es pequeño, los botones son difíciles de tocar o la página tarda en cargar, regresan y eligen a un competidor. Google además evalúa primero la versión móvil de tu sitio, así que una mala experiencia en el celular perjudica tanto a tus clientes como a tu posicionamiento.',
                },
            },
        ],
    },
    {
        id: 'seo-aeo',
        en: { title: 'Google and AI search (SEO and AEO)' },
        es: { title: 'Google y buscadores con IA (SEO y AEO)' },
        items: [
            {
                id: 'what-is-seo',
                en: {
                    q: 'What is SEO and how does it help a local business?',
                    a: 'SEO (search engine optimization) is the work of making your website and online profiles easy for search engines to understand and trust, so you appear when people search for what you offer. For a local business it means showing up for searches like "barbershop near me" or "accountant in Trenton", both in the regular results and on Google Maps. It combines technical work on the site, useful content for each service and area, and signals of trust like reviews and a complete Google Business Profile.',
                },
                es: {
                    q: '¿Qué es el SEO y cómo ayuda a un negocio local?',
                    a: 'El SEO (optimización para motores de búsqueda) es el trabajo de hacer que tu página web y tus perfiles en internet sean fáciles de entender y confiables para los buscadores, para que aparezcas cuando la gente busca lo que ofreces. Para un negocio local significa aparecer en búsquedas como "barbería cerca de mí" o "contador en Trenton", tanto en los resultados normales como en Google Maps. Combina trabajo técnico en el sitio, contenido útil para cada servicio y zona, y señales de confianza como reseñas y un perfil de Google Business completo.',
                },
            },
            {
                id: 'what-is-aeo',
                en: {
                    q: 'What is AEO (Answer Engine Optimization)?',
                    a: 'AEO is the practice of preparing your content so AI assistants and answer engines, such as ChatGPT, Google AI Overviews, Gemini and Perplexity, can use it to answer questions and mention your business as a source. It focuses on clear, direct answers to real customer questions, consistent business information across the web, structured data that machines can read, and pages that AI crawlers are allowed to access. It does not replace SEO: it builds on the same foundations and extends them to how people now search by asking questions.',
                },
                es: {
                    q: '¿Qué es el AEO (optimización para motores de respuesta)?',
                    a: 'El AEO es la práctica de preparar tu contenido para que los asistentes de IA y los motores de respuesta, como ChatGPT, los resúmenes con IA de Google, Gemini y Perplexity, puedan usarlo para responder preguntas y mencionar tu negocio como fuente. Se enfoca en respuestas claras y directas a preguntas reales de los clientes, información del negocio coherente en toda la web, datos estructurados que las máquinas puedan leer y páginas a las que los rastreadores de IA tengan permitido entrar. No reemplaza al SEO: se apoya en las mismas bases y las extiende a la forma en que la gente busca ahora, haciendo preguntas.',
                },
            },
            {
                id: 'how-to-appear-in-chatgpt',
                en: {
                    q: 'How can my business appear in ChatGPT and other AI answers?',
                    a: 'AI assistants recommend businesses they can find, understand and verify, so the first step is a website with clear pages for each service and location, plus answers to the questions your customers really ask. Your name, phone, address or service area and hours should match everywhere, from Google Business Profile to directories and social profiles, and you need genuine reviews. Make sure your site lets AI crawlers in, publishes structured data and offers a summary such as an llms.txt file, then check periodically by asking those assistants the questions your customers would ask.',
                },
                es: {
                    q: '¿Cómo puede aparecer mi negocio en ChatGPT y otras respuestas de IA?',
                    a: 'Los asistentes de IA recomiendan negocios que pueden encontrar, entender y verificar, así que el primer paso es una página web con secciones claras para cada servicio y ubicación, y respuestas a las preguntas que tus clientes realmente hacen. Tu nombre, teléfono, dirección o zona de servicio y horario deben coincidir en todas partes, desde el perfil de Google Business hasta directorios y redes sociales, y necesitas reseñas genuinas. Asegúrate de que tu sitio deje entrar a los rastreadores de IA, publique datos estructurados y ofrezca un resumen como un archivo llms.txt, y luego revisa cada cierto tiempo haciendo a esos asistentes las preguntas que harían tus clientes.',
                },
            },
            {
                id: 'is-seo-still-worth-it-with-ai',
                en: {
                    q: 'Is SEO still worth it now that people use AI to search?',
                    a: 'Yes, because AI assistants rely heavily on the same signals that SEO builds: pages that search engines can crawl, content that answers questions clearly and a business that other sites and reviews confirm. Many AI answers are generated from search results, so a business that ranks well is also more likely to be cited. What changes is the format: content now needs direct answers, clear structure and up-to-date facts, not just keywords.',
                },
                es: {
                    q: '¿Todavía vale la pena el SEO ahora que la gente busca con IA?',
                    a: 'Sí, porque los asistentes de IA dependen en gran parte de las mismas señales que construye el SEO: páginas que los buscadores pueden rastrear, contenido que responde preguntas con claridad y un negocio que otros sitios y reseñas confirman. Muchas respuestas de IA se generan a partir de resultados de búsqueda, así que un negocio que se posiciona bien también tiene más probabilidades de ser citado. Lo que cambia es el formato: el contenido ahora necesita respuestas directas, una estructura clara y datos actualizados, no solo palabras clave.',
                },
            },
            {
                id: 'how-long-does-seo-take',
                en: {
                    q: 'How long does it take to see results from SEO?',
                    a: 'SEO is a gradual process: technical fixes and an optimized Google Business Profile can show improvements first, while content and authority keep building over the following months. How fast you move depends on your competition, on how strong your site already is and on how consistently new content and reviews are added. Be wary of anyone who guarantees a first-place ranking, because no one controls how Google or AI assistants rank results.',
                },
                es: {
                    q: '¿Cuánto tiempo tarda el SEO en dar resultados?',
                    a: 'El SEO es un proceso gradual: los arreglos técnicos y un perfil de Google Business optimizado pueden mostrar mejoras primero, mientras que el contenido y la autoridad se siguen construyendo en los meses siguientes. La rapidez depende de tu competencia, de qué tan fuerte sea ya tu sitio y de la constancia con que se agreguen contenido nuevo y reseñas. Desconfía de quien te garantice el primer lugar, porque nadie controla cómo Google o los asistentes de IA ordenan los resultados.',
                },
            },
            {
                id: 'google-business-profile',
                en: {
                    q: 'Why is my Google Business Profile so important?',
                    a: 'Your Google Business Profile is what appears on Google Maps and in the local results, often before any website, so for many customers it is their first impression of your business. A complete profile with the right categories, services, hours, photos and frequent reviews helps you appear in "near me" searches and gives AI assistants reliable facts about you. Replying to reviews and keeping the information up to date also shows customers and Google that the business is active.',
                },
                es: {
                    q: '¿Por qué es tan importante mi perfil de Google Business?',
                    a: 'Tu perfil de Google Business es lo que aparece en Google Maps y en los resultados locales, muchas veces antes que cualquier página web, así que para muchos clientes es la primera impresión de tu negocio. Un perfil completo, con las categorías, servicios, horarios, fotos correctos y reseñas frecuentes, te ayuda a aparecer en las búsquedas "cerca de mí" y da a los asistentes de IA datos confiables sobre ti. Responder a las reseñas y mantener la información actualizada también muestra a los clientes y a Google que el negocio está activo.',
                },
            },
        ],
    },
    {
        id: 'marketing',
        en: { title: 'Digital marketing and ads' },
        es: { title: 'Marketing digital y anuncios' },
        items: [
            {
                id: 'best-marketing-for-small-business',
                en: {
                    q: 'What is the best way to market a small business online?',
                    a: 'There is no single best channel, but most local businesses get the strongest results from a solid foundation first: a website that converts, a complete Google Business Profile and a steady flow of reviews. On top of that, paid ads bring customers faster, social media keeps you visible to people who already know you, and email or text follow-ups bring past customers back. The right mix depends on where your customers look for businesses like yours and on how quickly you need results.',
                },
                es: {
                    q: '¿Cuál es la mejor forma de promocionar un negocio pequeño en internet?',
                    a: 'No hay un único canal ideal, pero la mayoría de los negocios locales obtienen los mejores resultados construyendo primero una base sólida: una página web que convierta, un perfil de Google Business completo y un flujo constante de reseñas. Sobre esa base, los anuncios pagados traen clientes más rápido, las redes sociales te mantienen visible para quienes ya te conocen y los seguimientos por correo o mensaje de texto hacen que los clientes anteriores regresen. La combinación correcta depende de dónde buscan tus clientes negocios como el tuyo y de qué tan rápido necesitas resultados.',
                },
            },
            {
                id: 'google-ads-or-facebook-ads',
                en: {
                    q: 'Should I advertise on Google or on Facebook and Instagram?',
                    a: 'Google Ads reach people who are already searching for what you offer, so they usually work best for urgent or high-intent services like repairs, legal help or appointments. Facebook and Instagram ads reach people based on their interests and location before they search, which works well for visual businesses, promotions and building demand. Many businesses use both, but it is wise to start with the channel that matches how your customers decide and to measure the cost of each real lead, not just clicks.',
                },
                es: {
                    q: '¿Me conviene anunciarme en Google o en Facebook e Instagram?',
                    a: 'Los anuncios de Google llegan a personas que ya están buscando lo que ofreces, así que suelen funcionar mejor para servicios urgentes o de alta intención, como reparaciones, ayuda legal o citas. Los anuncios de Facebook e Instagram llegan a las personas según sus intereses y ubicación antes de que busquen, lo que funciona bien para negocios visuales, promociones y para generar demanda. Muchos negocios usan ambos, pero conviene empezar por el canal que coincide con cómo deciden tus clientes y medir el costo de cada cliente potencial real, no solo de los clics.',
                },
            },
            {
                id: 'hire-marketing-agency',
                en: {
                    q: 'Is it worth hiring a marketing agency for a small business?',
                    a: 'It is worth it when marketing is taking time you should spend running the business, or when what you are doing now is not producing customers. A good agency brings experience across channels, tools and data that would be expensive to build alone, and it should explain clearly what it will do and how results will be measured. Before hiring, ask for real examples of similar work, who will handle your account and how you will see the numbers each month.',
                },
                es: {
                    q: '¿Vale la pena contratar una agencia de marketing para un negocio pequeño?',
                    a: 'Vale la pena cuando el marketing te quita tiempo que deberías dedicar a dirigir el negocio, o cuando lo que haces ahora no está trayendo clientes. Una buena agencia aporta experiencia en distintos canales, herramientas y datos que serían caros de desarrollar por tu cuenta, y debe explicarte con claridad qué hará y cómo se medirán los resultados. Antes de contratar, pide ejemplos reales de trabajos parecidos, pregunta quién manejará tu cuenta y cómo verás los números cada mes.',
                },
            },
            {
                id: 'how-to-get-more-reviews',
                en: {
                    q: 'How can I get more Google reviews?',
                    a: 'The most effective way is to ask every satisfied customer at the right moment, right after a good experience, with a direct link that opens the review form. Automating that request by text or email after each visit makes it consistent instead of depending on someone remembering to ask. Never buy reviews or offer rewards in exchange for positive ones, because it breaks Google\'s rules and can get reviews removed; reply to every review, good or bad, to show you care.',
                },
                es: {
                    q: '¿Cómo puedo conseguir más reseñas en Google?',
                    a: 'La forma más efectiva es pedirla a cada cliente satisfecho en el momento justo, después de una buena experiencia, con un enlace directo que abra el formulario de reseña. Automatizar esa solicitud por mensaje de texto o correo después de cada visita la vuelve constante, en lugar de depender de que alguien se acuerde de pedirla. Nunca compres reseñas ni ofrezcas premios a cambio de reseñas positivas, porque va contra las reglas de Google y pueden eliminarlas; responde a todas las reseñas, buenas o malas, para mostrar que te importa.',
                },
            },
            {
                id: 'social-media-for-business',
                en: {
                    q: 'How often should my business post on social media?',
                    a: 'Consistency matters more than volume: a realistic schedule you can keep every week works better than posting a lot for a month and then disappearing. The content should show your real work, answer common questions and give people a reason to contact you, not just promote. AI tools can help plan, write and design posts faster, but a human should review them so they keep your voice and your facts right.',
                },
                es: {
                    q: '¿Cada cuánto debería publicar mi negocio en redes sociales?',
                    a: 'La constancia importa más que la cantidad: un calendario realista que puedas mantener cada semana funciona mejor que publicar mucho durante un mes y luego desaparecer. El contenido debe mostrar tu trabajo real, responder preguntas comunes y dar a la gente un motivo para contactarte, no solo promocionar. Las herramientas de IA pueden ayudar a planear, escribir y diseñar publicaciones más rápido, pero una persona debe revisarlas para que mantengan tu voz y tus datos correctos.',
                },
            },
        ],
    },
    {
        id: 'ai-agents-chatbots',
        en: { title: 'AI chatbots and AI agents' },
        es: { title: 'Chatbots y agentes de IA' },
        items: [
            {
                id: 'what-is-an-ai-chatbot',
                en: {
                    q: 'What can an AI chatbot do for a small business?',
                    a: 'An AI chatbot answers customer questions instantly at any hour, on your website, social media messages or text, using information about your business. It can also capture leads, collect the details of a request and book appointments, then pass the conversation to a person when it needs a human decision. The goal is that no customer waits or gets lost after hours, while your team spends less time repeating the same answers.',
                },
                es: {
                    q: '¿Qué puede hacer un chatbot de IA por un negocio pequeño?',
                    a: 'Un chatbot de IA responde al instante las preguntas de los clientes a cualquier hora, en tu página web, en los mensajes de redes sociales o por texto, usando información de tu negocio. También puede captar clientes potenciales, recopilar los detalles de una solicitud y agendar citas, y luego pasar la conversación a una persona cuando hace falta una decisión humana. El objetivo es que ningún cliente espere ni se pierda fuera del horario, mientras tu equipo pasa menos tiempo repitiendo las mismas respuestas.',
                },
            },
            {
                id: 'chatbot-vs-ai-agent',
                en: {
                    q: 'What is the difference between a chatbot and an AI agent?',
                    a: 'A traditional chatbot follows fixed scripts or answers questions from a set of information. An AI agent goes further: it understands what the person wants and can take actions in your systems, such as checking availability, booking an appointment, updating your CRM or sending a follow-up. In practice, many modern business assistants combine both, answering questions and completing simple tasks, with rules about when a human must step in.',
                },
                es: {
                    q: '¿Cuál es la diferencia entre un chatbot y un agente de IA?',
                    a: 'Un chatbot tradicional sigue guiones fijos o responde preguntas a partir de un conjunto de información. Un agente de IA va más allá: entiende lo que la persona quiere y puede realizar acciones en tus sistemas, como revisar disponibilidad, agendar una cita, actualizar tu CRM o enviar un seguimiento. En la práctica, muchos asistentes modernos para negocios combinan ambas cosas, responden preguntas y completan tareas sencillas, con reglas sobre cuándo debe intervenir una persona.',
                },
            },
            {
                id: 'will-ai-chatbot-sound-robotic',
                en: {
                    q: 'Will an AI chatbot sound robotic or give wrong answers to my customers?',
                    a: 'A well-built assistant uses your own information, tone and policies, so it sounds like your business and not like a generic bot. Mistakes are controlled by limiting what it is allowed to answer, giving it approved information to work from and sending sensitive or unclear cases to a person. It should also be reviewed during the first weeks, when real conversations show what needs adjusting.',
                },
                es: {
                    q: '¿Un chatbot de IA va a sonar robótico o dar respuestas equivocadas a mis clientes?',
                    a: 'Un asistente bien construido usa tu propia información, tu tono y tus políticas, así que suena como tu negocio y no como un bot genérico. Los errores se controlan limitando lo que tiene permitido responder, dándole información aprobada para trabajar y enviando a una persona los casos delicados o poco claros. También debe revisarse durante las primeras semanas, cuando las conversaciones reales muestran qué hay que ajustar.',
                },
            },
            {
                id: 'ai-voice-receptionist',
                en: {
                    q: 'Can AI answer my business phone calls?',
                    a: 'Yes. An AI voice receptionist can answer calls at any hour, respond to common questions, take messages, qualify the caller and book appointments in your calendar. It is especially useful for businesses that miss calls while they are working with customers, because every missed call can be a lost job. Calls that need a person can be transferred or followed up quickly with the details already collected.',
                },
                es: {
                    q: '¿La IA puede contestar las llamadas de mi negocio?',
                    a: 'Sí. Una recepcionista de voz con IA puede contestar llamadas a cualquier hora, responder preguntas comunes, tomar mensajes, calificar a quien llama y agendar citas en tu calendario. Es especialmente útil para negocios que pierden llamadas mientras atienden a sus clientes, porque cada llamada perdida puede ser un trabajo perdido. Las llamadas que necesitan a una persona se pueden transferir o atender rápido después, con los datos ya recopilados.',
                },
            },
            {
                id: 'is-ai-safe-for-customer-data',
                en: {
                    q: 'Is it safe to use AI with my customers\' data?',
                    a: 'It can be, as long as the tools are chosen and configured carefully. Ask any provider which AI services will see your data, whether that data can be used to train their models, where it is stored and who on their team can access it. Connect only the information each task needs, keep the accounts in your business\'s name and follow the privacy rules that apply to your industry. At Xtek AI we explain which tools will handle your data before anything is connected.',
                },
                es: {
                    q: '¿Es seguro usar IA con los datos de mis clientes?',
                    a: 'Puede serlo, siempre que las herramientas se elijan y configuren con cuidado. Pregunta a cualquier proveedor qué servicios de IA verán tus datos, si pueden usarse para entrenar sus modelos, dónde se guardan y quién de su equipo tiene acceso. Conecta solo la información que necesita cada tarea, mantén las cuentas a nombre de tu negocio y sigue las normas de privacidad que aplican a tu industria. En Xtek AI explicamos qué herramientas manejarán tus datos antes de conectar cualquier cosa.',
                },
            },
            {
                id: 'will-ai-replace-employees',
                en: {
                    q: 'Will AI replace my employees?',
                    a: 'For most small businesses, AI works best taking over repetitive tasks, such as answering the same questions, typing data, sending reminders and following up, so the team can focus on customers and on work that needs judgment. It does not replace the experience, relationships and decisions that make your business good. The businesses that benefit most use AI to let the same team serve more customers with less stress.',
                },
                es: {
                    q: '¿La IA va a reemplazar a mis empleados?',
                    a: 'Para la mayoría de los negocios pequeños, la IA funciona mejor encargándose de tareas repetitivas, como responder las mismas preguntas, capturar datos, enviar recordatorios y hacer seguimientos, para que el equipo se concentre en los clientes y en el trabajo que necesita criterio. No reemplaza la experiencia, las relaciones ni las decisiones que hacen bueno a tu negocio. Los negocios que más se benefician usan la IA para que el mismo equipo atienda a más clientes con menos estrés.',
                },
            },
        ],
    },
    {
        id: 'automation',
        en: { title: 'Business automation' },
        es: { title: 'Automatización del negocio' },
        items: [
            {
                id: 'what-is-business-automation',
                en: {
                    q: 'What is business process automation?',
                    a: 'Business process automation means letting software handle tasks that follow the same steps every time, like sending invoices, confirming appointments, moving leads into a CRM or posting reminders. AI adds the ability to handle tasks that involve reading or writing, such as sorting emails, extracting data from documents or drafting replies. The result is fewer manual steps, fewer mistakes and work that keeps moving even when no one is at the desk.',
                },
                es: {
                    q: '¿Qué es la automatización de procesos de negocio?',
                    a: 'La automatización de procesos significa dejar que un software se encargue de tareas que siguen los mismos pasos cada vez, como enviar facturas, confirmar citas, pasar clientes potenciales a un CRM o enviar recordatorios. La IA agrega la capacidad de manejar tareas que implican leer o escribir, como clasificar correos, sacar datos de documentos o redactar respuestas. El resultado son menos pasos manuales, menos errores y trabajo que sigue avanzando aunque no haya nadie en la oficina.',
                },
            },
            {
                id: 'what-to-automate-first',
                en: {
                    q: 'What should a small business automate first?',
                    a: 'Start with the tasks that happen often, follow the same steps and cost you customers or hours when they are late: responding to new leads, confirming and reminding appointments, requesting reviews and sending invoices are common first choices. Choose one process, measure how much time or how many customers it was losing, and automate it well before moving to the next. An audit of how your business handles calls, messages, bookings and payments today usually reveals the best starting point.',
                },
                es: {
                    q: '¿Qué debería automatizar primero un negocio pequeño?',
                    a: 'Empieza por las tareas que pasan seguido, siguen los mismos pasos y te cuestan clientes u horas cuando se retrasan: responder a nuevos clientes potenciales, confirmar y recordar citas, pedir reseñas y enviar facturas son opciones comunes para empezar. Elige un proceso, mide cuánto tiempo o cuántos clientes estaba perdiendo y automatízalo bien antes de pasar al siguiente. Una auditoría de cómo tu negocio maneja hoy las llamadas, mensajes, reservas y pagos suele mostrar el mejor punto de partida.',
                },
            },
            {
                id: 'automation-with-current-tools',
                en: {
                    q: 'Do I need to change my current software to automate my business?',
                    a: 'Usually not. Most automation connects the tools you already use, like your calendar, email, CRM, accounting software, forms and messaging apps, so they share information without retyping. Sometimes a tool is too closed to connect or no longer fits, and then it makes sense to replace it, but that should be a clear decision explained to you, not a requirement from the start.',
                },
                es: {
                    q: '¿Tengo que cambiar mi software actual para automatizar mi negocio?',
                    a: 'Normalmente no. La mayoría de las automatizaciones conectan las herramientas que ya usas, como tu calendario, correo, CRM, programa de contabilidad, formularios y aplicaciones de mensajería, para que compartan información sin volver a escribirla. A veces una herramienta es demasiado cerrada para conectarse o ya no sirve, y entonces tiene sentido reemplazarla, pero debe ser una decisión clara que te expliquen, no un requisito desde el principio.',
                },
            },
            {
                id: 'is-automation-only-for-big-companies',
                en: {
                    q: 'Is AI automation only for big companies?',
                    a: 'No. Small businesses often benefit the most, because a few people handle sales, service and administration at the same time, and every hour saved goes back to customers. Many automations are simple to set up and use tools a small business already pays for. The key is to start with one process that clearly hurts today instead of trying to automate everything at once.',
                },
                es: {
                    q: '¿La automatización con IA es solo para empresas grandes?',
                    a: 'No. Los negocios pequeños muchas veces son los que más se benefician, porque pocas personas manejan al mismo tiempo las ventas, la atención y la administración, y cada hora ahorrada vuelve a los clientes. Muchas automatizaciones son sencillas de poner en marcha y usan herramientas que un negocio pequeño ya paga. La clave es empezar por un proceso que hoy duela claramente, en lugar de intentar automatizarlo todo a la vez.',
                },
            },
        ],
    },
    {
        id: 'working-with-xtek',
        en: { title: 'Working with Xtek AI' },
        es: { title: 'Trabajar con Xtek AI' },
        items: [
            {
                id: 'what-does-xtek-ai-do',
                en: {
                    q: 'What does Xtek AI do?',
                    a: 'Xtek AI is an AI implementation agency based in New Jersey, USA, founded by Lisandro Orellana. We help businesses automate workflows, accounting and admin work, deploy AI agents and chatbots, and grow with websites, SEO, AEO and digital marketing. We also build apps for local businesses, such as MyLoyalink, a digital loyalty card for Apple Wallet and Google Wallet.',
                },
                es: {
                    q: '¿Qué hace Xtek AI?',
                    a: 'Xtek AI es una agencia de implementación de inteligencia artificial con sede en Nueva Jersey, Estados Unidos, fundada por Lisandro Orellana. Ayudamos a los negocios a automatizar procesos, contabilidad y tareas administrativas, a implementar agentes y chatbots de IA, y a crecer con páginas web, SEO, AEO y marketing digital. También creamos aplicaciones para negocios locales, como MyLoyalink, una tarjeta de lealtad digital para Apple Wallet y Google Wallet.',
                },
            },
            {
                id: 'where-does-xtek-ai-work',
                en: {
                    q: 'Does Xtek AI only work with businesses in New Jersey?',
                    a: 'No. We are based in New Jersey, but most projects run over video calls, so we work with businesses anywhere in the United States. When a client is close enough, we are happy to meet in person.',
                },
                es: {
                    q: '¿Xtek AI solo trabaja con negocios de Nueva Jersey?',
                    a: 'No. Estamos en Nueva Jersey, pero la mayoría de los proyectos se trabajan por videollamada, así que trabajamos con negocios en cualquier parte de Estados Unidos. Cuando el cliente está lo bastante cerca, con gusto nos reunimos en persona.',
                },
            },
            {
                id: 'does-xtek-ai-speak-spanish',
                en: {
                    q: 'Does Xtek AI work in Spanish?',
                    a: 'Yes. Our team works in English and Spanish, and we can build websites, chatbots, emails and automations that serve your customers in both languages. This is especially useful for businesses whose customers prefer to be served in Spanish.',
                },
                es: {
                    q: '¿Xtek AI trabaja en español?',
                    a: 'Sí. Nuestro equipo trabaja en inglés y en español, y podemos crear páginas web, chatbots, correos y automatizaciones que atiendan a tus clientes en ambos idiomas. Esto es especialmente útil para negocios cuyos clientes prefieren que los atiendan en español.',
                },
            },
            {
                id: 'how-do-projects-start',
                en: {
                    q: 'How does a project with Xtek AI start?',
                    a: 'It starts with a free consultation where we learn how your business works today and what you want to improve. Then we review where time and customers are being lost, propose a plan adapted to your business and agree on priorities before building anything. After launch, we watch the first weeks closely and keep improving the system with you.',
                },
                es: {
                    q: '¿Cómo empieza un proyecto con Xtek AI?',
                    a: 'Empieza con una consulta gratuita en la que conocemos cómo funciona hoy tu negocio y qué quieres mejorar. Después revisamos dónde se pierden tiempo y clientes, proponemos un plan adaptado a tu negocio y acordamos las prioridades antes de construir nada. Después del lanzamiento, seguimos de cerca las primeras semanas y continuamos mejorando el sistema contigo.',
                },
            },
            {
                id: 'how-to-contact-xtek-ai',
                en: {
                    q: 'How can I contact Xtek AI?',
                    a: 'You can book a free call directly on our calendar, fill in the contact form on our home page, email tekmanager@xtekai.com or call +1 609-912-6800. We reply in English or Spanish, whichever you prefer.',
                },
                es: {
                    q: '¿Cómo puedo contactar a Xtek AI?',
                    a: 'Puedes agendar una llamada gratuita directamente en nuestro calendario, llenar el formulario de contacto de nuestra página de inicio, escribir a tekmanager@xtekai.com o llamar al +1 609-912-6800. Respondemos en inglés o en español, como prefieras.',
                },
            },
        ],
    },
];

/** Every question, in one language, for the FAQPage structured data and the search index. */
export const allFaqs = (lang: 'en' | 'es') => faqCategories.flatMap((c) => c.items.map((i) => i[lang]));
