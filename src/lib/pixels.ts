import { clientConfig } from "../config/client";
import { hasConsent } from "./consent";

export function initPixels() {
  if (clientConfig.tracking.metaPixelId && hasConsent("marketing")) {
    initMetaPixel(clientConfig.tracking.metaPixelId);
  }
  if (clientConfig.tracking.tiktokPixelId && hasConsent("marketing")) {
    initTiktokPixel(clientConfig.tracking.tiktokPixelId);
  }
  if (clientConfig.tracking.ga4MeasurementId && hasConsent("analytics")) {
    initGA4(clientConfig.tracking.ga4MeasurementId);
  }
}

function initMetaPixel(id: string) {
  const script = document.createElement("script");
  script.innerHTML = `
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '${id}');
    fbq('track', 'PageView');
  `;
  document.head.appendChild(script);
}

function initTiktokPixel(id: string) {
  const script = document.createElement("script");
  script.innerHTML = `
    !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];
    ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];
    ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};
    for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);
    ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};
    ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";
    ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=i;ttq._t=ttq._t||{};ttq._t[e]=+new Date;
    ttq._o=ttq._o||{};ttq._o[e]=n||{};var o=document.createElement("script");
    o.type="text/javascript";o.async=!0;o.src=i+"?sdkid="+e+"&lib="+t;
    var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
    ttq.load('${id}');ttq.page();}(window,document,'ttq');
  `;
  document.head.appendChild(script);
}

function initGA4(measurementId: string) {
  const scriptTag = document.createElement("script");
  scriptTag.async = true;
  scriptTag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(scriptTag);

  const inlineScript = document.createElement("script");
  inlineScript.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${measurementId}');
  `;
  document.head.appendChild(inlineScript);
}

export function trackEvent(name: string, params?: Record<string, unknown>) {
  // @ts-ignore
  if (typeof fbq !== "undefined") fbq("trackCustom", name, params);
  // @ts-ignore
  if (typeof ttq !== "undefined") ttq.track(name, params);
  // @ts-ignore
  if (typeof gtag !== "undefined") gtag("event", name, params);
}
