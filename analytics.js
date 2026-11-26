/* The visit counter every page shares, beside brand.js. It sends each page
   view to Google Analytics, which sets cookies, and only on the live site,
   so a page opened from a local server counts nothing. A page loads it in
   <head>, by the same relative path as brand.js. */
(() => {
  const ID = 'G-3690CKGCHZ';
  if (location.hostname !== 'iguigova.github.io') return;

  window.dataLayer = window.dataLayer || [];
  // gtag.js reads each queued call as an arguments object, not an array.
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID);

  const loader = document.createElement('script');
  loader.async = true;
  loader.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
  document.head.append(loader);
})();
