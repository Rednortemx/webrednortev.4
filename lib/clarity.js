const TAG = 'https://www.clarity.ms/tag/zukxxlesos';
let active = false;

// El layout persiste entre rutas. No iniciar dos veces ni medir previews.
export function syncClarity(allowed) {
  if (!['www.rednorte.mx', 'rednorte.mx'].includes(window.location.hostname)) return;
  if (allowed === active) return;

  if (!allowed) {
    active = false;
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
    // Denegar cookies por sí solo permite que continúe la medición sin cookies.
    window.clarity('stop');
    return;
  }

  active = true;
  if (!document.getElementById('rn-clarity')) {
    window.clarity ||= function () {
      (window.clarity.q ||= []).push(arguments);
    };
    const script = document.createElement('script');
    script.id = 'rn-clarity';
    script.async = true;
    script.src = TAG;
    document.head.appendChild(script);
  } else {
    window.clarity('start');
  }
  window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
}
