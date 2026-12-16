
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import React from 'react';
import { homeHref, sectionTop } from './navigation';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (!element) {
        // The section lives on the home / landing page: go there instead of doing nothing.
        window.location.assign(homeHref(targetId));
        return;
    }
    if (element) {
        window.scrollTo({ top: sectionTop(element), behavior: 'smooth' });

        window.history.pushState(null, '', `#${targetId}`);
    }
};
