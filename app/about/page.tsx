import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Handshake, Languages, Linkedin, MapPin, MessageSquare, Search, Wrench } from 'lucide-react';
import { services } from '../../content/services';
import Bi from '../../components/Bi';
import JsonLd from '../../components/JsonLd';
import ContactSection from '../../components/ContactSection';
import LiquidBackdrop from '../../components/LiquidBackdrop';
import FounderPortrait from '../../components/FounderPortrait';
import { FOUNDER, breadcrumbJsonLd, buildMetadata, webPageJsonLd } from '../../lib/seo';

// Our story. Rules: no founding year (owner's request), no invented figures, no stock photos posing as the
// team. Only real facts: who we are, what we build, how we work and who we work with.
const TITLE = 'About Xtek AI: Our Story and How We Work';
const DESCRIPTION =
    'Xtek AI is a New Jersey team that builds websites, AI agents and automations for local businesses. Our story, how we work and who we work with.';

export const metadata: Metadata = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: '/about',
});

const STEPS = [
    { icon: <MessageSquare className="w-5 h-5" />, en: ['A real conversation', 'We start with a call to understand how your business runs today: where customers come from, what eats your time and what you want to grow.'], es: ['Una conversación de verdad', 'Empezamos con una llamada para entender cómo funciona hoy tu negocio: de dónde llegan los clientes, qué te quita tiempo y qué quieres hacer crecer.'] },
    { icon: <Search className="w-5 h-5" />, en: ['An honest audit', 'Before building anything, we look at your process step by step and tell you what is worth automating first, and what is not.'], es: ['Una auditoría honesta', 'Antes de construir nada, revisamos tu proceso paso a paso y te decimos qué vale la pena automatizar primero, y qué no.'] },
    { icon: <Wrench className="w-5 h-5" />, en: ['We build it for you', 'Website, AI agents, booking, follow-ups or marketing: we set it up and connect it to the tools you already use.'], es: ['Lo construimos por ti', 'Web, agentes de IA, reservas, seguimientos o marketing: lo dejamos funcionando y conectado con las herramientas que ya usas.'] },
    { icon: <Handshake className="w-5 h-5" />, en: ['We stay with you', 'After launch we keep improving it with you. Systems change, businesses grow, and you should never be left alone with a tool you don’t understand.'], es: ['Te acompañamos', 'Después del lanzamiento lo seguimos mejorando contigo. Los sistemas cambian, los negocios crecen, y nunca deberías quedarte solo con una herramienta que no entiendes.'] },
];

const VALUES = [
    { en: ['Plain language', 'No jargon. If we can’t explain what a system does in simple words, we don’t build it.'], es: ['Lenguaje claro', 'Sin tecnicismos. Si no podemos explicar en palabras simples qué hace un sistema, no lo construimos.'] },
    { en: ['No inflated promises', 'We tell you what a system is designed to do. We don’t sell magic numbers.'], es: ['Sin promesas infladas', 'Te decimos para qué está hecho cada sistema. No vendemos cifras mágicas.'] },
    { en: ['Built around the owner', 'Every package is adapted to your business, your team and your budget, not the other way around.'], es: ['Pensado para el dueño', 'Cada paquete se adapta a tu negocio, tu equipo y tu presupuesto, no al revés.'] },
];

export default function AboutPage() {
    const ordered = [...services].sort((a, b) => a.homeIndex - b.homeIndex);
    return (
        <>
            <JsonLd
                data={[
                    webPageJsonLd(TITLE, DESCRIPTION, '/about', '2026-12-15'),
                    breadcrumbJsonLd([
                        { name: 'Home', path: '/' },
                        { name: 'About', path: '/about' },
                    ]),
                ]}
            />
            <div className="relative isolate pt-32 pb-8 px-6 max-w-5xl mx-auto">
                <LiquidBackdrop />
                <header className="text-center mb-16">
                    <p className="text-sm font-semibold tracking-wider text-primary-light uppercase mb-4"><Bi en="About us" es="Sobre nosotros" /></p>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text leading-tight">
                        <Bi en="We build the systems local businesses never had time to build" es="Construimos los sistemas que los negocios locales nunca tuvieron tiempo de armar" />
                    </h1>
                    <p className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
                        <Bi
                            en="Xtek AI is a New Jersey team that builds websites, AI agents and automations for small and mid-sized businesses, in English and Spanish."
                            es="Xtek AI es un equipo de New Jersey que construye páginas web, agentes de IA y automatizaciones para pequeñas y medianas empresas, en inglés y en español."
                        />
                    </p>
                </header>

                <section className="liquid-glass p-8 md:p-12 mb-16">
                    <h2 className="text-3xl font-bold text-white mb-6"><Bi en="Our story" es="Nuestra historia" /></h2>
                    <div className="space-y-5 text-lg text-white/70 leading-relaxed">
                        <p>
                            <Bi
                                en="Xtek AI started with something we kept seeing in the businesses around us. The salon owner with a client in the chair while the phone rings. The mechanic under a car while a new customer waits for a quote. The contractor answering messages at eleven at night. Good businesses, losing customers to things that have nothing to do with the quality of their work."
                                es="Xtek AI nació de algo que veíamos una y otra vez en los negocios de nuestro alrededor. La dueña del salón con una clienta en la silla mientras suena el teléfono. El mecánico debajo de un carro mientras un cliente nuevo espera un presupuesto. El contratista contestando mensajes a las once de la noche. Buenos negocios que pierden clientes por cosas que no tienen nada que ver con la calidad de su trabajo."
                            />
                        </p>
                        <p>
                            <Bi
                                en="Big companies solve this with whole teams for marketing, customer service and operations. Most local owners do it all themselves. We started Xtek AI to give them the same kind of systems: a website that books, an assistant that answers when they can’t, follow-ups that go out on time, and marketing that brings the right people."
                                es="Las grandes empresas lo resuelven con equipos enteros de marketing, atención al cliente y operaciones. La mayoría de los dueños locales lo hacen todo solos. Creamos Xtek AI para darles el mismo tipo de sistemas: una web que agenda citas, un asistente que contesta cuando ellos no pueden, seguimientos que salen a tiempo y un marketing que atrae a la gente correcta."
                            />
                        </p>
                        <p>
                            <Bi
                                en="Our background is in technology, automation and digital marketing, and we work in English and Spanish because many of the businesses we serve do too. We have built for auto repair shops, hair salons, tattoo studios and local food businesses, and you can see some of that work in our client stories."
                                es="Venimos de la tecnología, la automatización y el marketing digital, y trabajamos en inglés y en español porque muchos de los negocios que atendemos también lo hacen. Hemos trabajado con talleres mecánicos, salones de belleza, estudios de tatuajes y negocios de comida locales, y parte de ese trabajo lo puedes ver en nuestras historias de clientes."
                            />{' '}
                            <Link href="/stories" className="text-primary-light underline underline-offset-2 hover:text-accent"><Bi en="See client stories" es="Ver historias de clientes" /></Link>.
                        </p>
                    </div>
                </section>

                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-white mb-3 text-center"><Bi en="What we do" es="Lo que hacemos" /></h2>
                    <p className="text-white/60 text-center max-w-2xl mx-auto mb-8">
                        <Bi en="Six services that work together. Each one has its own page with the details." es="Seis servicios que trabajan juntos. Cada uno tiene su propia página con los detalles." />
                    </p>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {ordered.map((s) => (
                            <Link key={s.slug} href={`/services/${s.slug}`} className="liquid-glass p-5 group flex items-center justify-between gap-3">
                                <span className="font-semibold text-white group-hover:text-accent transition-colors"><Bi en={s.en.name} es={s.es.name} /></span>
                                <ArrowRight className="w-4 h-4 text-primary-light shrink-0" />
                            </Link>
                        ))}
                    </div>
                    <p className="text-center mt-6">
                        <Link href="/services" className="text-primary-light underline underline-offset-2 hover:text-accent"><Bi en="See all services" es="Ver todos los servicios" /></Link>
                    </p>
                </section>

                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-white mb-8 text-center"><Bi en="How we work" es="Cómo trabajamos" /></h2>
                    <ol className="grid md:grid-cols-2 gap-6">
                        {STEPS.map((s, i) => (
                            <li key={i} className="liquid-glass p-6">
                                <span className="text-primary-light inline-flex items-center gap-2 text-sm font-semibold mb-3">{s.icon} {i + 1}</span>
                                <h3 className="text-xl font-semibold text-white mb-2"><Bi en={s.en[0]} es={s.es[0]} /></h3>
                                <p className="text-white/60"><Bi en={s.en[1]} es={s.es[1]} /></p>
                            </li>
                        ))}
                    </ol>
                    <div className="mt-6 flex flex-wrap justify-center gap-6 text-white/60 text-sm">
                        <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-primary-light" /><Bi en="Based in New Jersey, US. We meet by video call, and in person when you're nearby." es="Con base en New Jersey, US. Nos reunimos por videollamada, y en persona si estás cerca." /></span>
                        <span className="inline-flex items-center gap-2"><Languages className="w-4 h-4 text-primary-light" /><Bi en="English and Spanish" es="Inglés y español" /></span>
                    </div>
                </section>

                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-white mb-8 text-center"><Bi en="What we believe" es="En qué creemos" /></h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {VALUES.map((v, i) => (
                            <div key={i} className="liquid-glass p-6">
                                <h3 className="text-lg font-semibold text-white mb-2"><Bi en={v.en[0]} es={v.es[0]} /></h3>
                                <p className="text-white/60"><Bi en={v.en[1]} es={v.es[1]} /></p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="grid md:grid-cols-[0.9fr_1.1fr] items-center gap-8 md:gap-12 mb-8 border-t border-white/10 pt-12">
                    <FounderPortrait className="aspect-[4/5] w-full max-w-md mx-auto rounded-2xl" />
                    <div className="pb-6">
                    <p className="text-sm font-semibold tracking-wider text-primary-light uppercase mb-2"><Bi en="Founder" es="Fundador" /></p>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">{FOUNDER.name}</h2>
                    <p className="text-white/60 mb-4"><Bi en="Founder & CEO, Xtek AI" es="Fundador y CEO, Xtek AI" /></p>
                    <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary-light hover:text-accent">
                        <Linkedin className="w-4 h-4" /> <Bi en="Connect on LinkedIn" es="Conecta en LinkedIn" />
                    </a>
                    </div>
                </section>
            </div>
            <ContactSection />
        </>
    );
}
