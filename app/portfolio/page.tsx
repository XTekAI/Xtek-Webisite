import type { Metadata } from 'next';
import PortfolioDeck from '../../views/PortfolioDeck';

// Sales presentation shared by link with prospects after a meeting. Never in search results.
export const metadata: Metadata = {
    title: { absolute: 'Xtek AI · Presentación de servicios' },
    description: 'Websites, Google, content and AI automation for local businesses.',
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function Page() {
    return <PortfolioDeck />;
}
