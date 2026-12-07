"use client";


import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { LEGAL_PATHS } from '../content/legal';

const COPY = {
  en: {
    privacyIntro: 'Your privacy matters to Xtek AI. We collect only the information needed to answer your inquiry and deliver our services.',
    privacyItems: [
      'We do not sell your personal information for money.',
      'You can opt out of analytics and advertising cookies at any time with “Your Privacy Choices”.',
      'California and other US residents can access, correct or delete their data.',
    ],
    privacyLink: 'Read the full Privacy Policy',
    termsIntro: 'By engaging with Xtek AI, you agree to our terms of service delivery.',
    termsItems: [
      'Services are delivered based on the initial strategic audit findings and the agreed proposal.',
      'Automation agents remain the intellectual property of Xtek AI unless otherwise stated.',
      'Implementation timelines are subject to business complexity and data availability.',
    ],
    termsLink: 'Read the full Terms and Conditions',
  },
  es: {
    privacyIntro: 'Tu privacidad es importante para Xtek AI. Solo recopilamos la información necesaria para responder tu consulta y prestar nuestros servicios.',
    privacyItems: [
      'No vendemos tu información personal a cambio de dinero.',
      'Puedes rechazar las cookies de analítica y publicidad en cualquier momento desde “Tus opciones de privacidad”.',
      'Los residentes de California y de otros estados de EE. UU. pueden acceder a sus datos, corregirlos o eliminarlos.',
    ],
    privacyLink: 'Leer la Política de Privacidad completa',
    termsIntro: 'Al trabajar con Xtek AI, aceptas nuestras condiciones de prestación del servicio.',
    termsItems: [
      'Los servicios se prestan según los resultados de la auditoría estratégica inicial y la propuesta acordada.',
      'Los agentes de automatización siguen siendo propiedad intelectual de Xtek AI, salvo que se indique lo contrario.',
      'Los plazos de implementación dependen de la complejidad del negocio y de la disponibilidad de los datos.',
    ],
    termsLink: 'Leer los Términos y Condiciones completos',
  },
};

const Legal: React.FC = () => {
  const { t, lang } = useLanguage();
  const c = COPY[lang];
  return (
    <section className="py-24 px-6 border-t border-white/5 bg-primary/10">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
        <div id="privacy">
          <h3 className="text-2xl font-bold mb-6 text-primary-light">{t.legal.privacy_title}</h3>
          <div className="space-y-4 text-white/60 text-sm leading-relaxed">
            <p>{c.privacyIntro}</p>
            <ul className="list-disc pl-5 space-y-2">
              {c.privacyItems.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <Link href={LEGAL_PATHS[lang].privacy} className="inline-block text-sky-300 underline underline-offset-2 hover:text-white">{c.privacyLink}</Link>
          </div>
        </div>
        <div id="terms">
          <h3 className="text-2xl font-bold mb-6 text-primary-light">{t.legal.terms_title}</h3>
          <div className="space-y-4 text-white/60 text-sm leading-relaxed">
            <p>{c.termsIntro}</p>
            <ul className="list-disc pl-5 space-y-2">
              {c.termsItems.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <Link href={LEGAL_PATHS[lang].terms} className="inline-block text-sky-300 underline underline-offset-2 hover:text-white">{c.termsLink}</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Legal;
