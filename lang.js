{const L=['ru','kk','en'];
const show=()=>{const h=location.hash.slice(1),d=(navigator.language||'en').slice(0,2),l=L.includes(h)?h:L.includes(d)?d:'en';
document.documentElement.lang=l;for(const e of document.querySelectorAll('[data-l]'))e.hidden=e.dataset.l!==l;
for(const a of document.querySelectorAll('nav a'))a.hash==='#'+l?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current');
for(const a of document.querySelectorAll('footer a[data-l]'))a.hash=l;
document.title=document.querySelector('h1:not([hidden])').textContent+' · Tiko’s Colorland'};
addEventListener('hashchange',show);show()}