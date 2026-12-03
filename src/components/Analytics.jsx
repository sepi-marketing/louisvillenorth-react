import { useEffect } from 'react';
import { useLocation } from 'react-router';

// Google tag, loaded only when VITE_GTAG_ID is set at build time, so review builds don't add traffic to the
// live site's analytics. (The live WordPress site loads Google tag GT-5NGCHJX.)
const ID = import.meta.env.VITE_GTAG_ID || '';

export default function Analytics() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!ID || window.gtag) return;
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, { send_page_view: false });
  }, []);
  useEffect(() => {
    if (ID && window.gtag) window.gtag('event', 'page_view', { page_path: pathname, page_title: document.title });
  }, [pathname]);
  return null;
}
