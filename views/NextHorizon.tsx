"use client";

import PhoneField from '../components/PhoneField';
import { DEFAULT_PHONE_COUNTRY, isValidEmail, isValidPersonName, isValidPhone, sanitizePersonName, toE164 } from '../lib/formValidation';
import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { handleSmoothScroll } from '../lib/utils';
import { MagnetizeButton } from '../components/ui/magnetize-button';
import NeuralBackground from '../components/ui/flow-field-background';

import ContactConsentFields from '../components/ContactConsentFields';
import Honeypot from '../components/Honeypot';
import TurnstileWidget, { type TurnstileWidgetHandle } from '../components/TurnstileWidget';
import { buildConsentRecord, emptyConsent, hasRequiredConsent, type ContactConsent } from '../lib/contactConsent';
import { submitLead } from '../lib/submitLead';
import { CONTACT } from '../lib/seo';

/* ─────────────────────── COPY (EN / ES) ─────────────────────── */
const NH = {
    en: {
        fillAll: 'Please fill in all required fields.',
        another: 'Submit another request',
        fullName: 'Full Name *',
        organization: 'Organization *',
        orgPlaceholder: 'City of Springfield',
        email: 'Email *',
        phone: 'Phone *',
        sector: 'Sector',
        sectors: [['', 'Select your sector...'], ['government', 'Government / Municipal'], ['healthcare', 'Healthcare / Hospital'], ['corporate', 'Corporate / Enterprise'], ['legal', 'Legal / Law Firm'], ['education', 'Education'], ['other', 'Other']],
        prefLang: 'Preferred Language',
        description: 'Brief Description',
        descPlaceholder: 'What are your primary needs?',
        submit: 'Request a Private Consultation',
        badge: 'Enterprise-Grade Security Platform',
        h1a: 'Secure private AI platform:',
        h1b: 'your organization’s internal fortress',
        heroSub: 'Next Horizon is a closed-loop communication and AI platform that replaces insecure email chains with departmentally siloed, internally hosted infrastructure — purpose-built for government, healthcare, and corporate environments.',
        schedule: 'Schedule a Private Consultation',
        seeArch: 'See the Architecture',
        stats: [['Zero', 'External Exposure'], ['100%', 'Internal Hosting'], ['AES-256', 'Encryption Standard'], ['24/7', 'Monitoring & Uptime']],
        archBadge: 'Security Architecture',
        archTitle: 'The Closed-Loop Model',
        archSub: 'Unlike cloud-based collaboration tools that route your data through third-party servers, Next Horizon keeps every byte within your organization’s perimeter. No external exposure. No third-party access. No compromises.',
        arch: [
            ['Internal-Only Network', 'All data lives on your hardware, behind your firewall. No SaaS dependency, no vendor lock-in, no external routing of sensitive information.'],
            ['End-to-End Encryption', 'AES-256 encryption at rest and in transit. Every file, message, and document is protected by military-grade cryptographic standards.'],
            ['Full Audit Trail', 'Every action is logged with user identity, timestamp, and IP. Complete regulatory compliance for HIPAA, CJIS, and SOC 2 frameworks.'],
        ],
        capBadge: 'Platform Capabilities',
        capTitle: 'Built for Operational Excellence',
        capSub: 'Three pillars that transform how your organization communicates, collaborates, and makes decisions.',
        cards: [
            { title: 'Organizational Sovereignty', cta: 'Request Access', items: ['Granular Permission Architecture — Multi-tier access control for HR, Finance, and Legal', 'Zero-Trust Environment — Department-specific encryption keys ensuring total data isolation', 'Secure Inter-Departmental Bridges — Managed file sharing with mandatory administrative approval'] },
            { title: 'Next Horizon AI', cta: 'Schedule Consultation', items: ['On-Premise Intelligence — A private LLM that operates entirely behind your firewall', 'Institutional Memory — Summarize decades of documentation without external data exposure', 'Automated Policy Compliance — AI-driven scanning to ensure documents meet internal regulations'] },
            { title: 'Unified Operations', cta: 'Request a Quote', items: ['End-to-End Encrypted Coordination — Secure scheduling for sensitive leadership briefings', 'Department-Wide Instant Alerts — One-click notifications to specific secure internal groups', 'Secure Governance — Automated agenda distribution and action-item tracking within the vault'] },
        ],
        useBadge: 'Industry Solutions',
        useTitle: 'Purpose-Built for High-Stakes Environments',
        uses: [
            { title: 'City Halls & Municipal Government', text: 'Replace insecure interdepartmental email with siloed channels for Public Works, Finance, Legal, and City Council. Ensure CJIS compliance, automate meeting agendas, and use Next Horizon AI to draft public-facing communications and policy summaries — all without data ever leaving city infrastructure.', tags: ['CJIS Compliant', 'FOIA-Ready Audit Logs', 'Council Meeting Automation', 'Citizen Data Protection'] },
            { title: 'Hospitals & Healthcare Systems', text: 'Protect patient records with HIPAA-compliant departmental silos for Radiology, Nursing, Administration, and Billing. Use the private AI to summarize discharge notes, draft referral letters, and analyze clinical documentation — all processed locally with zero cloud exposure.', tags: ['HIPAA Compliant', 'PHI Data Isolation', 'Clinical AI Summarization', 'Staff Scheduling Integration'] },
            { title: 'Corporate & Enterprise Offices', text: 'Eliminate shadow IT and data leakage with a unified platform where Legal, HR, Finance, and Executive teams operate in isolated environments. The internal AI assistant handles contract review, financial report drafting, and board meeting preparation — all governed by SOC 2 controls.', tags: ['SOC 2 Aligned', 'IP & Trade Secret Protection', 'Executive Dashboard', 'M&A Data Room Ready'] },
        ],
        quoteBadge: 'Confidential Inquiry',
        quoteTitle: 'Request a Quote',
        quoteSub: 'Every deployment is custom-engineered for your organization’s size, compliance requirements, and departmental structure. Let’s start the conversation.',
        finalA: 'Your data deserves a ',
        finalB: 'fortress',
        finalC: ', not a folder.',
        finalSub: 'Join the organizations that have eliminated email-based data exposure and embraced closed-loop internal infrastructure.',
    },
    es: {
        fillAll: 'Por favor completa todos los campos obligatorios.',
        another: 'Enviar otra solicitud',
        fullName: 'Nombre completo *',
        organization: 'Organización *',
        orgPlaceholder: 'Municipio de Springfield',
        email: 'Correo electrónico *',
        phone: 'Teléfono *',
        sector: 'Sector',
        sectors: [['', 'Selecciona tu sector...'], ['government', 'Gobierno / Municipal'], ['healthcare', 'Salud / Hospital'], ['corporate', 'Corporativo / Empresa'], ['legal', 'Legal / Despacho de abogados'], ['education', 'Educación'], ['other', 'Otro']],
        prefLang: 'Idioma preferido',
        description: 'Descripción breve',
        descPlaceholder: '¿Cuáles son tus principales necesidades?',
        submit: 'Solicitar una consulta privada',
        badge: 'Plataforma de seguridad de nivel empresarial',
        h1a: 'Plataforma de IA privada y segura:',
        h1b: 'la fortaleza interna de tu organización',
        heroSub: 'Next Horizon es una plataforma de comunicación e IA de circuito cerrado que reemplaza las cadenas de correo inseguras con una infraestructura alojada internamente y separada por departamentos, diseñada para gobierno, salud y entornos corporativos.',
        schedule: 'Agendar una consulta privada',
        seeArch: 'Ver la arquitectura',
        stats: [['Cero', 'Exposición externa'], ['100%', 'Alojamiento interno'], ['AES-256', 'Estándar de cifrado'], ['24/7', 'Monitoreo y disponibilidad']],
        archBadge: 'Arquitectura de seguridad',
        archTitle: 'El modelo de circuito cerrado',
        archSub: 'A diferencia de las herramientas de colaboración en la nube que envían tus datos por servidores de terceros, Next Horizon mantiene cada byte dentro del perímetro de tu organización. Sin exposición externa. Sin acceso de terceros. Sin concesiones.',
        arch: [
            ['Red solo interna', 'Todos los datos viven en tu hardware, detrás de tu firewall. Sin depender de servicios SaaS, sin quedar atado a un proveedor y sin enviar información sensible hacia fuera.'],
            ['Cifrado de extremo a extremo', 'Cifrado AES-256 en reposo y en tránsito. Cada archivo, mensaje y documento está protegido con estándares criptográficos de grado militar.'],
            ['Registro de auditoría completo', 'Cada acción queda registrada con la identidad del usuario, la fecha y hora y la IP. Cumplimiento normativo completo con los marcos HIPAA, CJIS y SOC 2.'],
        ],
        capBadge: 'Capacidades de la plataforma',
        capTitle: 'Hecha para la excelencia operativa',
        capSub: 'Tres pilares que transforman cómo tu organización se comunica, colabora y toma decisiones.',
        cards: [
            { title: 'Soberanía organizacional', cta: 'Solicitar acceso', items: ['Arquitectura de permisos granular — Control de acceso por niveles para Recursos Humanos, Finanzas y Legal', 'Entorno de confianza cero — Claves de cifrado por departamento que garantizan el aislamiento total de los datos', 'Puentes seguros entre departamentos — Intercambio de archivos controlado con aprobación administrativa obligatoria'] },
            { title: 'Next Horizon AI', cta: 'Agendar consulta', items: ['Inteligencia en tus instalaciones — Un modelo de lenguaje privado que funciona por completo detrás de tu firewall', 'Memoria institucional — Resume décadas de documentación sin exponer datos hacia fuera', 'Cumplimiento automático de políticas — Revisión con IA para asegurar que los documentos cumplen las normas internas'] },
            { title: 'Operaciones unificadas', cta: 'Solicitar una cotización', items: ['Coordinación cifrada de extremo a extremo — Agenda segura para reuniones confidenciales de la dirección', 'Alertas instantáneas por departamento — Avisos en un clic a grupos internos seguros específicos', 'Gobernanza segura — Distribución automática de agendas y seguimiento de pendientes dentro de la bóveda'] },
        ],
        useBadge: 'Soluciones por sector',
        useTitle: 'Diseñada para entornos donde hay mucho en juego',
        uses: [
            { title: 'Ayuntamientos y gobierno municipal', text: 'Reemplaza el correo inseguro entre departamentos con canales separados para Obras Públicas, Finanzas, Legal y el Concejo Municipal. Asegura el cumplimiento de CJIS, automatiza las agendas de las reuniones y usa Next Horizon AI para redactar comunicados al público y resúmenes de políticas, sin que los datos salgan nunca de la infraestructura de la ciudad.', tags: ['Cumple con CJIS', 'Registros de auditoría listos para FOIA', 'Automatización de sesiones del concejo', 'Protección de datos ciudadanos'] },
            { title: 'Hospitales y sistemas de salud', text: 'Protege los expedientes de los pacientes con áreas separadas por departamento y conformes con HIPAA para Radiología, Enfermería, Administración y Facturación. Usa la IA privada para resumir notas de alta, redactar cartas de referencia y analizar documentación clínica, todo procesado de forma local sin exposición a la nube.', tags: ['Cumple con HIPAA', 'Aislamiento de datos PHI', 'Resúmenes clínicos con IA', 'Integración con horarios del personal'] },
            { title: 'Oficinas corporativas y empresariales', text: 'Elimina las herramientas no autorizadas y las fugas de datos con una plataforma unificada donde los equipos Legal, de Recursos Humanos, de Finanzas y de Dirección trabajan en entornos aislados. El asistente de IA interno se encarga de revisar contratos, redactar reportes financieros y preparar las juntas del consejo, todo bajo controles SOC 2.', tags: ['Alineado con SOC 2', 'Protección de propiedad intelectual y secretos comerciales', 'Panel ejecutivo', 'Listo para salas de datos de fusiones y adquisiciones'] },
        ],
        quoteBadge: 'Consulta confidencial',
        quoteTitle: 'Solicita una cotización',
        quoteSub: 'Cada implementación se diseña a la medida del tamaño de tu organización, sus requisitos de cumplimiento y su estructura por departamentos. Empecemos la conversación.',
        finalA: 'Tus datos merecen una ',
        finalB: 'fortaleza',
        finalC: ', no una carpeta.',
        finalSub: 'Únete a las organizaciones que eliminaron la exposición de datos por correo y adoptaron una infraestructura interna de circuito cerrado.',
    },
};

/* ─────────────────────── QUOTE FORM ─────────────────────── */
const QuoteForm: React.FC = () => {
    const { t, lang } = useLanguage();
    const c = NH[lang];
    const [formData, setFormData] = useState({
        name: '', organization: '', email: '', phone: '', sector: '', preferredLanguage: lang, message: ''
    });
    // The preferred language follows the site language when the visitor switches it (the saved choice
    // only applies after the first render).
    const [formLang, setFormLang] = useState(lang);
    if (formLang !== lang) {
        setFormLang(lang);
        setFormData((prev) => ({ ...prev, preferredLanguage: lang }));
    }
    const [errors, setErrors] = useState({ name: '', email: '', phone: '' });
    const [phoneCountry, setPhoneCountry] = useState(DEFAULT_PHONE_COUNTRY);
    const [submitted, setSubmitted] = useState(false);
    const [consent, setConsent] = useState<ContactConsent>(emptyConsent);
    const [consentError, setConsentError] = useState(false);
    const [honeypot, setHoneypot] = useState('');
    const [turnstileToken, setTurnstileToken] = useState('');
    const turnstileRef = useRef<TurnstileWidgetHandle>(null);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'name' ? sanitizePersonName(value) : value }));
        if (name === 'email' || name === 'phone' || name === 'name') setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const { name, organization, email, phone } = formData;
        if (!name || !organization || !email || !phone) { alert(c.fillAll); return; }

        let hasErrors = false;
        const newErrors = { name: '', phone: '', email: '' };
        if (!isValidPersonName(formData.name)) { newErrors.name = t.contact.error_person_name; hasErrors = true; }
        if (!isValidEmail(email)) { newErrors.email = t.contact.error_email; hasErrors = true; }
        if (!isValidPhone(phone, phoneCountry)) { newErrors.phone = t.contact.error_phone; hasErrors = true; }
        if (hasErrors) { setErrors(newErrors); return; }

        if (!hasRequiredConsent(consent)) {
          setConsentError(true);
          return;
        }

        const ok = await submitLead(
            { ...formData, phone: toE164(phone, phoneCountry), ...buildConsentRecord(consent, lang), source: 'next_horizon_quote' },
            turnstileToken,
            honeypot,
        );

        if (ok) {
            setSubmitted(true);
        } else {
            alert(t.contact.submit_error);
            turnstileRef.current?.reset();
        }
    };

    if (submitted) {
        return (
            <div className="glass max-w-2xl mx-auto p-12 text-center rounded-3xl animate-fade-in-up">
                <div className="w-20 h-20 bg-primary-light/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="text-3xl font-bold mb-4 !text-white">{t.contact.success_title}</h3>
                <p className="text-white/60 mb-8">{t.contact.success_desc}</p>
                <a
                    href={CONTACT.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-light text-white font-bold rounded-xl hover:bg-secondary transition-all shadow-xl shadow-primary-light/20 mb-6"
                >
                    {t.contact.calendly_cta}
                </a>
                <div>
                    <button onClick={() => { setSubmitted(false); setConsent(emptyConsent); setConsentError(false); setFormData({ name: '', organization: '', email: '', phone: '', sector: '', preferredLanguage: lang, message: '' }); setPhoneCountry(DEFAULT_PHONE_COUNTRY); setHoneypot(''); setTurnstileToken(''); }} className="text-primary-light font-bold hover:underline">
                        {c.another}
                    </button>
                </div>
            </div>
        );
    }

    const inputClass = "bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary-light focus:bg-white/10 transition-all text-white placeholder:text-white/20";
    const labelClass = "text-xs font-bold uppercase tracking-widest text-white/50 px-1";

    return (
        <form onSubmit={handleSubmit} className="liquid-glass max-w-2xl mx-auto p-8 md:p-12">
            <Honeypot value={honeypot} onChange={setHoneypot} />
            <TurnstileWidget ref={turnstileRef} onToken={setTurnstileToken} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="flex flex-col gap-2">
                    <label className={labelClass}>{c.fullName}</label>
                    <input required type="text" name="name" autoComplete="name" value={formData.name} onChange={handleChange} placeholder="Jane Smith" className={`${inputClass} ${errors.name ? 'border-secondary' : ''}`} />
                    {errors.name && <span className="text-accent text-[11px] font-bold uppercase px-1">{errors.name}</span>}
                </div>
                <div className="flex flex-col gap-2">
                    <label className={labelClass}>{c.organization}</label>
                    <input required type="text" name="organization" value={formData.organization} onChange={handleChange} placeholder={c.orgPlaceholder} className={inputClass} />
                </div>
                <div className="flex flex-col gap-2">
                    <label className={labelClass}>{c.email}</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="jane@organization.gov" className={`${inputClass} ${errors.email ? 'border-secondary' : ''}`} />
                    {errors.email && <span className="text-accent text-[11px] font-bold uppercase px-1">{errors.email}</span>}
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                    <label className={labelClass}>{c.phone}</label>
                    <PhoneField required country={phoneCountry} digits={formData.phone} onCountryChange={setPhoneCountry} onDigitsChange={(d) => { setFormData(prev => ({ ...prev, phone: d })); setErrors(prev => ({ ...prev, phone: '' })); }} inputClass={inputClass} hasError={!!errors.phone} />
                    {errors.phone && <span className="text-accent text-[11px] font-bold uppercase px-1">{errors.phone}</span>}
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="quote-sector" className={labelClass}>{c.sector}</label>
                    <select id="quote-sector" name="sector" value={formData.sector} onChange={handleChange} className={inputClass}>
                        {c.sectors.map(([value, label]) => (
                            <option key={value} value={value} className="bg-primary">{label}</option>
                        ))}
                    </select>
                </div>
                <div className="flex flex-col gap-2">
                    <label className={labelClass}>{c.prefLang}</label>
                    <select name="preferredLanguage" value={formData.preferredLanguage} onChange={handleChange} className={inputClass}>
                        <option value="en" className="bg-primary">English</option>
                        <option value="es" className="bg-primary">Español</option>
                    </select>
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                    <label className={labelClass}>{c.description}</label>
                    <input type="text" name="message" value={formData.message} onChange={handleChange} placeholder={c.descPlaceholder} className={inputClass} />
                </div>
            </div>
            <ContactConsentFields consent={consent} onChange={(c) => { setConsent(c); if (hasRequiredConsent(c)) setConsentError(false); }} showErrors={consentError} />

            <button type="submit" className="w-full py-4 bg-primary-light text-white font-bold rounded-xl hover:bg-secondary transition-all shadow-xl shadow-primary-light/20 flex items-center justify-center gap-2">
                {c.submit}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
        </form>
    );
};

/* ─────────────────────── MAIN PAGE ─────────────────────── */
const NextHorizon: React.FC = () => {
    const { lang } = useLanguage();
    const c = NH[lang];
    const check = (
        <span className="nh-check mt-1">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 16 16"><path clipRule="evenodd" d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z" fillRule="evenodd" /></svg>
        </span>
    );
    return (
        <div>
            {/* ══════════════ HERO ══════════════ */}
            <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20">
                <div className="absolute inset-0 z-0">
                    <NeuralBackground color="#057BA3" trailOpacity={0.1} speed={0.4} particleCount={300} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/70 to-primary z-0 pointer-events-none" />

                <div className="max-w-6xl mx-auto relative z-10 px-6 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-light/10 border border-primary-light/20 text-primary-light text-xs font-bold uppercase tracking-widest mb-8 animate-fade-in-up">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                        {c.badge}
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tight mb-8 animate-fade-in-up [animation-delay:200ms] !text-white leading-tight">
                        {c.h1a} <br />
                        <span className="gradient-text">{c.h1b}</span>
                    </h1>

                    <p className="max-w-3xl mx-auto text-lg md:text-2xl text-white/60 mb-12 animate-fade-in-up [animation-delay:400ms]">
                        {c.heroSub}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up [animation-delay:600ms]">
                        <MagnetizeButton
                            onClick={(e) => handleSmoothScroll(e, 'quote')}
                            className="w-full sm:w-auto !whitespace-normal px-10 py-5 bg-primary-light text-white font-bold text-lg rounded-full hover:bg-secondary hover:scale-105 transition-all shadow-lg shadow-primary-light/20 flex items-center justify-center gap-2 border-none h-auto"
                        >
                            {c.schedule}
                        </MagnetizeButton>
                        <a href="#architecture" onClick={(e) => handleSmoothScroll(e, 'architecture')} className="w-full sm:w-auto px-8 py-5 bg-white/5 text-white font-bold rounded-full border border-white/10 hover:bg-secondary hover:border-secondary transition-all text-center">
                            {c.seeArch}
                        </a>
                    </div>
                </div>
            </section>

            {/* ══════════════ TRUST BAR ══════════════ */}
            <section className="py-12 bg-white/[0.02] border-y border-white/10">
                <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {c.stats.map(([val, label]) => ({ val, label })).map((s, i) => (
                        <div key={i}>
                            <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">{s.val}</div>
                            <div className="text-white/40 text-xs font-bold uppercase tracking-widest">{s.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ══════════════ ARCHITECTURE ══════════════ */}
            <section id="architecture" className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <span className="text-sm font-bold text-primary-light uppercase tracking-widest mb-4 inline-block">{c.archBadge}</span>
                        <h2 className="text-3xl md:text-6xl font-bold mb-6 !text-white">{c.archTitle}</h2>
                        <p className="text-xl text-white/50 max-w-3xl mx-auto">
                            {c.archSub}
                        </p>
                    </div>

                    <div className="nh-row">
                        <div className="nh-card">
                            <div className="nh-card__content">
                                <svg className="w-12 h-12 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                <h3 className="text-xl font-bold !text-white">{c.arch[0][0]}</h3>
                                <p className="text-sm text-white/80 leading-relaxed">
                                    {c.arch[0][1]}
                                </p>
                            </div>
                        </div>

                        <div className="nh-card">
                            <div className="nh-card__content">
                                <svg className="w-12 h-12 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                                <h3 className="text-xl font-bold !text-white">{c.arch[1][0]}</h3>
                                <p className="text-sm text-white/80 leading-relaxed">
                                    {c.arch[1][1]}
                                </p>
                            </div>
                        </div>

                        <div className="nh-card">
                            <div className="nh-card__content">
                                <svg className="w-12 h-12 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                <h3 className="text-xl font-bold !text-white">{c.arch[2][0]}</h3>
                                <p className="text-sm text-white/80 leading-relaxed">
                                    {c.arch[2][1]}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ FEATURE SHOWCASE ══════════════ */}
            <section className="py-24 px-6 bg-white/[0.02]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <span className="text-sm font-bold text-secondary uppercase tracking-widest mb-4 inline-block">{c.capBadge}</span>
                        <h2 className="text-3xl md:text-6xl font-bold mb-6 !text-white">{c.capTitle}</h2>
                        <p className="text-xl text-white/50 max-w-3xl mx-auto">
                            {c.capSub}
                        </p>
                    </div>

                    <div className="nh-row">
                        {/* ── Card 1: Organizational Sovereignty ── */}
                        <div className="nh-card">
                            <div className="nh-card__content">
                                <svg className="w-12 h-12 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                                <h3 className="text-xl font-bold !text-white">{c.cards[0].title}</h3>
                                <ul className="flex flex-col gap-3">
                                    {c.cards[0].items.map((item, i) => (
                                        <li key={i} className="flex items-start gap-2.5 text-sm text-white/80 leading-relaxed">
                                            {check}
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <a href="#quote" onClick={(e) => handleSmoothScroll(e, 'quote')} className="mt-auto text-white/70 hover:text-white text-sm font-semibold transition-colors">
                                    {c.cards[0].cta} &rarr;
                                </a>
                            </div>
                        </div>

                        {/* ── Card 2: Next Horizon AI (Pink/Accent) ── */}
                        <div className="nh-card nh-card--accent">
                            <div className="nh-card__content">
                                <svg className="w-12 h-12 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                                <h3 className="text-xl font-bold !text-white">{c.cards[1].title}</h3>
                                <ul className="flex flex-col gap-3">
                                    {c.cards[1].items.map((item, i) => (
                                        <li key={i} className="flex items-start gap-2.5 text-sm text-white/80 leading-relaxed">
                                            {check}
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <a href="#quote" onClick={(e) => handleSmoothScroll(e, 'quote')} className="mt-auto text-white/70 hover:text-white text-sm font-semibold transition-colors">
                                    {c.cards[1].cta} &rarr;
                                </a>
                            </div>
                        </div>

                        {/* ── Card 3: Unified Operations ── */}
                        <div className="nh-card">
                            <div className="nh-card__content">
                                <svg className="w-12 h-12 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                <h3 className="text-xl font-bold !text-white">{c.cards[2].title}</h3>
                                <ul className="flex flex-col gap-3">
                                    {c.cards[2].items.map((item, i) => (
                                        <li key={i} className="flex items-start gap-2.5 text-sm text-white/80 leading-relaxed">
                                            {check}
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <a href="#quote" onClick={(e) => handleSmoothScroll(e, 'quote')} className="mt-auto text-white/70 hover:text-white text-sm font-semibold transition-colors">
                                    {c.cards[2].cta} &rarr;
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ USE CASES ══════════════ */}
            <section className="py-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-20">
                        <span className="text-sm font-bold text-primary-light uppercase tracking-widest mb-4 inline-block">{c.useBadge}</span>
                        <h2 className="text-3xl md:text-6xl font-bold mb-6 !text-white">{c.useTitle}</h2>
                    </div>

                    <div className="space-y-8">
                        {/* City Halls */}
                        <div className="glass rounded-[32px] p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center">
                            <div className="w-24 h-24 bg-primary-light/10 rounded-3xl flex items-center justify-center flex-shrink-0">
                                <svg className="w-12 h-12 text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" /></svg>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl md:text-3xl font-bold mb-4 !text-white">{c.uses[0].title}</h3>
                                <p className="text-white/50 mb-6 leading-relaxed">
                                    {c.uses[0].text}
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {c.uses[0].tags.map((tag, i) => (
                                        <span key={i} className="px-3 py-1 rounded-full text-xs font-bold bg-primary-light/10 text-primary-light border border-primary-light/20">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Hospitals */}
                        <div className="glass rounded-[32px] p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center">
                            <div className="w-24 h-24 bg-secondary/10 rounded-3xl flex items-center justify-center flex-shrink-0">
                                <svg className="w-12 h-12 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl md:text-3xl font-bold mb-4 !text-white">{c.uses[1].title}</h3>
                                <p className="text-white/50 mb-6 leading-relaxed">
                                    {c.uses[1].text}
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {c.uses[1].tags.map((tag, i) => (
                                        <span key={i} className="px-3 py-1 rounded-full text-xs font-bold bg-secondary/10 text-secondary border border-secondary/20">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Corporate */}
                        <div className="glass rounded-[32px] p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center">
                            <div className="w-24 h-24 bg-primary-light/10 rounded-3xl flex items-center justify-center flex-shrink-0">
                                <svg className="w-12 h-12 text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl md:text-3xl font-bold mb-4 !text-white">{c.uses[2].title}</h3>
                                <p className="text-white/50 mb-6 leading-relaxed">
                                    {c.uses[2].text}
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {c.uses[2].tags.map((tag, i) => (
                                        <span key={i} className="px-3 py-1 rounded-full text-xs font-bold bg-primary-light/10 text-primary-light border border-primary-light/20">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ QUOTE FORM ══════════════ */}
            <section id="quote" className="py-24 px-6 relative overflow-hidden bg-white/5">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary-light/50 to-transparent" />
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-light/10 border border-primary-light/20 text-primary-light text-xs font-bold uppercase tracking-widest mb-6">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                        {c.quoteBadge}
                    </div>
                    <h2 className="text-3xl md:text-6xl font-bold mb-6 !text-white">{c.quoteTitle}</h2>
                    <p className="text-lg text-white/50 max-w-2xl mx-auto">
                        {c.quoteSub}
                    </p>
                </div>
                <QuoteForm />
            </section>

            {/* ══════════════ FINAL CTA ══════════════ */}
            <section className="py-24 px-6 text-center border-t border-white/5">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 !text-white">
                        {c.finalA}<span className="gradient-text">{c.finalB}</span>{c.finalC}
                    </h2>
                    <p className="text-lg text-white/40 mb-10 max-w-xl mx-auto">
                        {c.finalSub}
                    </p>
                    <MagnetizeButton
                        onClick={(e) => handleSmoothScroll(e, 'quote')}
                        className="max-w-full !whitespace-normal px-8 sm:px-12 py-5 bg-primary-light text-white rounded-full text-lg sm:text-xl font-bold hover:bg-secondary hover:scale-105 transition-all shadow-2xl shadow-primary-light/20 border-none h-auto"
                    >
                        {c.schedule}
                    </MagnetizeButton>
                </div>
            </section>
        </div>
    );
};

export default NextHorizon;
