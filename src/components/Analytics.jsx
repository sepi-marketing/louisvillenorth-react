import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { findRoute } from '../routes.js';

// Production-only Google tag configured using VITE_GTAG_ID in Vercel.
// Manual pageviews cover client-side navigation; disable automatic history-change
// pageviews in GA4 Enhanced Measurement to avoid a second tracking path.
const ID = import.meta.env.VITE_GTAG_ID || '';
let lastPageLocation;

export default function Analytics() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (!ID || window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, { send_page_view: false });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ID)}`;
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (!ID || !window.gtag) return;
    const pageLocation = window.location.origin + window.location.pathname + search;
    if (lastPageLocation === pageLocation) return;
    const pageTitle = findRoute(pathname)?.title || 'Page Not Found - Louisville North Campground';
    window.gtag('event', 'page_view', {
      send_to: ID,
      page_location: pageLocation,
      page_title: pageTitle,
      page_referrer: lastPageLocation || document.referrer,
    });
    lastPageLocation = pageLocation;
  }, [pathname, search]);

  return null;
}
