'use strict';
(function () {
  const NB = ' ';
  const app = document.getElementById('app');
  const panneau = document.getElementById('etats');
  const btnEtats = document.getElementById('etats-btn');

  /* ================= Icônes ================= */
  const svg = (d) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const I = {
    retour: svg('<path d="M15 5l-7 7 7 7"/>'),
    fermer: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    fleche: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    bas: svg('<path d="M6 9.5l6 6 6-6"/>'),
    tel: svg('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>'),
    bulle: svg('<path d="M20.5 11.6a8 8 0 0 1-11.7 7.1L4 20l1.3-4.4A8 8 0 1 1 20.5 11.6z"/>'),
    vent: svg('<path d="M3 8.5h10.5a3 3 0 1 0-3-3M3 15.5h14.5a3 3 0 1 1-3 3M3 12h6"/>'),
    sablier: svg('<path d="M7 3h10M7 21h10M8 3v2.6a4 4 0 0 0 1.7 3.3L12 10.5l2.3-1.6A4 4 0 0 0 16 5.6V3M8 21v-2.6a4 4 0 0 1 1.7-3.3l2.3-1.6 2.3 1.6a4 4 0 0 1 1.7 3.3V21"/>'),
    hautParleur: svg('<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6M18.2 6.6a7.6 7.6 0 0 1 0 10.8"/>'),
    check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    drapeau: svg('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    crayon: svg('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'),
    plume: svg('<path d="M20 4c-7 .5-12.5 5-13.5 12.5L4 20M7 16.5c5 0 9-2.6 10.4-8"/>'),
    question: svg('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.7.3-1 .8-1 1.5v.4M12 17h.01"/>'),
    lumiere: svg('<path d="M12 3v3M5.6 5.8l2 2M18.4 5.8l-2 2M3 14h18M7 14a5 5 0 0 1 10 0M8 18h8"/>'),
    h: svg('<path d="M7 5v14M17 5v14M7 12h10"/>'),
    eclair: svg('<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>'),
    casque: svg('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><path d="M4 14h3v6H5.5A1.5 1.5 0 0 1 4 18.5zM20 14h-3v6h1.5a1.5 1.5 0 0 0 1.5-1.5z"/>'),
    doc: svg('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>'),
    partager: svg('<path d="M12 15V3M7.5 7.5L12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>'),
    envoyer: svg('<path d="M4 12l16-8-6 16-2.5-6.5z"/>'),
    personne: svg('<circle cx="12" cy="8" r="3.6"/><path d="M5 20.5c0-3.7 3.1-6.2 7-6.2s7 2.5 7 6.2"/>'),
    cadenas: svg('<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    empreinte: svg('<path d="M7.5 5.5A8 8 0 0 1 20 12v1.5M4 12a8 8 0 0 1 1.3-4.4M12 8a4 4 0 0 1 4 4v2.5c0 2-.6 3.8-1.6 5.3M8 12a4 4 0 0 1 1-2.6M8 12v1.5c0 2.4-.7 4.6-2 6.4M12 12v2c0 3.1-1 6-2.8 8"/>'),
    courriel: svg('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/>'),
    dossier: svg('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
    imprimante: svg('<path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z"/>'),
    globe: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.7 5.7 3.7 9s-1.2 6.3-3.7 9c-2.5-2.7-3.7-5.7-3.7-9S9.5 5.7 12 3z"/>'),
    soleil: svg('<path d="M3 19h18M7 15.5a5 5 0 0 1 10 0M12 5v2.5M5.6 8.1l1.6 1.6M18.4 8.1l-1.6 1.6"/>'),
    marches: svg('<path d="M3 19.5h5v-4.5h4.5v-4.5H17V6h4"/>'),
    bac: svg('<path d="M3 13.5h5l1.5 2.5h5l1.5-2.5h5"/><path d="M6 5h12l3 8.5V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4.5z"/>'),
  };
  const ICO_CRISE = `<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="none" stroke="#FFFAF8" stroke-width="5"/><circle cx="12" cy="12" r="7" fill="none" stroke="#FF5F4A" stroke-width="5" stroke-dasharray="5.498 5.498" stroke-dashoffset="8.247"/></svg>`;
  const ARCHE = (couleur = '#FF7865') => `<svg class="arche" aria-hidden="true" viewBox="0 0 300 200"><path d="M38 170a112 112 0 0 1 224 0" fill="none" stroke="${couleur}" stroke-width="33" stroke-linecap="round"/><path d="M85 170a65 65 0 0 1 130 0z" fill="${couleur}"/></svg>`;
  const LOGO = `<svg class="verrou__logo" xmlns="http://www.w3.org/2000/svg" viewBox="-2.4 51.8 656.21 154.6" role="img" aria-label="Ancréa"><defs><mask id="m-verrou" maskUnits="userSpaceOnUse" x="-8.4" y="35.8" width="668.21" height="186.6"><rect x="-8.4" y="35.8" width="668.21" height="186.6" fill="#fff"/><rect x="69.3" y="49.8" width="4.2" height="80.22" fill="#000"/></mask></defs><path d="M30.6 200L1.6 200L71.4 55.8L141.2 200L112.2 200L100.2 169.2L42.6 169.2L30.6 200Z" fill="#161A3A" mask="url(#m-verrou)"/><path d="M71.4 139.92L71.4 139.92Q67.49 139.92 64.5 136.99Q61.5 134.06 61.5 130.02L61.5 130.02Q61.5 125.98 64.5 123.05Q67.49 120.12 71.4 120.12L71.4 120.12Q75.44 120.12 78.37 123.05Q81.3 125.98 81.3 130.02L81.3 130.02Q81.3 134.06 78.37 136.99Q75.44 139.92 71.4 139.92Z" fill="#FF5F4A"/><path d="M180.60 200L154.20 200L154.20 100L179 100L180.20 113.60Q185 105.80 192.50 101.70Q200 97.60 209.60 97.60L209.60 97.60Q221.40 97.60 229.80 102.40Q238.20 107.20 242.60 117.30Q247 127.40 246.80 143.40L246.80 143.40L246.80 200L220.40 200L220.40 148.80Q220.40 138.60 218.10 133Q215.80 127.40 211.60 124.90Q207.40 122.40 201.80 122.40L201.80 122.40Q191.60 122.20 186.10 128.60Q180.60 135 180.60 147.60L180.60 147.60L180.60 200ZM316.00 202.40L316.00 202.40Q300.40 202.40 288.20 195.70Q276.00 189 269.20 177.10Q262.40 165.20 262.40 150L262.40 150Q262.40 134.60 269.20 122.80Q276.00 111 288.00 104.30Q300.00 97.60 315.60 97.60L315.60 97.60Q330.60 97.60 343.00 105Q355.40 112.40 361.00 126.40L361.00 126.40L336.20 135.20Q333.40 129.40 327.50 125.90Q321.60 122.40 314.40 122.40L314.40 122.40Q307.00 122.40 301.40 125.90Q295.80 129.40 292.60 135.60Q289.40 141.80 289.40 150L289.40 150Q289.40 158.20 292.60 164.30Q295.80 170.40 301.60 174Q307.40 177.60 314.80 177.60L314.80 177.60Q322.00 177.60 327.90 173.80Q333.80 170 336.60 163.80L336.60 163.80L361.60 172.60Q355.80 186.80 343.50 194.60Q331.20 202.40 316.00 202.40ZM403.40 200L377 200L377 100L403.40 100L403.40 118.40Q409.60 109 419.10 104.30Q428.60 99.60 438.80 99.60L438.80 99.60L438.80 125.20Q429.60 125.20 421.50 127.40Q413.40 129.60 408.40 134.60Q403.40 139.60 403.40 147.40L403.40 147.40L403.40 200ZM498 202.4L498 202.4Q483.2 202.4 471.8 195.7Q460.4 189 453.9 177.2Q447.4 165.4 447.4 150L447.4 150Q447.4 134.6 454.1 122.8Q460.8 111 472.5 104.3Q484.2 97.6 499.4 97.6L499.4 97.6Q512.6 97.6 523.7 104.5Q534.8 111.4 541.5 124.7Q548.2 138 548.2 157L548.2 157L475 157Q476 167 483.6 172.9Q491.2 178.8 500.8 178.8L500.8 178.8Q509 178.8 514.2 175.3Q519.4 171.8 522.2 166.2L522.2 166.2L545.8 175.4Q541.6 183.8 534.9 189.9Q528.2 196 519 199.2Q509.8 202.4 498 202.4ZM476.4 137.4L476.4 137.4L519.6 137.4Q519 131.2 515.6 127.4Q512.2 123.6 507.6 121.8Q503 120 498.6 120L498.6 120Q494.4 120 489.5 121.7Q484.6 123.4 480.9 127.2Q477.2 131 476.4 137.4ZM596.60 202.40L596.60 202.40Q578.60 202.40 568.70 194.40Q558.80 186.40 558.80 171.80L558.80 171.80Q558.80 155.80 569.50 147.70Q580.20 139.60 599.60 139.60L599.60 139.60L623.20 139.60Q621.80 130.40 617.40 125.50Q613.00 120.60 604.80 120.60L604.80 120.60Q598.40 120.60 593.20 123.40Q588.00 126.20 584.40 132L584.40 132L561.20 124Q564.00 117.60 569.40 111.50Q574.80 105.40 583.50 101.50Q592.20 97.60 604.80 97.60L604.80 97.60Q620.00 97.60 630.10 103.40Q640.20 109.20 645.10 119.70Q650.00 130.20 649.80 144.60L649.80 144.60L649.20 200L624.60 200L624.20 188.40Q620.40 195.20 613.50 198.80Q606.60 202.40 596.60 202.40ZM601.00 180.40L601.00 180.40Q607.40 180.40 612.60 177.40Q617.80 174.40 620.80 169.60Q623.80 164.80 623.80 159.60L623.80 159.60L623.80 159.20L608.80 159.20Q595.80 159.20 590.80 162.30Q585.80 165.40 585.80 171L585.80 171Q585.80 175.40 589.80 177.90Q593.80 180.40 601.00 180.40Z" fill="#161A3A"/><path d="M509.4 87.6L482.8 87.6L505.6 60L535.2 60L509.4 87.6Z" fill="#FF5F4A"/></svg>`;
  const ICONE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 176 176" role="img" aria-label="Icône d'Ancréa"><rect width="176" height="176" rx="40" fill="#161A3A"/><g transform="translate(38.49 -2.7) scale(0.69348)"><defs><mask id="i-avatar" maskUnits="userSpaceOnUse" x="-8.4" y="35.8" width="159.6" height="184.2"><rect x="-8.4" y="35.8" width="159.6" height="184.2" fill="#fff"/><rect x="67.9" y="49.8" width="7" height="80.22" fill="#000"/></mask></defs><path d="M30.6 200L1.6 200L71.4 55.8L141.2 200L112.2 200L100.2 169.2L42.6 169.2L30.6 200Z" fill="#FFFAF8" mask="url(#i-avatar)"/><path d="M71.4 139.92L71.4 139.92Q67.49 139.92 64.5 136.99Q61.5 134.06 61.5 130.02L61.5 130.02Q61.5 125.98 64.5 123.05Q67.49 120.12 71.4 120.12L71.4 120.12Q75.44 120.12 78.37 123.05Q81.3 125.98 81.3 130.02L81.3 130.02Q81.3 134.06 78.37 136.99Q75.44 139.92 71.4 139.92Z" fill="#FF5F4A"/></g></svg>`;
  const LOGO_ENTETE = `<svg class="logo-entete" xmlns="http://www.w3.org/2000/svg" viewBox="-2.4 51.8 656.21 154.6" role="img" aria-label="Ancréa"><defs><mask id="m-entete" maskUnits="userSpaceOnUse" x="-8.4" y="35.8" width="668.21" height="186.6"><rect x="-8.4" y="35.8" width="668.21" height="186.6" fill="#fff"/><rect x="67.9" y="49.8" width="7" height="80.22" fill="#000"/></mask></defs><path d="M30.6 200L1.6 200L71.4 55.8L141.2 200L112.2 200L100.2 169.2L42.6 169.2L30.6 200Z" fill="#161A3A" mask="url(#m-entete)"/><path d="M71.4 139.92L71.4 139.92Q67.49 139.92 64.5 136.99Q61.5 134.06 61.5 130.02L61.5 130.02Q61.5 125.98 64.5 123.05Q67.49 120.12 71.4 120.12L71.4 120.12Q75.44 120.12 78.37 123.05Q81.3 125.98 81.3 130.02L81.3 130.02Q81.3 134.06 78.37 136.99Q75.44 139.92 71.4 139.92Z" fill="#FF5F4A"/><path d="M180.60 200L154.20 200L154.20 100L179 100L180.20 113.60Q185 105.80 192.50 101.70Q200 97.60 209.60 97.60L209.60 97.60Q221.40 97.60 229.80 102.40Q238.20 107.20 242.60 117.30Q247 127.40 246.80 143.40L246.80 143.40L246.80 200L220.40 200L220.40 148.80Q220.40 138.60 218.10 133Q215.80 127.40 211.60 124.90Q207.40 122.40 201.80 122.40L201.80 122.40Q191.60 122.20 186.10 128.60Q180.60 135 180.60 147.60L180.60 147.60L180.60 200ZM316.00 202.40L316.00 202.40Q300.40 202.40 288.20 195.70Q276.00 189 269.20 177.10Q262.40 165.20 262.40 150L262.40 150Q262.40 134.60 269.20 122.80Q276.00 111 288.00 104.30Q300.00 97.60 315.60 97.60L315.60 97.60Q330.60 97.60 343.00 105Q355.40 112.40 361.00 126.40L361.00 126.40L336.20 135.20Q333.40 129.40 327.50 125.90Q321.60 122.40 314.40 122.40L314.40 122.40Q307.00 122.40 301.40 125.90Q295.80 129.40 292.60 135.60Q289.40 141.80 289.40 150L289.40 150Q289.40 158.20 292.60 164.30Q295.80 170.40 301.60 174Q307.40 177.60 314.80 177.60L314.80 177.60Q322.00 177.60 327.90 173.80Q333.80 170 336.60 163.80L336.60 163.80L361.60 172.60Q355.80 186.80 343.50 194.60Q331.20 202.40 316.00 202.40ZM403.40 200L377 200L377 100L403.40 100L403.40 118.40Q409.60 109 419.10 104.30Q428.60 99.60 438.80 99.60L438.80 99.60L438.80 125.20Q429.60 125.20 421.50 127.40Q413.40 129.60 408.40 134.60Q403.40 139.60 403.40 147.40L403.40 147.40L403.40 200ZM498 202.4L498 202.4Q483.2 202.4 471.8 195.7Q460.4 189 453.9 177.2Q447.4 165.4 447.4 150L447.4 150Q447.4 134.6 454.1 122.8Q460.8 111 472.5 104.3Q484.2 97.6 499.4 97.6L499.4 97.6Q512.6 97.6 523.7 104.5Q534.8 111.4 541.5 124.7Q548.2 138 548.2 157L548.2 157L475 157Q476 167 483.6 172.9Q491.2 178.8 500.8 178.8L500.8 178.8Q509 178.8 514.2 175.3Q519.4 171.8 522.2 166.2L522.2 166.2L545.8 175.4Q541.6 183.8 534.9 189.9Q528.2 196 519 199.2Q509.8 202.4 498 202.4ZM476.4 137.4L476.4 137.4L519.6 137.4Q519 131.2 515.6 127.4Q512.2 123.6 507.6 121.8Q503 120 498.6 120L498.6 120Q494.4 120 489.5 121.7Q484.6 123.4 480.9 127.2Q477.2 131 476.4 137.4ZM596.60 202.40L596.60 202.40Q578.60 202.40 568.70 194.40Q558.80 186.40 558.80 171.80L558.80 171.80Q558.80 155.80 569.50 147.70Q580.20 139.60 599.60 139.60L599.60 139.60L623.20 139.60Q621.80 130.40 617.40 125.50Q613.00 120.60 604.80 120.60L604.80 120.60Q598.40 120.60 593.20 123.40Q588.00 126.20 584.40 132L584.40 132L561.20 124Q564.00 117.60 569.40 111.50Q574.80 105.40 583.50 101.50Q592.20 97.60 604.80 97.60L604.80 97.60Q620.00 97.60 630.10 103.40Q640.20 109.20 645.10 119.70Q650.00 130.20 649.80 144.60L649.80 144.60L649.20 200L624.60 200L624.20 188.40Q620.40 195.20 613.50 198.80Q606.60 202.40 596.60 202.40ZM601.00 180.40L601.00 180.40Q607.40 180.40 612.60 177.40Q617.80 174.40 620.80 169.60Q623.80 164.80 623.80 159.60L623.80 159.60L623.80 159.20L608.80 159.20Q595.80 159.20 590.80 162.30Q585.80 165.40 585.80 171L585.80 171Q585.80 175.40 589.80 177.90Q593.80 180.40 601.00 180.40Z" fill="#161A3A"/><path d="M509.4 87.6L482.8 87.6L505.6 60L535.2 60L509.4 87.6Z" fill="#FF5F4A"/></svg>`;

  /* ================= Outils ================= */
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const JOURS_SEM = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const dt = (s) => { const [a, m, j] = s.split('-').map(Number); return new Date(Date.UTC(a, m - 1, j)); };
  const jourNum = (x) => (x.getUTCDate() === 1 ? '1<sup>er</sup>' : String(x.getUTCDate()));
  const dateLongue = (s) => { const x = dt(s); return `${jourNum(x)} ${MOIS[x.getUTCMonth()]} ${x.getUTCFullYear()}`; };
  const dateCourte = (s) => { const x = dt(s); return `${jourNum(x)} ${MOIS[x.getUTCMonth()]}`; };
  const dateJour = (s) => { const x = dt(s); const j = JOURS_SEM[x.getUTCDay()]; return `${j[0].toUpperCase()}${j.slice(1)} ${jourNum(x)} ${MOIS[x.getUTCMonth()]}`; };
  const nbJours = (depart, auj) => Math.round((dt(auj) - dt(depart)) / 864e5) + 1;
  const jours = (n) => `${n}${NB}jour${n > 1 ? 's' : ''}`;
  const ord = (n) => (n === 1 ? '1<sup>re</sup>' : `${n}<sup>e</sup>`);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const typo = (html) => html.replace(/>([^<]+)</g, (m, t) => `>${t.replace(/ ([?!:;»])/g, `${NB}$1`).replace(/« /g, `«${NB}`)}<`);
  const minuscule = (s) => s.charAt(0).toLowerCase() + s.slice(1);

  /* ================= Données (exemples.md) ================= */
  const TOUCHE = ['Estime de soi', 'Sécurité', 'Ambitions', 'Relations personnelles', 'Relations sexuelles'];
  const DEFAUTS = ['Égoïsme', 'Malhonnêteté', 'Recherche de soi', 'Peur'];
  const SEPT_DEFAUTS = ['Orgueil', 'Avidité', 'Désir sans égard', 'Colère', 'Excès', 'Jalousie', 'Laisser-aller'];
  const MOI_MEME = 'Moi-même';
  const ADRESSE = 'm.lavoie@exemple.ca';
  const CODE = `482${NB}913`;
  const VERSION = 'Ancréa 1.0';
  const APPAREIL = 'Pixel 8, Android 16';
  const MOTS = [['lanterne', 'rivage', 'tisane', 'boussole', 'érable'], ['galet', 'prairie', 'violon', 'cerise', 'brume'], ['phare', 'sentier', 'mésange', 'argile', 'pomme']];
  const ESSAI = !btnEtats;
  const r = (nom, pourquoi, touche, part) => ({ nom, pourquoi, touche, part });

  function donneesDeDepart() {
    return {
      date: '2026-12-17',
      moment: 'soir',
      lendemain: false,
      verrou: false,
      carteCrise: false,
      pn: 'Dieu',
      parrain: { nom: 'Michel Gagnon', prenom: 'Michel', tel: `613${NB}555-0142`, forme: 'parrain', initiales: 'MG' },
      membres: [
        ['Patrice Ouellette', '613 555-0187'], ['Jean-François Desrosiers-Lachapelle', '613 555-0119'],
        ['Ginette Charbonneau', '819 555-0164'], ['Steve Larocque', '613 555-0103'], ['Amélie Sauvé', '613 555-0150'],
        ['Robert « Bob » Thériault', '613 555-0129'], ['Karine Lalonde', '613 555-0176'],
      ].map(([nom, tel]) => ({ nom, tel: tel.replace(' ', NB) })),
      message: 'As-tu un moment pour parler ?',
      crise: {
        choisies: null,
        question: "Dieu, qu'est-ce que tu veux que je fasse maintenant ?",
        film: "Une bière devient douze. Je me réveille dans le camion sans savoir comment je suis rentré, et ma fille ne me rappelle plus.",
        raisons: 'Ma fille Léa. Mes mains qui ne tremblent plus le matin. Michel qui me fait confiance.',
      },
      deps: [
        { id: 'alcool', nom: 'Alcool', de: "de l'alcool", depart: '2026-07-29', historique: [{ debut: '2026-02-02', fin: '2026-07-27', jours: 176 }], repartDemain: false, nouveauDepart: false },
        { id: 'cannabis', nom: 'Cannabis', de: 'du cannabis', depart: '2026-11-11', historique: [], repartDemain: false, nouveauDepart: false },
      ],
      etape: 4,
      ouvertes: { 1: true, 2: true, 3: true, 4: true },
      jour: { matin: false, soir: false, pause: false, cartes: {} },
      besoin: '',
      defautsPerso: ['Impatience'],
      inv: {
        ressentiments: [
          r('Mon père (Réjean)', "Il ne venait jamais à mes matchs, il était au bar.", ['Estime de soi', 'Sécurité'], ['Égoïsme', 'Peur']),
          r('Ma sœur Isabelle', "Elle a dit à toute la famille que j'étais alcoolique, à Pâques.", ['Estime de soi', 'Relations personnelles'], ['Malhonnêteté', 'Recherche de soi']),
          r('Sophie (mon ex)', 'Elle est partie avec la maison et le chien.', ['Sécurité', 'Relations sexuelles', 'Ambitions'], ['Égoïsme', 'Malhonnêteté']),
          r('Le contremaître Dubé', "Il m'a enlevé le chantier de l'hôpital devant tout le monde.", ['Ambitions', 'Estime de soi'], ['Recherche de soi']),
          r('Le syndic de la copropriété des Jardins-du-Parc', `Une amende pour le bruit du camion à 5${NB}h.`, ['Sécurité'], ['Égoïsme']),
          r('Mon beau-frère Dany', 'Il rit de moi parce que je bois du Pepsi.', ['Estime de soi'], ['Peur']),
          r("L'Agence du revenu du Canada", 'La vérification de 2023.', ['Sécurité', 'Ambitions'], ['Malhonnêteté']),
          r('Le coach Gauthier', 'Il a mis Léa sur le banc tout le tournoi.', ['Relations personnelles'], ['Recherche de soi']),
          r('Ma mère', 'Elle défendait toujours mon père.', ['Sécurité', 'Estime de soi'], []),
          r('Le juge Tremblay', 'Le permis suspendu un an.', ['Ambitions', 'Sécurité'], []),
          r('Mon ancien associé Luc Bisson', "Il a gardé les clients quand on s'est séparés.", ['Ambitions', 'Sécurité'], []),
          r("Le voisin d'en haut", 'Il frappe au plafond quand je rentre tard.', ['Estime de soi'], []),
          r('La banque Laurentienne', 'Le refus du prêt pour le camion.', ['Ambitions'], []),
        ],
        peurs: [
          { texte: 'Finir seul comme mon père', pourquoi: 'Sophie est partie, et Léa me parle à peine.', part: ['Peur', 'Recherche de soi'] },
          { texte: 'Que Léa ne me parle plus', pourquoi: "Je l'ai déçue trop souvent.", part: ['Égoïsme', 'Peur'] },
          { texte: 'Perdre ma licence de maître électricien', pourquoi: "Les chantiers que j'ai faits en lendemain de brosse.", part: ['Malhonnêteté'] },
          { texte: 'Retourner à la clinique de désintox', pourquoi: "Le sevrage de l'hiver dernier.", part: ['Peur'] },
        ],
        torts: [
          { nom: 'Sophie (mon ex)', texte: "J'ai vidé le compte joint pour le bar", part: [] },
          { nom: 'Léa (ma fille)', texte: "Je ne suis pas allé à son spectacle de fin d'année", part: [] },
          { nom: "L'assurance-emploi", texte: "J'ai touché des prestations en travaillant au noir", part: [] },
        ],
        relations: [],
      },
      aRanger: [
        { texte: 'Moi-même à 20 ans', date: '2026-12-16' },
        { texte: 'Le party de Noël du chantier, en 2019', date: '2026-12-16' },
      ],
      derniere: { ressentiments: '2026-12-16', peurs: '2026-12-13', torts: '2026-12-08', relations: null },
      notes: [
        { id: 1, etape: 4, date: '2026-12-09', texte: 'Lui demander si je mets Sophie dans les ressentiments ou dans les relations', aborder: true },
        { id: 2, etape: 4, date: '2026-12-12', texte: 'Michel dit : chercher ma part, pas la leur', aborder: false },
        { id: 3, etape: 4, date: '2026-12-15', texte: 'Finir les peurs avant Noël ?', aborder: true },
        { id: 4, etape: 3, date: '2026-09-02', texte: 'Prière dite avec Michel au stationnement après la réunion', aborder: false },
      ],
      fil: [
        { date: '2026-12-10', texte: 'Cannabis, 30 jours' },
        { date: '2026-11-11', texte: 'Cannabis, 1 jour' },
        { date: '2026-11-11', texte: 'Date de départ : cannabis' },
        { date: '2026-10-26', texte: 'Alcool, 90 jours' },
        { date: '2026-10-24', texte: `${ord(4)} étape en cours` },
        { date: '2026-09-26', texte: 'Alcool, 60 jours' },
        { date: '2026-09-02', texte: `Prière de la ${ord(3)} étape, dite avec Michel` },
        { date: '2026-08-27', texte: 'Alcool, 30 jours' },
        { date: '2026-07-29', texte: 'Alcool, 1 jour' },
        { date: '2026-07-29', texte: "Date de départ : alcool" },
      ],
      gratitudes: [
        { date: '2026-12-16', items: ['Le café avec Michel', "Léa m'a texté", 'Le camion a démarré à -25'] },
        { date: '2026-12-15', items: ['La réunion de jeudi', 'Une journée sans chicane au chantier', 'Dormir huit heures'] },
        { date: '2026-12-14', items: ['Le souper chez ma mère', "Patrice m'a appelé", 'Il a neigé'] },
      ],
      resumeCeMois: false,
      relecture: ['', '', ''],
      reps: [
        { nom: 'Ma sœur Isabelle', etat: 'attente', date: '2026-12-14', source: 'Bilan éclair' },
        { nom: 'Le contremaître Dubé', etat: 'prete', date: '2026-12-15', source: 'Bilan éclair' },
      ],
      bilans: [{ nom: 'Ma sœur Isabelle', date: '2026-12-14' }, { nom: 'Le contremaître Dubé', date: '2026-12-15' }],
      ranges: [],
      nomsAjoutes: [],
      compte: null,
      phrase: false,
      secousse: true,
      signalAttente: null,
      ui: { toast: null, origine: null, criseRetour: '#aujourdhui', sysRetour: '#aujourdhui', ordre: 'saisie', section: 'ressentiments', jet: [], nouvelles: [] },
    };
  }
  let S = donneesDeDepart();

  const PENSEE = "Aujourd'hui seulement, je n'ai pas à tout régler. Je n'ai qu'à faire la prochaine bonne chose.";
  const NOMS_ETAPES = {
    1: 'Admettre que je ne contrôle pas', 2: 'En venir à croire', 3: 'Confier ma volonté', 4: "L'inventaire", 5: 'Tout partager',
    6: 'Être entièrement disposé', 7: 'Demander humblement', 8: 'La liste des réparations', 9: 'Faire amende honorable',
    10: "L'inventaire de chaque jour", 11: 'Prière et méditation', 12: 'Transmettre le message',
  };
  const PRATIQUER = { 1: 'etape-1-pratiquer', 2: 'etape-2-pratiquer', 3: 'etape-3-pratiquer', 4: 'inventaire', 5: 'relecture' };
  const decouvrirTextes = (n) => ({
    4: [
      "Sans crainte, je fais par écrit l'inventaire moral de ma vie, honnêtement et à fond.",
      "Nos besoins sont bons : être aimé, être en sécurité, être reconnu. Mais ils ont souvent dépassé leur mesure, jusqu'à mener notre vie.",
      "L'inventaire cherche à quels moments c'est arrivé, et le tort que cela a fait aux autres, et à soi-même aussi. Sans se ménager, sans s'accabler non plus.",
      "Pour l'écrire, l'application suit le Gros Livre : d'abord tout, d'un jet. Ceux contre qui on est en colère, ses peurs, sa conduite envers les autres. Quelques mots suffisent.",
      "Ensuite, une colonne à la fois pour toute la liste, et sa part pour la fin : pas pour se condamner, pour voir ce qu'on peut changer. Le parrain aide à garder la mesure.",
    ],
    5: [
      `Je dis à ${S.pn}, à moi-même et à une autre personne ce que sont vraiment mes torts, sans rien garder.`,
      "On ne peut pas rester seul avec ce que l'inventaire a mis au jour. Le dire à quelqu'un, tout, même ce qui fait le plus honte, met fin à l'isolement.",
      "C'est aussi un pas vers l'humilité : se voir tel qu'on est, sans grossir ses torts ni les cacher. Une autre personne aide à ne pas se raconter d'histoires.",
      "On choisit cette personne avec soin : quelqu'un d'expérience, qui sait garder un secret. Souvent le parrain, mais pas forcément.",
      `Après, un grand calme vient souvent. Le Gros Livre propose une heure tranquille : relire ce qu'on a fait, vérifier que rien n'est oublié, remercier ${S.pn}.`,
    ],
  }[n]);

  const SECTIONS = {
    ressentiments: { titre: 'Ressentiments', bouton: 'Ressentiment', dans: 'les ressentiments', tete: 'nom', cols: ['pourquoi', 'touche', 'part'], ordres: true },
    peurs: { titre: 'Peurs', bouton: 'Peur', dans: 'les peurs', tete: 'texte', cols: ['peurPourquoi', 'part'], ordres: false },
    torts: { titre: 'Torts causés', bouton: 'Tort causé', dans: 'les torts causés', tete: 'nom', cols: ['fait', 'part'], ordres: true },
    relations: { titre: 'Relations', bouton: 'Relations', dans: 'les relations', tete: 'nom', cols: ['part', 'jalousie', 'faute', 'place'], ordres: true, vide: 'Ta conduite dans les relations, sexuelles comprises : envers qui, ta part, ce que tu aurais dû faire à la place.' },
  };
  const Q = {
    pourquoi: { type: 'texte', titre: 'Pourquoi ?', court: 'Pourquoi', aide: "Ce qui s'est passé, en quelques mots.", champ: 'pourquoi' },
    touche: { type: 'multi', titre: 'Ce que ça touche', court: 'Ce que ça touche', aide: "Choisis tout ce qui s'applique.", champ: 'touche', options: () => TOUCHE },
    part: { type: 'multi', titre: 'Ma part', court: 'Ma part', aide: "Mets de côté ce que l'autre a fait. Ta part n'est pas une faute à expier : c'est ce que tu peux changer.", champ: 'part', options: () => [...DEFAUTS, ...S.defautsPerso], ajout: true },
    peurPourquoi: { type: 'texte', titre: "Pourquoi je l'ai ?", court: "Pourquoi je l'ai", aide: 'Ce qui la nourrit.', champ: 'pourquoi' },
    fait: { type: 'texte', titre: "Qu'ai-je fait ?", court: "Ce que j'ai fait", aide: 'Les faits, en quelques mots.', champ: 'texte' },
    jalousie: { type: 'texte', titre: "Ai-je suscité de la jalousie, du soupçon ou de l'amertume ?", court: 'Jalousie, soupçon, amertume', aide: 'En quelques mots.', champ: 'jalousie' },
    faute: { type: 'texte', titre: 'Où étais-je en faute ?', court: "Où j'étais en faute", aide: 'En quelques mots.', champ: 'faute' },
    place: { type: 'texte', titre: "Qu'aurais-je dû faire à la place ?", court: "Ce que j'aurais dû faire", aide: 'En quelques mots.', champ: 'place' },
  };

  const ACTIONS_CRISE = {
    contact: { libelle: 'Appeler ou écrire', sous: "Michel d'abord, puis tes membres", mot: () => S.parrain.prenom, ico: I.tel },
    ligne: { libelle: "Ligne d'aide", sous: `ConnexOntario, 24${NB}h sur 24`, mot: () => "Ligne d'aide", ico: I.casque },
    respirer: { libelle: 'Respirer', sous: 'Une minute, au rythme de la forme', mot: () => 'Respirer', ico: I.vent },
    question: { libelle: 'Ma question de crise', sous: 'Celle que tu t\'es écrite', mot: () => 'Ma question', ico: I.question },
    halt: { libelle: 'HALT', sous: 'Faim, colère, solitude, fatigue', mot: () => 'HALT', ico: I.h },
    priere: { libelle: 'Prière de la sérénité', sous: 'En grand, avec la voix', mot: () => 'Sérénité', ico: I.lumiere },
    ecrit: { libelle: 'Ce que je me suis écrit', sous: 'Le film, tes raisons', mot: () => 'Mes mots', ico: I.plume },
    eclair: { libelle: 'Bilan éclair', sous: 'Deux questions', mot: () => 'Bilan éclair', ico: I.eclair },
    minuterie: { libelle: "Minuterie d'envie", sous: '5, 10 ou 20 minutes', mot: () => 'Minuterie', ico: I.sablier },
  };
  const CRISE_DEFAUT = ['contact', 'respirer', 'minuterie'];

  /* ================= Petits composants ================= */
  const btnCrise = () => `<button type="button" class="btn-crise" data-a="crise" aria-label="Besoin d'aide maintenant">${ICO_CRISE}</button>`;
  const lienRetour = (href, label = 'Retour') => `<a class="btn-rond" href="${href}" aria-label="${label}">${I.retour}</a>`;
  const btnRetour = (a, label = 'Retour') => `<button type="button" class="btn-rond" data-a="${a}" aria-label="${label}">${I.retour}</button>`;
  const btnFermer = (a, label = 'Fermer') => `<button type="button" class="btn-rond" data-a="${a}" aria-label="${label}">${I.fermer}</button>`;
  const barre = (gauche, titre = '') => `<header class="barre">${gauche || ''}<div class="barre__titre">${titre}</div>${btnCrise()}</header>`;
  const barrePage = (titre) => `<header class="barre"><h1 class="barre__page">${titre}</h1>${btnCrise()}</header>`;
  const ecouter = () => `<button type="button" class="ecouter" data-a="ecouter" aria-pressed="false">${I.hautParleur}<span class="ecouter__mot">Écouter</span><span class="ondes" aria-hidden="true"><i></i><i></i><i></i></span></button>`;
  const secondaires = (...bs) => `<div class="secondaires">${bs.join('')}</div>`;
  const btnTexte = (libelle, a, data = '') => `<button type="button" class="btn btn--texte" data-a="${a}" ${data}>${libelle}</button>`;

  function bandeau() {
    const t = S.ui.toast;
    if (!t || t.pour !== `#${courant.nom}`) return '';
    return `<div class="bandeau" role="status"><span class="bandeau__ico">${I.check}</span><span>${t.texte}</span></div>`;
  }
  function rangee({ titre, sous, a, href, data = '', ico, classe = '' }) {
    const corps = `${ico ? `<span class="rangee__ico">${ico}</span>` : ''}<span class="rangee__corps"><span class="rangee__titre">${titre}</span>${sous ? `<span class="rangee__sous">${sous}</span>` : ''}</span><span class="rangee__fleche">${I.fleche}</span>`;
    return href
      ? `<a class="rangee ${classe}" href="${href}">${corps}</a>`
      : `<button type="button" class="rangee ${classe}" data-a="${a}" ${data}>${corps}</button>`;
  }
  const liste = (items) => `<ul class="rangees">${items.filter(Boolean).map((i) => `<li>${i}</li>`).join('')}</ul>`;
  function onglets(actif) {
    const o = [['aujourdhui', "Aujourd'hui", I.soleil], ['etapes', 'Étapes', I.marches], ['moi', 'Moi', I.personne]];
    return `<nav class="onglets" aria-label="Onglets">${o.map(([k, l, ico]) => `<a href="#${k}"${k === actif ? ' aria-current="page"' : ''}><span class="onglets__ico" aria-hidden="true">${ico}</span>${l}</a>`).join('')}</nav>`;
  }
  const ecran = (contenu, { onglet, nuit, classe = '' } = {}) => `<main class="ecran${onglet ? ' ecran--onglets' : ''}${nuit ? ' ecran--nuit' : ''} ${classe}">${contenu}</main>${onglet ? onglets(onglet) : ''}`;
  const modes = (n, actif) => `<div class="modes" role="tablist" aria-label="Mode de l'étape"><a role="tab" href="#etape-${n}-decouvrir" aria-selected="${actif === 'decouvrir'}">Découvrir</a><a role="tab" href="#${PRATIQUER[n]}" aria-selected="${actif === 'pratiquer'}">Pratiquer</a></div>`;

  /* ================= Calculs ================= */
  const dep = (id) => S.deps.find((d) => d.id === id) || S.deps[0];
  const joursDe = (d) => nbJours(d.depart, S.date);
  function dureeDe(d) {
    const n = joursDe(d);
    if (n < 30) return '';
    const t = { alcool: ['4 mois et 18 jours', '4 mois et 19 jours'], cannabis: ['1 mois et 6 jours', '1 mois et 7 jours'] }[d.id];
    return t ? t[S.lendemain ? 1 : 0].replace(/(\d) /g, `$1${NB}`) : '';
  }
  function jalonDe(d) {
    const n = joursDe(d);
    if (n === 1) return `${d.nom}, premier jour aujourd'hui.`;
    if ([30, 60, 90].includes(n)) return `${d.nom}, ${n} jours aujourd'hui.`;
    return '';
  }
  const estVide = (x) => x === '' || x === null || x === undefined || (Array.isArray(x) && !x.length);
  function repere(s) {
    const l = S.inv[s];
    if (!l.length) return "Aucune entrée pour l'instant";
    return `${l.length}${NB}entrée${l.length > 1 ? 's' : ''} · dernière le ${dateCourte(S.derniere[s] || S.date).replace(' ', NB)}`;
  }
  function compteCol(s, k) {
    const l = S.inv[s];
    const aVenir = l.filter((e) => estVide(e[Q[k].champ])).length;
    return { aVenir, reponses: l.length - aVenir };
  }
  function libCol(s, k) {
    const { aVenir, reponses } = compteCol(s, k);
    const rep = reponses ? `${reponses}${NB}réponse${reponses > 1 ? 's' : ''}` : '';
    const av = aVenir ? `${aVenir}${NB}à venir` : '';
    return [rep, av].filter(Boolean).join(', ');
  }
  const prochaineCol = (s) => (S.inv[s].length ? SECTIONS[s].cols.find((k) => compteCol(s, k).aVenir) : undefined);
  const libProchaine = (s) => { const k = prochaineCol(s); return k ? `${Q[k].court} : ${compteCol(s, k).aVenir}${NB}à${NB}venir` : ''; };
  const teteDe = (s, e) => e[SECTIONS[s].tete];
  const SECTIONS_NOMS = ['ressentiments', 'torts', 'relations'];
  const sansDoublon = (n) => { const vus = new Set(); return n.filter((x) => { const k = norm(x); if (vus.has(k)) return false; vus.add(k); return true; }); };
  function nomsConnus() {
    const n = [];
    SECTIONS_NOMS.forEach((s) => S.inv[s].forEach((e) => e.nom && n.push(e.nom)));
    [S.bilans, S.reps, S.ranges].forEach((l) => l.forEach((x) => n.push(x.nom)));
    S.nomsAjoutes.forEach((x) => n.push(x));
    return sansDoublon(n);
  }
  const tousLesNoms = () => sansDoublon([...nomsConnus(), MOI_MEME]);
  const compteNom = (nom) => SECTIONS_NOMS.reduce((t, s) => t + S.inv[s].filter((e) => norm(e.nom) === norm(nom)).length, 0);
  const bilansDe = (nom) => S.bilans.filter((x) => norm(x.nom) === norm(nom));
  const rangeDe = (nom) => S.ranges.find((x) => norm(x.nom) === norm(nom));
  const nomsDeLaListe = () => nomsConnus().filter((n) => !rangeDe(n));
  const derangerNom = (nom) => { S.ranges = S.ranges.filter((x) => norm(x.nom) !== norm(nom)); };
  const repDe = (nom) => S.reps.find((x) => norm(x.nom) === norm(nom));
  const enAttente = () => S.reps.filter((x) => x.etat === 'attente');
  function setRep(nom, etat, extra = {}) {
    let x = repDe(nom);
    if (!x) { x = { nom, etat, date: S.date, source: 'Bilan éclair' }; S.reps.push(x); }
    return Object.assign(x, { etat }, extra);
  }
  function etatRep(x) {
    if (!x) return '';
    return { question: 'Réparation à préparer', attente: `Attend ton échange avec ${S.parrain.prenom}`, prete: 'Réparation prête', faite: `Réparation faite le ${dateCourte(x.date)}` }[x.etat] || '';
  }
  const notesAborder = () => S.notes.filter((n) => n.aborder).sort((a, b) => (b.date.localeCompare(a.date)) || b.id - a.id);

  /* ================= Aujourd'hui ================= */
  function carteDuMoment() {
    const vu = (k) => S.jour.cartes[k];
    let c = null;
    if (S.carteCrise && !vu('reglage-crise')) {
      c = { cle: 'reglage-crise', kicker: 'Réglage · 1 minute', titre: 'Tes trois gestes pour les moments durs', texte: "Choisis ce que le bouton en haut à droite t'offrira quand ça va mal.", action: 'Choisir', a: 'reglage-crise' };
    } else if (S.moment === 'matin' && !S.jour.matin && !vu('matin')) {
      c = { cle: 'matin', kicker: `Bilan du matin · 2${NB}minutes`, titre: 'Commence ta journée, une question à la fois.', texte: 'Ce dont tu as besoin, ta demande, puis la pensée du jour.', action: 'Commencer', a: 'commencer-matin' };
    } else if (S.moment === 'soir' && !S.jour.soir && !vu('soir')) {
      c = { cle: 'soir', kicker: `Bilan du soir · 3${NB}minutes`, titre: 'Repasse ta journée, une question à la fois.', texte: 'Trois gratitudes, puis où tu en es ce soir.', action: 'Commencer', a: 'commencer-soir' };
    } else if (S.moment === 'journee' && !S.jour.pause && !vu('pause')) {
      c = { cle: 'pause', kicker: `Pause · 2${NB}minutes`, titre: 'Une pause au milieu de la journée.', texte: 'Quatre gestes simples, un à la fois.', action: 'Commencer', a: 'go', data: 'data-to="#pause"' };
    } else if (!vu('etape')) {
      c = S.etape === 5
        ? { cle: 'etape', kicker: `${ord(5)} étape · quelques minutes`, titre: 'Prépare ta 5<sup>e</sup> étape.', texte: 'La relecture, en trois questions, une à la fois.', action: 'Commencer', a: 'go', data: 'data-to="#relecture"' }
        : { cle: 'etape', kicker: `${ord(4)} étape · quelques minutes`, titre: 'Ton inventaire.', texte: 'Écris ce qui te vient, ou reprends une colonne là où tu en étais.', action: "Continuer l'inventaire", a: 'go', data: 'data-to="#inventaire"' };
    } else if (!vu('pensee')) {
      c = { cle: 'pensee', pensee: true };
    }
    if (!c) return `<div class="encart"><p class="encart__titre">Rien d'autre pour l'instant.</p><p class="aide">Le bouton d'aide reste en haut à droite, sur chaque écran.</p></div>`;
    const remettre = `<div class="duo"><button type="button" class="btn btn--sur-corail" data-a="carte-plus-tard" data-cle="${c.cle}">Plus tard</button><button type="button" class="btn btn--sur-corail" data-a="carte-passer" data-cle="${c.cle}">Passer</button></div>`;
    if (c.pensee) {
      return `<article class="carte carte--pensee" aria-labelledby="carte-titre"><p class="carte__kicker">Pensée du jour</p><h2 class="carte__titre" id="carte-titre">${PENSEE}</h2>${ecouter()}${remettre}</article>`;
    }
    return `<article class="carte" aria-labelledby="carte-titre"><p class="carte__kicker">${c.kicker}</p><h2 class="carte__titre" id="carte-titre">${c.titre}</h2><p class="carte__texte">${c.texte}</p><button type="button" class="btn btn--principal" data-a="${c.a}" ${c.data || ''}>${c.action}</button>${remettre}</article>`;
  }

  function rAujourdhui() {
    const deps = S.deps.filter((d) => !d.masque).slice(0, 3);
    const items = deps.map((d) => `<span class="compteurs__item">${d.nom}, <strong>${jours(joursDe(d))}</strong></span>`).join(' · ');
    const jalon = deps.map(jalonDe).filter(Boolean).join(' ');
    return ecran(`
      <header class="barre"><div class="barre__marque">${LOGO_ENTETE}<p class="compteurs">${items}</p></div>${btnCrise()}</header>
      ${jalon ? `<p class="jalon">${jalon}</p>` : ''}
      ${bandeau() ? `<h1 class="sr-only">Aujourd'hui</h1>${bandeau()}` : `<div class="salut"><p class="salut__date">${dateJour(S.date)}</p><h1 class="salut__mot">${S.moment === 'soir' ? 'Bonsoir' : 'Bonjour'}</h1></div>`}
      <button type="button" class="appel" data-a="appeler-parrain"><span class="appel__ico" aria-hidden="true">${I.tel}</span><span class="appel__txt"><span class="appel__nom">Appeler ${S.parrain.prenom}</span><span class="appel__role">Ton ${S.parrain.forme}</span></span></button>
      ${carteDuMoment()}
      ${rangee({ titre: 'Bilan éclair', sous: '<span class="nowrap">Un défaut s\'est montré ?</span> <span class="nowrap">Un tort à réparer ?</span>', a: 'go', data: 'data-to="#bilan-eclair"' })}
    `, { onglet: 'aujourdhui', classe: 'ecran--aujourdhui' });
  }

  /* ================= Bilan du matin ================= */
  const nbMatin = () => 3;
  function rMatinBesoin() {
    return ecran(`${barre(btnFermer('fermer-flux'), 'Bilan du matin')}
      <section class="question">
        <p class="kicker">1 sur ${nbMatin()}</p>
        <h1 class="titre-q"><label for="champ">De quoi as-tu besoin aujourd'hui ?</label></h1>
        <textarea class="champ" id="champ" rows="3">${esc(S.besoin)}</textarea>
        <button type="button" class="btn btn--principal" data-a="matin-continuer">Continuer</button>
        ${secondaires(btnTexte('Plus tard', 'flux-plus-tard', 'data-cle="matin"'), btnTexte('Passer', 'go', 'data-to="#matin-demande"'))}
      </section>`);
  }
  function rMatinDemande() {
    const etat = S.ui.appui || '';
    return ecran(`${barre(btnFermer('fermer-flux'), 'Bilan du matin')}
      <section class="question">
        <p class="kicker">2 sur ${nbMatin()}</p>
        <h1 class="titre-q">La demande du matin</h1>
        <div class="carte"><p class="texte-lu">${S.pn}, pour aujourd'hui seulement, garde-moi abstinent. Montre-moi ce que tu attends de moi et donne-moi ce qu'il faut pour le faire.</p>${ecouter()}</div>
        <p class="aide">C'est une demande, pas une promesse. Garde le doigt appuyé une seconde sur le bouton.</p>
        <button type="button" class="btn btn--principal appui ${etat}" data-hold="matin-demande-ok" aria-describedby="astuce"><span class="appui__rempli" aria-hidden="true"></span>Je le demande</button>
        <p class="astuce" id="astuce" aria-live="polite">${etat === 'partiel' ? 'Encore un instant…' : ''}</p>
        ${secondaires(btnTexte('Plus tard', 'flux-plus-tard', 'data-cle="matin"'), btnTexte('Passer', 'go', 'data-to="#matin-pensee"'))}
      </section>`);
  }
  function rMatinPensee() {
    return ecran(`${barre(btnFermer('fermer-flux'), 'Bilan du matin')}
      <section class="question">
        <p class="kicker">3 sur ${nbMatin()}</p>
        <h1 class="titre-q">Pensée du jour</h1>
        <div class="carte"><p class="texte-lu">${PENSEE}</p>${ecouter()}</div>
        <button type="button" class="btn btn--principal" data-a="matin-terminer">Terminer</button>
      </section>`);
  }

  /* ================= Bilan du soir (forme courte) ================= */
  const nbSoir = () => 2 + S.deps.length;
  function rSoirGratitudes() {
    const g = (S.ui.soir && S.ui.soir.grat) || ['', '', ''];
    const libs = ['Première gratitude', 'Deuxième gratitude', 'Troisième gratitude'];
    return ecran(`${barre(btnFermer('fermer-flux'), 'Bilan du soir')}
      <section class="question">
        <p class="kicker">1 sur ${nbSoir()}</p>
        <h1 class="titre-q" id="q-titre">Pour quoi es-tu reconnaissant ce soir ?</h1>
        <p class="aide">Trois choses, petites ou grandes. Une seule, c'est bien aussi.</p>
        <div class="champs" role="group" aria-labelledby="q-titre">
          ${libs.map((l, i) => `<div class="champ-bloc"><label class="champ-libelle" for="grat-${i}">${l}</label><input class="champ" id="grat-${i}" type="text" autocomplete="off" value="${esc(g[i])}"></div>`).join('')}
        </div>
        <button type="button" class="btn btn--principal" data-a="soir-continuer">Continuer</button>
        ${secondaires(btnTexte('Plus tard', 'flux-plus-tard', 'data-cle="soir"'), btnTexte('Passer', 'soir-passer-grat'))}
      </section>`);
  }
  function rSoirAbstinence() {
    const i = (S.ui.soir && S.ui.soir.dep) || 0;
    const d = S.deps[i];
    return ecran(`${barre(btnFermer('fermer-flux'), 'Bilan du soir')}
      <section class="question">
        <p class="kicker">${i + 2} sur ${nbSoir()} · ${d.nom}</p>
        <h1 class="titre-q">As-tu été abstinent ${d.de} aujourd'hui ?</h1>
        <p class="aide">Réponds simplement. Il n'y a pas de mauvaise réponse.</p>
        <div class="oui-non"><button type="button" class="btn btn--second" data-a="abst" data-v="oui">Oui</button><button type="button" class="btn btn--second" data-a="abst" data-v="non">Non</button></div>
        ${secondaires(btnTexte('Plus tard', 'flux-plus-tard', 'data-cle="soir"'), btnTexte('Passer', 'abst', 'data-v="passer"'))}
      </section>`);
  }
  function rSoirApresNon() {
    const d = dep((S.ui.soir && S.ui.soir.non) || 'cannabis');
    const n = joursDe(d);
    return ecran(`${barre(btnFermer('fermer-flux'), 'Bilan du soir')}
      <section class="question">
        <p class="kicker">${d.nom}</p>
        <h1 class="titre-q">Merci de l'avoir dit.</h1>
        <div class="encart"><p class="texte-lu">Rien n'est perdu. Ton compteur ${d.de} repartira demain, et tes ${jours(n)} restent dans ton historique. Tes étapes, ton inventaire et tes notes restent tels quels.</p>${ecouter()}</div>
        <p class="aide">Ce soir, en parler à ${S.parrain.prenom} peut aider.</p>
        <button type="button" class="btn btn--principal" data-a="appeler-parrain">${I.tel}Appeler ${S.parrain.prenom}</button>
        <button type="button" class="btn btn--second" data-a="soir-suite">Continuer</button>
      </section>`);
  }
  function rSoirMerci() {
    return ecran(`${barre(btnFermer('fermer-flux'), 'Bilan du soir')}
      <section class="question">
        <p class="kicker">${nbSoir()} sur ${nbSoir()}</p>
        <h1 class="titre-q">Merci du soir</h1>
        <div class="carte"><p class="texte-lu">${S.pn}, merci pour cette journée. Merci pour ce qui a été bon, et pour ce que j'ai appris de ce qui ne l'a pas été. Je te confie la nuit et demain.</p>${ecouter()}</div>
        <button type="button" class="btn btn--principal" data-a="soir-terminer">Terminer</button>
      </section>`);
  }

  /* ================= Bilan éclair et réparation ================= */
  function champNom(id = 'champ-nom', valeur = '') {
    return `<input class="champ" id="${id}" type="text" autocomplete="off" autocapitalize="sentences" value="${esc(valeur)}" aria-describedby="${id}-aide">
      <div class="propositions" id="propositions" aria-label="Noms déjà dans ton inventaire"></div>`;
  }
  function rBilanEclair() {
    const q = (S.ui.eclair && S.ui.eclair.q) || 0;
    const tete = barre(btnFermer('fermer-flux'), 'Bilan éclair');
    if (q === 2) {
      return ecran(`${tete}<section class="question">
        <p class="kicker">Un tort à réparer</p>
        <h1 class="titre-q"><label for="champ-nom">Envers qui ?</label></h1>
        <p class="aide" id="champ-nom-aide">Si le nom est déjà dans ton inventaire, choisis-le.</p>
        ${champNom()}
        <button type="button" class="btn btn--principal" data-a="eclair-nom">Continuer</button>
        <p class="astuce" id="astuce" aria-live="polite"></p>
        ${secondaires(btnTexte('Plus tard', 'fermer-flux'), btnTexte('Passer', 'eclair-fin'))}
      </section>`);
    }
    const t = q === 0
      ? { k: '1 sur 2', h: "Un défaut s'est-il montré ?", a: "L'égoïsme, la malhonnêteté, la recherche de soi ou la peur, à l'instant ou plus tôt aujourd'hui." }
      : { k: '2 sur 2', h: 'Y a-t-il un tort à réparer ?', a: "Un geste ou une parole envers quelqu'un, aujourd'hui." };
    return ecran(`${tete}<section class="question">
      ${bandeau()}
      <p class="kicker">${t.k}</p>
      <h1 class="titre-q">${t.h}</h1>
      <p class="aide">${t.a}</p>
      <div class="oui-non"><button type="button" class="btn btn--second" data-a="eclair" data-v="oui">Oui</button><button type="button" class="btn btn--second" data-a="eclair" data-v="non">Non</button></div>
      ${secondaires(btnTexte('Plus tard', 'fermer-flux'), btnTexte('Passer', 'eclair', 'data-v="passer"'))}
    </section>`);
  }
  function rDemande7() {
    return ecran(`${barre(btnFermer('fermer-flux'), 'Bilan éclair')}
      <section class="question">
        <p class="kicker">Demande de la ${ord(7)} étape</p>
        <h1 class="titre-q">Remets ce défaut.</h1>
        <div class="carte"><p class="texte-lu">${S.pn}, ce défaut s'est montré aujourd'hui. Je te le remets. Enlève-le, s'il te plaît, et aide-moi à faire autrement la prochaine fois.</p>${ecouter()}</div>
        <button type="button" class="btn btn--principal" data-a="demande-continuer">Continuer</button>
      </section>`);
  }
  function rNuisance() {
    const nom = (S.ui.reparation && S.ui.reparation.nom) || 'Le contremaître Dubé';
    return ecran(`${barre(btnFermer('fermer-flux'), 'Réparation')}
      <section class="question">
        <p class="kicker">${esc(nom)}</p>
        <h1 class="titre-q">Est-ce que ça pourrait nuire ?</h1>
        <p class="aide">À cette personne ou à d'autres, si tu fais cette réparation.</p>
        <div class="choix-liste">
          <button type="button" class="btn btn--second choix-gros" data-a="nuisance" data-v="non">Non</button>
          <button type="button" class="btn btn--second choix-gros" data-a="nuisance" data-v="oui">Oui</button>
          <button type="button" class="btn btn--second choix-gros" data-a="nuisance" data-v="nsp">Je ne sais pas</button>
        </div>
        ${secondaires(btnTexte('Plus tard', 'fermer-flux'))}
      </section>`);
  }
  function rReparationAttente() {
    const nom = (S.ui.reparation && S.ui.reparation.nom) || 'Le contremaître Dubé';
    return ecran(`${barre(btnFermer('fermer-flux'), 'Réparation')}
      <section class="question">
        <p class="kicker">${esc(nom)}</p>
        <h1 class="titre-q">Parles-en d'abord à ${S.parrain.prenom}.</h1>
        <div class="encart encart--alerte" role="note"><p class="encart__titre">Cette réparation attend votre échange.</p><p class="aide">Le plan s'ouvrira quand tu en auras parlé avec ${S.parrain.prenom}. D'ici là, rien n'est demandé.</p></div>
        <button type="button" class="btn btn--principal" data-a="appeler-parrain">${I.tel}L'appeler</button>
        <button type="button" class="btn btn--second" data-a="attente-fait">C'est fait</button>
        ${secondaires(btnTexte('Plus tard', 'attente-plus-tard'))}
      </section>`);
  }

  /* ================= Étapes ================= */
  function rEtapes() {
    const n = S.etape;
    return ecran(`${barrePage('Étapes')}
      ${bandeau()}
      <button type="button" class="vedette" data-a="ouvrir-etape" data-n="${n}">${ARCHE()}
        <span class="vedette__kicker">Ton étape en cours</span>
        <span class="vedette__titre">${ord(n)} étape</span>
        <span class="vedette__bas"><span class="vedette__sous">${NOMS_ETAPES[n]}</span><span class="rangee__fleche">${I.fleche}</span></span>
      </button>
      <h2 class="titre-groupe">Les 12 étapes</h2>
      ${liste(Array.from({ length: 12 }, (_, i) => i + 1).map((k) => rangee({ titre: `${ord(k)} étape`, sous: NOMS_ETAPES[k], a: 'ouvrir-etape', data: `data-n="${k}"`, classe: 'rangee--basse' })))}
      <h2 class="titre-groupe">Chaque jour</h2>
      ${liste([rangee({ titre: 'Le quotidien', sous: 'Les étapes 10 à 12, chaque jour', a: 'ouvrir-etape', data: 'data-n="q"', classe: 'rangee--basse' })])}
    `, { onglet: 'etapes' });
  }
  function rDecouvrir(n) {
    const pages = decouvrirTextes(n);
    const i = Math.min((S.ui.dec && S.ui.dec[n]) || 0, pages.length - 1);
    const courante = S.etape === n;
    const dernier = i === pages.length - 1;
    let actions;
    if (dernier) {
      actions = courante
        ? `<button type="button" class="btn btn--principal" data-a="go" data-to="#${PRATIQUER[n]}">Pratiquer cette étape</button>`
        : `<button type="button" class="btn btn--principal" data-a="travailler" data-n="${n}">Travailler cette étape</button>`;
    } else {
      actions = `<button type="button" class="btn btn--principal" data-a="dec-page" data-n="${n}" data-d="1">Suivant</button>${courante ? '' : `<button type="button" class="btn btn--second" data-a="travailler" data-n="${n}">Travailler cette étape</button>`}`;
    }
    return ecran(`${barre(btnFermer('fermer-etape'), `${ord(n)} étape`)}
      ${modes(n, 'decouvrir')}
      <section class="contenu">
        <h1 class="sr-only">${ord(n)} étape, Découvrir</h1>
        <p class="kicker num" aria-live="polite">${i + 1} sur ${pages.length}</p>
        <div class="page-decouvrir${i === 0 ? ' page-decouvrir--texte' : ''}">${i === 0 ? ARCHE() : ARCHE('#FFD6C8')}
          ${i === 0 ? '<p class="carte__kicker">Le texte de l\'étape, avec nos mots</p>' : ''}
          <p class="page-decouvrir__texte">${pages[i]}</p>
        </div>
        ${ecouter()}
        ${actions}
        ${i > 0 ? secondaires(btnTexte('Précédent', 'dec-page', `data-n="${n}" data-d="-1"`)) : ''}
      </section>`);
  }
  function aussiEtape(n, avant = []) {
    const notes = S.notes.filter((x) => x.etape === n);
    const ab = notes.filter((x) => x.aborder).length;
    return [
      S.etape !== n ? rangee({ titre: 'Travailler cette étape', sous: `Ton étape en cours est la ${ord(S.etape)}`, a: 'travailler', data: `data-n="${n}"` }) : '',
      ...avant,
      rangee({ titre: 'Notes de parrainage', sous: notes.length ? `${notes.length}${NB}note${notes.length > 1 ? 's' : ''}${ab ? ` · ${ab}${NB}à aborder` : ''}` : 'Aucune note pour l\'instant', a: 'ouvrir-notes', data: `data-n="${n}"` }),
      rangee({ titre: 'Lire le texte officiel', sous: 'Sur le site des AA', a: 'navigateur', data: 'data-url="aa.org/fr/the-twelve-steps" data-titre="Les Douze Étapes"' }),
      rangee({ titre: 'Mon texte', sous: 'Le texte de ton propre livre', href: '#mon-texte' }),
    ];
  }
  function rInventaire() {
    const n = S.aRanger.length;
    return ecran(`${barre(btnFermer('fermer-etape'), `${ord(4)} étape`)}
      ${bandeau()}
      ${modes(4, 'pratiquer')}
      <div class="entete"><h1 class="titre-q">L'inventaire</h1><p class="aide">D'abord tout écrire, d'un jet. Ensuite, une colonne à la fois. Rien ne presse.</p></div>
      <button type="button" class="btn btn--principal" data-a="go" data-to="#inventaire-ecrire">${I.plume}Écrire</button>
      ${n ? liste([rangee({ titre: 'À ranger', sous: `${n}${NB}élément${n > 1 ? 's' : ''} que tu n'as pas encore rangé${n > 1 ? 's' : ''}`, href: '#inventaire-a-ranger', ico: I.bac, classe: 'rangee--attente' })]) : ''}
      ${liste(Object.keys(SECTIONS).map((s) => {
        const p = libProchaine(s);
        return rangee({ titre: SECTIONS[s].titre, sous: `${repere(s)}${p ? `<span class="rangee__suite">${p}</span>` : ''}`, a: 'ouvrir-section', data: `data-s="${s}"` });
      }))}
      ${liste([rangee({ titre: 'Personnes et organismes', sous: nbNoms(nomsDeLaListe().length), href: '#noms', ico: I.personne })])}
      <h2 class="titre-groupe">Aussi dans cette étape</h2>
      ${liste(aussiEtape(4, [rangee({ titre: 'Ce qui revient', sous: 'Ce qui est touché, ta part, les noms', href: '#ce-qui-revient' })]))}
    `);
  }
  function boutonsRanger(actif, titreId) {
    return `<div class="ranger" role="group" aria-labelledby="${titreId || 'ranger-titre'}">
      ${titreId ? '' : '<p class="ranger__titre" id="ranger-titre">Où ça va ?</p>'}
      <div class="ranger__grille">${Object.keys(SECTIONS).map((s) => `<button type="button" class="btn btn--principal ranger__btn" data-a="ranger" data-s="${s}"${actif ? '' : ' aria-disabled="true"'}>${SECTIONS[s].bouton}</button>`).join('')}</div>
    </div>`;
  }
  const libListe = (s) => (s === 'aRanger' ? 'À ranger' : SECTIONS[s].bouton);
  function recentsHTML() {
    const l = S.ui.jet || [];
    if (!l.length) return '';
    return `<h2 class="titre-groupe">Ce que tu viens d'écrire</h2>
      <ul class="jet-liste">${l.slice().reverse().map((x) => `<li class="jet-item"><span class="jet-item__texte">${esc(x.texte)}</span><span class="etiquette">${libListe(x.s)}</span></li>`).join('')}</ul>`;
  }
  function rEcrire() {
    const pour = S.ui.ecrirePour || '';
    return ecran(`${barre(lienRetour(pour ? '#nom' : '#inventaire'), `${ord(4)} étape`)}
      <section class="question">
        <p class="kicker">Écrire d'un jet</p>
        <h1 class="titre-q"><label for="champ-nom">Écris ce qui te vient</label></h1>
        <p class="aide" id="champ-nom-aide">Un nom, une peur : quelques mots suffisent. Le Gros Livre commence par ceux contre qui tu es en colère, puis tes peurs, puis ta conduite envers les autres.</p>
        ${champNom('champ-nom', pour)}
        ${boutonsRanger(!!pour)}
        ${secondaires(btnTexte('Je ne sais pas encore', 'jet-a-ranger'))}
        <p class="astuce jet-annonce" id="astuce" aria-live="polite"></p>
        <p class="aide">Des pistes : toi-même, ta famille, ton travail, tes amours, l'argent, l'école, la justice, les institutions.</p>
        <div class="jet-recents" id="jet-recents">${recentsHTML()}</div>
        <button type="button" class="btn btn--second" data-a="jet-terminer">Terminer</button>
      </section>`);
  }
  function rARanger() {
    const R = S.ui.ranger || (S.ui.ranger = { idx: 0, pos: 0 });
    const tete = barre(lienRetour('#inventaire'), `${ord(4)} étape`);
    const x = S.aRanger[R.idx];
    if (!x) {
      return ecran(`${tete}<section class="question">
        <p class="kicker">À ranger</p>
        <div class="encart"><h1 class="encart__titre">Rien à ranger pour l'instant.</h1></div>
        <button type="button" class="btn btn--principal" data-a="go" data-to="#inventaire">Revenir à l'inventaire</button>
      </section>`);
    }
    const total = R.pos + S.aRanger.length - R.idx;
    return ecran(`${tete}<section class="question">
      ${bandeau()}
      <p class="kicker">À ranger · ${R.pos + 1} sur ${total}</p>
      <div class="encart encart--element"><p class="encart__titre">${esc(x.texte)}</p><p class="aide">Écrit le ${dateCourte(x.date)}</p></div>
      <h1 class="titre-q" id="q-titre">Où ça va ?</h1>
      <p class="aide">Choisis la liste. Si tu hésites, garde-le pour en parler avec ton parrain.</p>
      ${boutonsRanger(true, 'q-titre')}
      ${secondaires(btnTexte('Plus tard', 'go', 'data-to="#inventaire"'), btnTexte('Je ne sais pas encore', 'ranger-garder'))}
    </section>`);
  }
  function trier(l, ordre) {
    const x = l.map((e, i) => ({ e, i }));
    const cmp = {
      saisie: () => 0,
      nom: (a, b) => (a.e.nom || a.e.texte || '').localeCompare(b.e.nom || b.e.texte || '', 'fr', { sensitivity: 'base' }),
      defaut: (a, b) => ((a.e.part && a.e.part[0]) || '~').localeCompare((b.e.part && b.e.part[0]) || '~', 'fr'),
    }[ordre] || (() => 0);
    return x.sort((a, b) => cmp(a, b) || a.i - b.i);
  }
  function entreeHTML(s, e) {
    const kTexte = SECTIONS[s].cols.find((k) => Q[k].type === 'texte');
    const texte = kTexte ? e[Q[kTexte].champ] : '';
    const tags = (e.part || []).map((p) => `<span class="etiquette">${esc(p)}</span>`).join('');
    const nouvelle = (S.ui.nouvelles || []).includes(e);
    return `<li class="entree${nouvelle ? ' entree--nouvelle' : ''}"><p class="entree__nom">${esc(teteDe(s, e) || 'Sans nom')}</p>${texte ? `<p class="entree__texte">${esc(texte)}</p>` : ''}${tags ? `<div class="etiquettes">${tags}</div>` : ''}</li>`;
  }
  function rSection() {
    const s = S.ui.section || 'ressentiments';
    const SEC = SECTIONS[s];
    const l = S.inv[s];
    const ordres = [['saisie', 'Ordre de saisie'], ['nom', 'Par nom'], ['defaut', 'Par défaut']].filter(([k]) => SEC.ordres || k !== 'nom');
    const ordre = S.ui.ordre || 'saisie';
    const k = prochaineCol(s);
    const ecrire = `<button type="button" class="btn btn--second" data-a="go" data-to="#inventaire-ecrire">${I.plume}Écrire</button>`;
    const corps = l.length
      ? `${k ? `<article class="carte carte--colonne" aria-labelledby="pc-titre"><p class="carte__kicker">Prochaine colonne</p><h2 class="carte__titre" id="pc-titre">${libProchaine(s)}</h2><button type="button" class="btn btn--principal" data-a="ouvrir-colonne" data-k="${k}">Continuer</button></article>` : ''}
        <div class="groupe-tete"><h2 class="titre-groupe">Une colonne à la fois</h2><p class="groupe-tete__aide">Une question pour toute la liste, une entrée après l'autre. Le Gros Livre garde ta part pour la fin.</p></div>
        ${liste(SEC.cols.map((c) => rangee({ titre: Q[c].titre, sous: libCol(s, c), a: 'ouvrir-colonne', data: `data-k="${c}"` })))}
        <h2 class="titre-groupe">La liste</h2>
        <div class="ordres" role="radiogroup" aria-label="Ordre de la liste">${ordres.map(([o, lib]) => `<button type="button" class="ordre" role="radio" aria-checked="${o === ordre}" data-a="ordre" data-k="${o}">${lib}</button>`).join('')}</div>
        <ol class="entrees" aria-label="${SEC.titre}">${trier(l, ordre).map(({ e }) => entreeHTML(s, e)).join('')}</ol>
        ${ecrire}`
      : `<div class="encart"><p class="encart__titre">Aucune entrée pour l'instant.</p>${SEC.vide ? `<p class="aide">${SEC.vide}</p>` : ''}</div>${ecrire}`;
    return ecran(`${barre(lienRetour('#inventaire'), `${ord(4)} étape`)}
      ${bandeau()}
      <div class="entete"><p class="kicker">Inventaire</p><h1 class="titre-q">${SEC.titre}</h1><p class="aide">${repere(s)}</p></div>
      ${corps}
      ${s === 'relations' ? liste([rangee({ titre: 'Ce que je veux pour mes relations', sous: 'Un texte libre, à part des entrées', href: '#relations-souhaits' })]) : ''}
    `);
  }
  function initColonne(s, k) {
    const l = S.inv[s];
    let ids = l.map((_, i) => i).filter((i) => estVide(l[i][Q[k].champ]));
    if (!ids.length) ids = l.map((_, i) => i);
    return { s, k, ids, pos: 0, tmp: null };
  }
  function defautsProposes() {
    const restants = SEPT_DEFAUTS.filter((x) => !DEFAUTS.concat(S.defautsPerso).some((y) => norm(y) === norm(x)));
    if (!restants.length) return '';
    return `<div class="pastilles-bloc"><p class="aide" id="defauts-aide">Des noms pour t'aider, d'après le Douze et Douze.</p>
      <div class="pastilles" role="group" aria-labelledby="defauts-aide">${restants.map((x) => `<button type="button" class="pastille" data-a="defaut-propose" data-v="${esc(x)}">${I.plus}${x}</button>`).join('')}</div></div>`;
  }
  function rColonne() {
    if (!S.ui.colonne) { const s0 = S.ui.section || 'ressentiments'; S.ui.colonne = initColonne(s0, prochaineCol(s0) || SECTIONS[s0].cols[0]); }
    const C = S.ui.colonne;
    const SEC = SECTIONS[C.s];
    const q = Q[C.k];
    const e = S.inv[C.s][C.ids[C.pos]];
    if (!e) {
      return ecran(`${barre(lienRetour('#inventaire-section'), SEC.titre)}<section class="question">
        <p class="kicker">${q.court}</p>
        <div class="encart"><h1 class="encart__titre">Aucune entrée pour l'instant.</h1></div>
        <button type="button" class="btn btn--principal" data-a="go" data-to="#inventaire-section">Revenir à la liste</button>
      </section>`);
    }
    const val = e[q.champ];
    const avant = SEC.cols.slice(0, SEC.cols.indexOf(C.k)).map((c) => {
      const x = e[Q[c].champ];
      if (estVide(x)) return '';
      return Array.isArray(x) ? `<p class="encart__ligne">${Q[c].court} : ${esc(x.map(minuscule).join(', '))}</p>` : `<p class="encart__ligne">${esc(x)}</p>`;
    }).join('');
    let corps;
    if (q.type === 'texte') {
      corps = `<h1 class="titre-q"><label for="champ">${q.titre}</label></h1><p class="aide">${q.aide}</p>
        <textarea class="champ" id="champ" rows="3" aria-describedby="col-entree">${esc(val || '')}</textarea>`;
    } else {
      if (!C.tmp) C.tmp = Array.isArray(val) ? [...val] : [];
      corps = `<h1 class="titre-q" id="q-titre">${q.titre}</h1><p class="aide">${q.aide}</p>
        <div class="choix-liste" role="group" aria-labelledby="q-titre" aria-describedby="col-entree">${q.options().map((o) => `<button type="button" class="choix" data-a="col-multi" data-v="${esc(o)}" aria-pressed="${C.tmp.includes(o)}"><span>${o}</span><span class="choix__marque" aria-hidden="true">${I.check}</span></button>`).join('')}</div>
        ${q.ajout ? (S.ui.ajoutDefaut
          ? `<div class="champ-bloc"><label class="champ-libelle" for="champ-defaut">Nouveau défaut</label><input class="champ" id="champ-defaut" type="text" autocomplete="off"></div>${defautsProposes()}<button type="button" class="btn btn--second" data-a="defaut-ajouter">${I.plus}Ajouter ce défaut</button>`
          : `<button type="button" class="btn btn--second" data-a="defaut-ouvrir">${I.plus}Ajouter un défaut</button>`) : ''}`;
    }
    return ecran(`${barre(btnRetour('col-retour'), SEC.titre)}
      <section class="question">
        <p class="kicker">${q.court} · ${C.pos + 1} sur ${C.ids.length}</p>
        <div class="encart encart--element" id="col-entree"><p class="encart__titre">${esc(teteDe(C.s, e))}</p>${avant}</div>
        ${corps}
        <button type="button" class="btn btn--principal" data-a="col-continuer">Continuer</button>
        ${secondaires(btnTexte('Plus tard', 'col-plus-tard'), btnTexte('Passer', 'col-passer'))}
      </section>`);
  }

  function rNotes() {
    const n = S.ui.notesEtape || 4;
    if (S.ui.noteAjout) {
      return ecran(`${barre(btnRetour('note-annuler'), `${ord(n)} étape`)}
        <section class="question">
          <p class="kicker">Notes de parrainage</p>
          <h1 class="titre-q"><label for="champ-note">Ta note</label></h1>
          <textarea class="champ" id="champ-note" rows="3"></textarea>
          <button type="button" class="bascule" data-a="note-aborder" aria-pressed="${!!S.ui.noteAborder}">À aborder<span class="bascule__piste" aria-hidden="true"></span></button>
          <p class="aide">Une note « à aborder » paraît aussi sur la fiche de ${S.parrain.prenom}, pour votre prochaine conversation.</p>
          <button type="button" class="btn btn--principal" data-a="note-enregistrer">Enregistrer</button>
          <p class="astuce" id="astuce" aria-live="polite"></p>
          ${secondaires(btnTexte('Plus tard', 'note-annuler'))}
        </section>`);
    }
    const notes = S.notes.filter((x) => x.etape === n).sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
    return ecran(`${barre(lienRetour(`#${PRATIQUER[n] || 'etapes'}`), `${ord(n)} étape`)}
      ${bandeau()}
      <div class="entete"><h1 class="titre-q">Notes de parrainage</h1><p class="aide">Ce que tu travailles avec ${S.parrain.prenom}, daté.</p></div>
      <button type="button" class="btn btn--principal" data-a="note-ouvrir">${I.plus}Ajouter une note</button>
      ${notes.length ? `<ul class="pile">${notes.map((x) => `<li class="note${S.ui.noteNouvelle === x.id ? ' note--nouvelle' : ''}"><p class="note__texte">${esc(x.texte)}</p><div class="note__pied"><span class="note__date">${dateLongue(x.date)}</span>${x.aborder ? `<span class="etiquette etiquette--aborder">${I.drapeau}À aborder</span>` : ''}</div></li>`).join('')}</ul>`
        : `<div class="encart"><p class="encart__titre">Aucune note pour l'instant.</p></div>`}
    `);
  }

  function rPassage() {
    const n = S.ui.passage || 5;
    return ecran(`${barre(lienRetour(`#etape-${n}-decouvrir`), `${ord(n)} étape`)}
      <section class="question">
        <div class="carte" style="min-height:190px;justify-content:flex-end">${ARCHE()}<p class="carte__kicker">Passer à la ${ord(n)} étape</p><h1 class="carte__titre" style="font-size:var(--t-question)">L'as-tu vu avec ton parrain ?</h1></div>
        <p class="aide">On change d'étape avec son parrain. Ta ${ord(S.etape)} étape reste ouverte : rien de ce que tu y as fait n'est perdu.</p>
        <button type="button" class="btn btn--principal" data-a="passage-oui">Oui</button>
        <button type="button" class="btn btn--second" data-a="appeler-parrain">${I.tel}L'appeler</button>
        ${secondaires(btnTexte('Plus tard', 'go', `data-to="#etape-${n}-decouvrir"`))}
      </section>`);
  }

  const RELECTURE_Q = ["Qu'est-ce qui revient le plus souvent ?", 'Où est ta part, chaque fois ?', "Qu'est-ce qui sera le plus dur à dire ?"];
  function rRelecture() {
    return ecran(`${barre(btnFermer('fermer-etape'), `${ord(5)} étape`)}
      ${bandeau()}
      ${modes(5, 'pratiquer')}
      <div class="entete"><h1 class="titre-q">Tout partager</h1><p class="aide">Prépare ce que tu vas dire, puis dis-le à une personne de confiance.</p></div>
      <h2 class="titre-groupe">La relecture, en trois questions</h2>
      ${liste(RELECTURE_Q.map((q, i) => rangee({ titre: q, sous: S.relecture[i] ? esc(S.relecture[i]) : 'Pas encore de réponse', a: 'relecture-q', data: `data-i="${i}"` })))}
      <h2 class="titre-groupe">Aussi dans cette étape</h2>
      ${liste(aussiEtape(5, [
        rangee({ titre: 'Produire le résumé', sous: S.resumeCeMois ? 'Prochain résumé gratuit le 1<sup>er</sup> janvier 2027' : 'Tout ton inventaire en PDF, pour ta 5<sup>e</sup> étape', a: 'go', data: 'data-to="#resume"' }),
        rangee({ titre: 'Choisir la bonne personne', sous: 'À qui tout dire', href: '#bonne-personne' }),
        rangee({ titre: "Je l'ai faite", sous: 'Avec qui, quand, et après la conversation', href: '#cinquieme-faite' }),
      ]))}
    `);
  }
  function rRelectureQuestion() {
    const i = S.ui.relQ || 0;
    return ecran(`${barre(lienRetour('#relecture'), `${ord(5)} étape`)}
      <section class="question">
        <p class="kicker">Relecture · ${i + 1} sur 3</p>
        <h1 class="titre-q"><label for="champ">${RELECTURE_Q[i]}</label></h1>
        ${i === 0 ? '<a class="lien-fort" href="#ce-qui-revient">Voir ce qui revient dans ton inventaire</a>' : ''}
        <textarea class="champ" id="champ" rows="4">${esc(S.relecture[i])}</textarea>
        <button type="button" class="btn btn--principal" data-a="relecture-continuer">Continuer</button>
        ${secondaires(btnTexte('Plus tard', 'go', 'data-to="#relecture"'), btnTexte('Passer', 'relecture-passer'))}
      </section>`);
  }
  function rResume() {
    const etat = S.ui.resumeEtat || (S.resumeCeMois ? 'limite' : 'dispo');
    const tete = barre(lienRetour('#relecture'), `${ord(5)} étape`);
    if (etat === 'limite') {
      return ecran(`${tete}<section class="question">
        <p class="kicker">Résumé</p>
        <h1 class="titre-q">Ton résumé du mois est déjà fait.</h1>
        <div class="encart"><p class="encart__titre">Le prochain résumé gratuit sera possible le 1<sup>er</sup> janvier 2027.</p><p class="aide">Ton inventaire, lui, n'a aucune limite : tu peux continuer d'y écrire.</p></div>
        ${ecouter()}
        <button type="button" class="btn btn--principal" data-a="go" data-to="#relecture"><span>Revenir à la ${ord(5)} étape</span></button>
        <p class="aide">Avec Confort, tu produis un résumé quand tu veux. <a href="#confort">Voir Confort</a></p>
      </section>`);
    }
    if (etat === 'echec') {
      return ecran(`${tete}<section class="question">
        <p class="kicker">Résumé</p>
        <h1 class="titre-q">Le résumé n'a pas pu être produit.</h1>
        <p class="aide">Rien n'est compté pour ce mois. Tu peux recommencer.</p>
        <button type="button" class="btn btn--principal" data-a="produire-pdf">Recommencer</button>
        ${secondaires(btnTexte('Plus tard', 'go', 'data-to="#relecture"'))}
      </section>`);
    }
    return ecran(`${tete}<section class="question">
      <p class="kicker">Résumé</p>
      <h1 class="titre-q">Tout ton inventaire, dans un PDF</h1>
      <p class="aide">Chaque liste, chaque entrée avec ses colonnes, dans l'ordre où tu l'as écrite. Rien n'est trié, rien n'est laissé de côté.</p>
      <div class="encart"><p class="encart__titre">À qui le montrer</p><p class="aide">À la personne avec qui tu fais ta ${ord(5)} étape, souvent ton parrain. Le fichier porte le titre « Inventaire » et la date, sans nom ni logo.</p></div>
      ${ecouter()}
      <button type="button" class="btn btn--principal" data-a="produire-pdf">${I.doc}Produire le PDF</button>
      <p class="aide" style="text-align:center">Un résumé gratuit par mois.</p>
      ${secondaires(btnTexte('Plus tard', 'go', 'data-to="#relecture"'))}
    </section>`);
  }
  function rBonnePersonne() {
    return ecran(`${barre(lienRetour('#relecture'), `${ord(5)} étape`)}
      <section class="question">
        <h1 class="titre-q">Choisir la bonne personne</h1>
        <div class="encart"><p class="texte-lu">Choisis quelqu'un qui sait garder un secret et qui comprend la démarche des étapes. Souvent, c'est ton parrain.</p></div>
        <div class="encart"><p class="texte-lu">Ton inventaire nomme d'autres personnes. Avant de parler, pense à elles : ce que tu dis ne doit pas leur nuire.</p></div>
        <div class="encart"><p class="texte-lu">Prends un moment où vous ne serez pas pressés. Tout dire demande du temps.</p></div>
        ${ecouter()}
      </section>`);
  }

  /* ================= Moi ================= */
  function rMoi() {
    const g = (titre, items) => `<h2 class="titre-groupe">${titre}</h2>${liste(items)}`;
    return ecran(`${barrePage('Moi')}
      ${bandeau()}
      ${g('Toi', [
        rangee({ titre: 'Profil', sous: 'Accord, Puissance supérieure, langue, province, heures', href: '#profil' }),
        rangee({ titre: 'Dépendances et compteurs', sous: S.deps.map((d) => d.nom).join(', '), href: '#compteurs' }),
      ])}
      ${g('Ton entourage', [
        rangee({ titre: S.parrain.nom, sous: `Ton ${S.parrain.forme}`, href: '#parrain' }),
        rangee({ titre: 'Membres', sous: `${S.membres.length} membres`, href: '#membres' }),
        rangee({ titre: "Groupe d'attache", sous: 'Groupe du Renouveau de Hawkesbury', href: '#groupe' }),
        rangee({ titre: 'Trouver une réunion', sous: 'Sur le site des AA', a: 'navigateur', data: 'data-url="aa.org/find-aa/world?cc=CA" data-titre="Trouver une réunion des AA"' }),
      ])}
      ${g('Ton chemin', [
        rangee({ titre: 'Fil du chemin', sous: 'Ce que tu as fait, daté', href: '#fil-du-chemin' }),
        rangee({ titre: "Vue de l'évolution", sous: 'Tes bilans et ton abstinence, par semaine', href: '#evolution' }),
        rangee({ titre: 'Gratitudes passées', sous: 'Du plus récent au plus ancien', href: '#gratitudes' }),
      ])}
      ${g('Les moments durs', [
        rangee({ titre: 'Crise', sous: "Tes trois gestes, ta question, ce que tu t'es écrit", href: '#crise-reglages' }),
      ])}
      ${g('Réglages', [
        rangee({ titre: 'Notifications', sous: 'Tes rappels et leurs heures', href: '#notifications' }),
        rangee({ titre: 'Verrou et confidentialité', sous: "Ce qui protège l'application", href: '#verrou-reglages' }),
        `<button type="button" class="bascule bascule--rangee" data-a="secousse" aria-pressed="${S.secousse}"><span class="rangee__corps"><span class="rangee__titre">Secouer pour signaler</span><span class="rangee__sous">${S.secousse ? 'Une secousse ouvre le signalement' : 'Coupé : le signalement reste ici, dans Moi'}</span></span><span class="bascule__piste" aria-hidden="true"></span></button>`,
      ])}
      ${g('Confort et soutiens', [
        rangee({ titre: 'Confort', sous: "Ce que l'abonnement ajoute", href: '#confort' }),
        rangee({ titre: 'Soutiens', sous: "Soutenir l'application", href: '#soutiens' }),
      ])}
      ${g('Tes données', [
        rangee({ titre: 'Compte', sous: sousCompte(), href: '#compte' }),
        rangee({ titre: 'Export', sous: 'Toutes tes données dans un fichier', href: '#export' }),
        rangee({ titre: 'Sauvegarde et restauration', sous: 'Pour changer de téléphone', href: '#sauvegarde' }),
        rangee({ titre: 'Effacer toutes mes données', sous: 'Avec deux confirmations', href: '#effacement', classe: 'rangee--danger' }),
      ])}
      ${g('Ancréa', [
        rangee({ titre: 'À propos', sous: "Qui l'a faite, et ce qu'elle n'est pas", href: '#a-propos' }),
        rangee({ titre: 'Lexique', sous: 'Les mots du programme', href: '#lexique' }),
        rangee({ titre: 'Signaler un problème ou une idée', sous: S.signalAttente ? `${S.secousse ? 'Ou secoue ton téléphone' : 'Un problème, une idée'}<span class="rangee__suite">Ton message attend d'être renvoyé</span>` : (S.secousse ? 'Ou secoue ton téléphone' : 'Un problème, une idée'), a: S.signalAttente ? 'signal-reprendre' : 'signaler' }),
      ])}
    `, { onglet: 'moi' });
  }
  function sousCompte() {
    const c = S.compte;
    if (!c) return 'Une copie chiffrée, gratuite';
    const suite = { reseau: "Pas de réseau : ta copie partira plus tard", attente: `Copie en attente, dernière ${c.derniere}` }[c.etat];
    return `${esc(c.adresse)}${suite ? `<span class="rangee__suite">${suite}</span>` : `<span class="rangee__ligne">Dernière copie ${c.derniere.split(',')[0]}</span>`}`;
  }
  function rParrain() {
    const p = S.parrain;
    const items = [
      ...enAttente().map((x, i) => ({ date: x.date, rang: 0, html: `<li class="note"><p class="note__texte" id="ra-${i}">Réparation : ${esc(x.nom)}</p><div class="note__pied"><span class="note__date">${x.source || 'Bilan éclair'} · ${dateCourte(x.date)}</span><button type="button" class="btn-petit" data-a="reparation-abordee" data-v="${esc(x.nom)}" aria-describedby="ra-${i}">${I.check}Abordée</button></div></li>` })),
      ...notesAborder().map((x) => ({ date: x.date, rang: 1, html: `<li class="note"><p class="note__texte" id="na-${x.id}">${esc(x.texte)}</p><div class="note__pied"><span class="note__date">${ord(x.etape)} étape · ${dateCourte(x.date)}</span><button type="button" class="btn-petit" data-a="note-abordee" data-id="${x.id}" aria-describedby="na-${x.id}">${I.check}Abordée</button></div></li>` })),
    ].sort((a, b) => b.date.localeCompare(a.date) || a.rang - b.rang);
    return ecran(`<header class="barre">${lienRetour('#moi')}<div class="pousse"></div><a class="btn btn--texte" href="#parrain-saisie">Modifier</a>${btnCrise()}</header>
      ${bandeau()}
      <section class="fiche">${ARCHE()}
        <p class="carte__kicker">Ton ${p.forme}</p>
        <h1 class="fiche__nom">${p.nom}</h1>
        <p class="fiche__tel">${p.tel}</p>
        <div class="duo"><button type="button" class="btn btn--principal" data-a="appeler-parrain">${I.tel}Appeler</button><button type="button" class="btn btn--sur-corail" data-a="ecrire-parrain">${I.bulle}Écrire</button></div>
      </section>
      <h2 class="titre-groupe">À aborder avec ${p.prenom}</h2>
      ${items.length ? `<ul class="pile">${items.map((x) => x.html).join('')}</ul>`
        : `<div class="encart"><p class="encart__titre">Rien à aborder pour l'instant.</p><p class="aide">Une note marquée « à aborder », ou une réparation qui attend votre échange, paraît ici.</p></div>`}
    `, { onglet: 'moi' });
  }
  function rFil() {
    const l = S.fil.map((x, i) => ({ x, i })).sort((a, b) => b.x.date.localeCompare(a.x.date) || a.i - b.i);
    return ecran(`${barre(lienRetour('#moi'))}
      <div class="entete"><h1 class="titre-q">Fil du chemin</h1><p class="aide">Ce que tu as fait, daté, du plus récent au plus ancien.</p></div>
      <ol class="fil">${l.map(({ x }) => `<li class="fil__item"><span class="fil__point" aria-hidden="true"></span><span class="fil__corps"><span class="fil__date">${dateLongue(x.date)}</span><span class="fil__texte">${x.texte}</span></span></li>`).join('')}</ol>
    `, { onglet: 'moi' });
  }
  function rCompteurs() {
    return ecran(`${barre(lienRetour('#moi'))}
      ${bandeau()}
      <div class="entete"><h1 class="titre-q">Dépendances et compteurs</h1></div>
      ${liste(S.deps.map((d) => rangee({ titre: d.nom, sous: `${jours(joursDe(d))} · depuis le ${dateLongue(d.depart)}`, a: 'ouvrir-compteur', data: `data-id="${d.id}"` })))}
      <a class="btn btn--second" href="#ajouter-dependance">${I.plus}Ajouter une dépendance</a>
    `, { onglet: 'moi' });
  }
  function rCompteur() {
    const d = dep(S.ui.dep || 'alcool');
    const n = joursDe(d);
    const duree = dureeDe(d);
    return ecran(`${barre(lienRetour('#compteurs'))}
      <section class="fiche">${ARCHE()}
        <p class="carte__kicker">${d.nom}</p>
        <h1 class="gros-chiffre">${jours(n)}</h1>
        ${duree ? `<p class="fiche__tel">${duree}</p>` : ''}
        <p>Depuis le ${dateLongue(d.depart)}</p>
      </section>
      ${d.nouveauDepart ? '<div class="encart" role="status"><p class="encart__titre">Nouvelle date de départ. Le chemin parcouru avant reste dans ton historique.</p></div>' : ''}
      ${d.repartDemain ? `<div class="encart"><p class="encart__titre">Ce compteur repartira demain, le ${dateLongue(S.date === '2026-12-17' ? '2026-12-18' : S.date)}.</p><p class="aide">Les ${jours(n)} faits resteront dans ton historique.</p></div>` : ''}
      <h2 class="titre-groupe">Historique</h2>
      ${d.historique.length ? `<ul class="pile">${d.historique.map((p) => `<li class="periode"><span class="periode__dates">Du ${dateCourte(p.debut)} au ${dateLongue(p.fin)}</span><span class="periode__jours">${jours(p.jours)}</span></li>`).join('')}</ul>` : '<div class="encart"><p class="aide">Aucune période passée.</p></div>'}
      <h2 class="titre-groupe">Réglages du compteur</h2>
      ${liste([
        rangee({ titre: 'Corriger la date de départ', href: '#compteur-date', classe: 'rangee--basse' }),
        rangee({ titre: "Masquer d'Aujourd'hui", sous: 'Il continue de compter', href: '#compteur-masquer', classe: 'rangee--basse' }),
        rangee({ titre: "Définition d'abstinence", href: '#compteur-definition', classe: 'rangee--basse' }),
        rangee({ titre: 'Recommencer', href: '#compteur-recommencer', classe: 'rangee--basse' }),
        rangee({ titre: 'Retirer cette dépendance', href: '#compteur-retirer', classe: 'rangee--basse rangee--danger' }),
      ])}
    `, { onglet: 'moi' });
  }
  function rCriseReglages() {
    const ch = S.ui.choixCrise || [];
    const pret = ch.length === 3;
    return ecran(`${barre(lienRetour(S.ui.reglageRetour || '#moi'))}
      ${bandeau()}
      <div class="entete"><p class="kicker">Crise</p><h1 class="titre-q" id="q-titre">Tes trois gestes</h1>
        <p class="aide">Choisis-en trois, dans l'ordre où tu les veux. Le bouton en haut à droite les ouvre d'un geste, même téléphone verrouillé.</p>
        ${S.crise.choisies ? '' : '<p class="aide">Pour l\'instant : appeler Michel, respirer et la minuterie d\'envie.</p>'}</div>
      <div class="choix-liste" role="group" aria-labelledby="q-titre">
        ${Object.entries(ACTIONS_CRISE).map(([k, a]) => {
          const rang = ch.indexOf(k);
          const plein = pret && rang < 0;
          return `<button type="button" class="choix" data-a="crise-choix" data-k="${k}" aria-pressed="${rang >= 0}"${plein ? ' aria-disabled="true"' : ''} aria-describedby="cr-${k}"><span class="choix__ico">${a.ico}</span><span>${a.libelle}</span><span class="choix__marque" aria-hidden="true">${rang >= 0 ? rang + 1 : ''}</span><span class="sr-only" id="cr-${k}">${rang >= 0 ? `choisi en position ${rang + 1}` : ''}</span></button>`;
        }).join('')}
      </div>
      <p class="astuce" id="astuce" aria-live="polite">${pret ? '' : `Encore ${3 - ch.length} à choisir.`}</p>
      <button type="button" class="btn btn--principal" data-a="crise-enregistrer"${pret ? '' : ' aria-disabled="true"'}>Enregistrer</button>
      ${secondaires(btnTexte('Plus tard', 'crise-plus-tard'))}
      <h2 class="titre-groupe">Aussi pour les moments durs</h2>
      ${liste([
        rangee({ titre: 'Ta question de crise', sous: esc(S.crise.question), href: '#crise-question-reglage' }),
        rangee({ titre: "Ce que tu t'es écrit", sous: 'Le film joue jusqu\'au bout, tes raisons de rester abstinent', href: '#crise-ecrit-reglage' }),
        rangee({ titre: "Lignes d'aide", sous: '9-8-8, 9-1-1 et ConnexOntario', href: '#lignes-aide' }),
      ])}
    `, { onglet: 'moi' });
  }

  /* ================= Personnes et organismes ================= */
  const nbNoms = (n) => (n ? `${n}${NB}nom${n > 1 ? 's' : ''}` : "Aucun nom pour l'instant");
  const LIB_SECTION = { ressentiments: 'Ressentiment', torts: 'Tort causé', relations: 'Relation' };
  function rNoms() {
    const l = nomsDeLaListe().map((nom, i) => ({ nom, i, n: compteNom(nom), b: bilansDe(nom).length }))
      .sort((a, b) => (b.n + b.b) - (a.n + a.b) || a.i - b.i);
    const ranges = S.ranges.slice().sort((a, b) => b.date.localeCompare(a.date));
    const sous = (x) => {
      const base = x.n ? `${x.n}${NB}entrée${x.n > 1 ? 's' : ''}` : (x.b ? `Nommé dans ${x.b}${NB}bilan${x.b > 1 ? 's' : ''}` : 'Aucune entrée');
      const r = etatRep(repDe(x.nom));
      return `${base}${r ? `<span class="rangee__suite">${r}</span>` : ''}`;
    };
    return ecran(`${barre(lienRetour('#inventaire'), `${ord(4)} étape`)}
      ${bandeau()}
      <div class="entete"><p class="kicker">Inventaire</p><h1 class="titre-q">Personnes et organismes</h1><p class="aide">Chaque nom de ton inventaire et de tes bilans : une personne, un commerce, le gouvernement, un organisme. Ceux qui reviennent le plus d'abord.</p></div>
      ${l.length ? liste(l.map((x) => rangee({ titre: esc(x.nom), sous: sous(x), a: 'ouvrir-nom', data: `data-v="${esc(x.nom)}"`, classe: 'rangee--nom' })))
        : '<div class="encart"><p class="encart__titre">Les noms de ton inventaire paraîtront ici.</p></div>'}
      ${S.ui.ajoutNom
        ? `<div class="champ-bloc"><label class="champ-libelle" for="champ-nom">Nouveau nom</label>${champNom()}<p class="aide aide--petite" id="champ-nom-aide">Une personne ou un organisme. S'il est déjà dans ta liste, choisis-le.</p></div>
          <button type="button" class="btn btn--second" data-a="nom-ajouter">${I.plus}Ajouter ce nom</button><p class="astuce" id="astuce" aria-live="polite"></p>`
        : `<button type="button" class="btn btn--second" data-a="nom-ouvrir">${I.plus}Ajouter un nom</button>`}
      ${ranges.length ? `<details class="replie"><summary class="replie__tete"><span class="replie__titre">Réparations faites</span><span class="etiquette replie__nombre">${ranges.length}</span><span class="replie__fleche" aria-hidden="true">${I.bas}</span></summary>
        ${liste(ranges.map((x) => rangee({ titre: esc(x.nom), sous: `Réparation faite le ${dateCourte(x.date)}`, a: 'ouvrir-nom', data: `data-v="${esc(x.nom)}"`, classe: 'rangee--basse' })))}</details>` : ''}
    `);
  }
  function rNom() {
    const nom = S.ui.nom || 'Le contremaître Dubé';
    const rg = rangeDe(nom);
    const rep = repDe(nom);
    const entrees = SECTIONS_NOMS.flatMap((s) => S.inv[s].filter((e) => norm(e.nom) === norm(nom)).map((e) => ({ s, e })));
    const bilans = bilansDe(nom).slice().sort((a, b) => b.date.localeCompare(a.date));
    const lignes = ({ s, e }) => SECTIONS[s].cols.map((c) => {
      const x = e[Q[c].champ];
      if (estVide(x)) return '';
      return Array.isArray(x) ? `<p class="encart__ligne">${Q[c].court} : ${esc(x.map(minuscule).join(', '))}</p>` : `<p class="encart__titre">${esc(x)}</p>`;
    }).join('');
    let reparation;
    if (!rep) {
      reparation = '<div class="encart"><p class="encart__titre">Pas de réparation pour l\'instant.</p></div>';
    } else if (rep.etat === 'question') {
      reparation = `<div class="encart"><p class="encart__titre">Réparation à préparer</p><p class="aide">Avant le plan, une question, pour cette personne ou pour d'autres.</p><button type="button" class="btn btn--principal" data-a="nom-nuisance">Est-ce que ça pourrait nuire ?</button></div>`;
    } else if (rep.etat === 'attente') {
      reparation = `<div class="encart encart--alerte" role="note"><p class="encart__titre">Cette réparation attend ton échange avec ${S.parrain.prenom}.</p><p class="aide">Le plan s'ouvrira quand vous en aurez parlé.</p>
        <div class="duo"><button type="button" class="btn btn--corail" data-a="appeler-parrain">${I.tel}L'appeler</button><button type="button" class="btn btn--clair" data-a="nom-echange-fait">C'est fait</button></div></div>`;
    } else if (rep.etat === 'prete') {
      reparation = `<div class="encart"><p class="encart__titre">Réparation prête</p><p class="aide">Ton plan est prêt. Quand elle est faite, note-la ici.</p><button type="button" class="btn btn--principal" data-a="nom-faite">${I.check}Réparation faite</button></div>`;
    } else {
      reparation = `<div class="encart"><p class="encart__titre">Réparation faite le ${dateLongue(rep.date)}.</p>${rg
        ? '<p class="aide">Ce nom est rangé avec les réparations faites. Il revient dans la liste si une entrée ou un bilan le cite de nouveau.</p>'
        : '<button type="button" class="btn btn--second" data-a="nom-ranger">Ranger avec les réparations faites</button>'}</div>`;
    }
    return ecran(`${barre(lienRetour('#noms'), `${ord(4)} étape`)}
      ${bandeau()}
      <div class="entete"><p class="kicker">${rg ? 'Réparations faites' : 'Personnes et organismes'}</p><h1 class="titre-q nom-titre">${esc(nom)}</h1></div>
      <h2 class="titre-groupe">Dans ton inventaire</h2>
      ${entrees.length ? `<ul class="pile">${entrees.map((x) => `<li class="encart encart--element"><p class="carte__kicker">${LIB_SECTION[x.s]}</p>${lignes(x) || '<p class="encart__ligne">Rien dans ses colonnes pour l\'instant.</p>'}</li>`).join('')}</ul>`
        : '<div class="encart"><p class="aide">Aucune entrée pour l\'instant.</p></div>'}
      <button type="button" class="btn btn--texte btn--centre" data-a="nom-ecrire">${I.plume}Écrire à son sujet</button>
      <h2 class="titre-groupe">Dans tes bilans</h2>
      ${bilans.length ? `<ul class="pile">${bilans.map((b) => `<li class="periode"><span class="periode__dates">Bilan éclair</span><span class="periode__jours">${dateLongue(b.date)}</span></li>`).join('')}</ul>`
        : '<div class="encart"><p class="aide">Aucun bilan ne l\'a nommé.</p></div>'}
      <h2 class="titre-groupe">Sa réparation</h2>
      ${reparation}
    `);
  }
  function rReparationFaite() {
    const F = S.ui.faite || (S.ui.faite = { nom: S.ui.nom || 'Le contremaître Dubé', etape: 'date' });
    const tete = barre(lienRetour('#nom'), 'Réparation');
    if (F.etape === 'ranger') {
      return ecran(`${tete}<section class="question">
        ${bandeau()}
        <p class="kicker">${esc(F.nom)}</p>
        <h1 class="titre-q">Ranger « ${esc(F.nom)} » avec les réparations faites ?</h1>
        <p class="aide">Ses entrées restent dans ton inventaire.</p>
        <button type="button" class="btn btn--principal" data-a="faite-ranger">Ranger</button>
        <button type="button" class="btn btn--second" data-a="faite-garder">Le garder dans la liste</button>
      </section>`);
    }
    return ecran(`${tete}<section class="question">
      <p class="kicker">${esc(F.nom)}</p>
      <h1 class="titre-q">C'est fait</h1>
      <div class="champ-bloc"><label class="champ-libelle" for="faite-date">La date</label><input class="champ" id="faite-date" type="date" value="${S.date}" max="${S.date}"></div>
      <div class="champ-bloc"><label class="champ-libelle" for="faite-recit">Comment ça s'est passé ? Facultatif</label><textarea class="champ" id="faite-recit" rows="3"></textarea></div>
      <button type="button" class="btn btn--principal" data-a="faite-enregistrer">Enregistrer</button>
      ${secondaires(btnTexte('Plus tard', 'go', 'data-to="#nom"'))}
    </section>`);
  }

  /* ================= À propos ================= */
  const AUTEUR = [
    "Je ne mets pas mon nom ici : ce qui compte, ce sont les étapes, pas la personne qui a écrit l'application.",
    "Je suis développeur. J'ai vécu ce que les Douze Étapes peuvent changer dans une vie. Passionné de technologie jusque dans l'organisation de mes journées, j'ai voulu un outil simple pour vivre mes étapes au quotidien et les pratiquer plus assidûment.",
    `L'essentiel est gratuit, sans publicité, et <span class="capitales">le restera</span>. Ce n'était pas mon idée au départ, mais j'ai décidé de me respecter, de respecter mon temps et mon travail, en offrant la formule Confort, qui m'aide à payer ce que l'application coûte et le temps que j'y passe. Personne n'en a besoin pour avancer. Le compte est offert : j'en paie les frais, et le jour où je ne pourrai plus, je chercherai un financement, par des dons dans la mesure du possible, en espérant que ce jour soit encore loin. <span class="capitales">Ancréa restera utilisable gratuitement dans tous les cas.</span>`,
  ];
  function rAPropos() {
    const nEst = [
      [I.personne, "Elle ne remplace ni les réunions, ni le parrain ou la marraine, ni un professionnel de la santé."],
      [I.casque, "En danger, appelle la ligne d'aide ou le 9-1-1."],
      [I.globe, "Elle n'est affiliée ni aux fraternités ni à AAWS."],
    ];
    return ecran(`${barre(lienRetour('#moi'))}
      <div class="entete"><h1 class="titre-q">À propos</h1></div>
      <article class="carte carte--auteur" aria-labelledby="auteur-titre">${ARCHE()}
        <h2 class="carte__kicker" id="auteur-titre">Qui a fait Ancréa, et pourquoi</h2>
        ${AUTEUR.map((t) => `<p class="texte-lu">${t}</p>`).join('')}
        ${ecouter()}
      </article>
      <h2 class="titre-groupe">Ce que l'application n'est pas</h2>
      <ul class="points points--encart">${nEst.map(([ico, t]) => `<li class="point"><span class="point__ico">${ico}</span><span>${t}</span></li>`).join('')}</ul>
      ${liste([rangee({ titre: 'Licences', sous: 'Les bibliothèques et les musiques', href: '#licences', classe: 'rangee--basse' })])}
    `, { onglet: 'moi' });
  }

  /* ================= Compte, sauvegarde et restauration ================= */
  const heureMaintenant = () => ({ matin: `7${NB}h${NB}11`, journee: `13${NB}h${NB}06` }[S.moment] || `20${NB}h${NB}41`);
  const compteExemple = (etat = null) => ({ adresse: ADRESSE, derniere: etat === 'attente' ? `hier, 21${NB}h${NB}15` : `aujourd'hui, 14${NB}h${NB}02`, etat });
  const lien = () => S.ui.lien || (S.ui.lien = { but: 'ouvrir', adresse: ADRESSE, expire: false });
  const sortieLien = () => (lien().but === 'restaurer' ? '#sauvegarde' : '#moi');
  const champAdresse = (valeurDefaut, decrit) => `<input class="champ" id="champ-adresse" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" value="${esc(valeurDefaut)}" aria-describedby="${decrit}">`;

  function rCompte() {
    const c = S.compte;
    const tete = `${barre(lienRetour('#moi'))}${bandeau()}`;
    if (!c) {
      const points = [
        [I.check, 'Gratuit et facultatif : sans compte, tout marche pareil.'],
        [I.cadenas, 'Une copie de tes données sur notre serveur, chiffrée sur ton téléphone par ta phrase secrète.'],
        [I.check, "Personne d'autre ne peut la lire, pas même nous."],
        [I.tel, 'Si tu changes de téléphone, tu la retrouves.'],
      ];
      return ecran(`${tete}
        <div class="entete"><p class="kicker">Compte</p><h1 class="titre-q">Garder une copie de ton travail</h1></div>
        <ul class="points">${points.map(([ico, t]) => `<li class="point"><span class="point__ico">${ico}</span><span>${t}</span></li>`).join('')}</ul>
        <div class="champ-bloc"><label class="champ-libelle" for="champ-adresse">Ton adresse courriel</label>${champAdresse((S.ui.lien && S.ui.lien.adresse) || '', 'adresse-aide')}<p class="aide aide--petite" id="adresse-aide">Elle sert seulement à t'envoyer un lien de connexion. Aucun mot de passe.</p></div>
        <button type="button" class="btn btn--principal" data-a="compte-envoyer" data-b="ouvrir">${I.envoyer}Envoyer le lien</button>
        <p class="astuce" id="astuce" aria-live="polite"></p>
        ${secondaires(btnTexte('Plus tard', 'go', 'data-to="#moi"'))}
      `, { onglet: 'moi' });
    }
    const alerte = { reseau: 'Pas de réseau : ta copie partira plus tard.', attente: 'Ta copie est en attente. Elle partira dès que le serveur répondra, sans rien bloquer.' }[c.etat];
    return ecran(`${tete}
      <div class="entete"><p class="kicker">Compte</p><h1 class="titre-q">Ton compte</h1></div>
      ${alerte ? `<div class="encart encart--alerte" role="status"><p class="encart__titre">${alerte}</p></div>` : ''}
      <div class="encart">
        <p class="encart__titre adresse">${esc(c.adresse)}</p>
        <p class="aide">Dernière copie : ${c.derniere}</p>
        <p class="ligne-ico"><span class="point__ico">${I.cadenas}</span><span>Ta copie est chiffrée : le serveur ne peut pas la lire.</span></p>
      </div>
      <div class="champ-bloc"><button type="button" class="btn btn--second" data-a="compte-deconnecter" aria-describedby="deco-aide">Se déconnecter</button>
        <p class="aide aide--petite aide--centre" id="deco-aide">Tes données restent sur ce téléphone, ta copie sur le serveur.</p></div>
      ${liste([rangee({ titre: 'Supprimer mon compte', sous: 'Ton adresse et tes copies sur le serveur, après deux confirmations', href: '#compte-supprimer', classe: 'rangee--danger' })])}
    `, { onglet: 'moi' });
  }
  const notificationCourriel = () => `<button type="button" class="notif" data-a="go" data-to="#courriel"><span class="notif__ico">${I.courriel}</span><span class="notif__corps"><span class="notif__app">Courriel · maintenant</span><span class="notif__titre">Ancréa</span><span class="notif__texte">Ton lien de connexion</span></span></button>`;
  function rCompteLien() {
    const L = lien();
    const tete = barre(lienRetour(L.but === 'restaurer' ? '#restauration-compte' : '#compte'), L.but === 'restaurer' ? 'Restauration' : 'Compte');
    const plusTard = secondaires(...(L.expire ? [] : [btnTexte('Renvoyer le courriel', 'lien-renvoyer')]), btnTexte('Plus tard', 'go', `data-to="${sortieLien()}"`));
    if (L.expire) {
      return ecran(`${tete}<section class="question">
        <p class="kicker">Lien de connexion</p>
        <h1 class="titre-q">Ce lien n'est plus valable</h1>
        <p class="aide">Un lien sert une seule fois, pendant 15${NB}minutes. Demande-en un nouveau : il partira à <strong class="adresse">${esc(L.adresse)}</strong>.</p>
        <button type="button" class="btn btn--principal" data-a="lien-renvoyer">${I.envoyer}Renvoyer un lien</button>
        ${plusTard}
      </section>`);
    }
    return ecran(`${tete}<section class="question">
        ${bandeau()}
        <p class="kicker">Lien de connexion</p>
        <h1 class="titre-q">Regarde tes courriels</h1>
        <p class="aide">Un lien est parti à <strong class="adresse">${esc(L.adresse)}</strong>. Touche-le sur ce téléphone, ou saisis le code du courriel.</p>
        <div class="champ-bloc"><label class="champ-libelle" for="champ-code">Code de six chiffres</label><input class="champ champ--code" id="champ-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="7" spellcheck="false"></div>
        <button type="button" class="btn btn--principal" data-a="lien-code">Continuer</button>
        <p class="astuce" id="astuce" aria-live="polite"></p>
        ${plusTard}
      </section>
      ${notificationCourriel()}`);
  }
  function rCourriel() {
    const L = lien();
    return `<div class="systeme">${teteSys('Courriel')}
      <article class="courriel">
        <h1 class="courriel__objet">Ton lien de connexion</h1>
        <div class="courriel__de"><span class="courriel__avatar" aria-hidden="true">${ICONE}</span><span class="courriel__qui"><span class="courriel__nom">Ancréa</span><span class="courriel__meta">À ${esc(L.adresse)} · maintenant</span></span></div>
        <div class="courriel__corps">
          <p>Bonjour,</p>
          <p>Touche ce bouton pour te connecter à Ancréa, sur ton téléphone.</p>
          <button type="button" class="courriel__btn" data-a="lien-connecter">Me connecter</button>
          <p>Ou saisis ce code dans l'application :</p>
          <p class="courriel__code">${CODE}</p>
          <p>Le lien et le code servent une seule fois, pendant 15${NB}minutes.</p>
          <p class="courriel__note">Si tu n'as rien demandé, ignore ce courriel.</p>
        </div>
      </article></div>`;
  }
  function rComptePhrase() {
    const aide = "Elle chiffre ta copie sur ce téléphone, avant qu'elle parte. Nous ne la recevons jamais : si tu l'oublies, personne ne peut la retrouver, pas même nous.";
    if (S.ui.phraseMode === 'ecrite') {
      return ecran(`${barre(btnRetour('phrase-mots', 'Revenir aux cinq mots'), 'Compte')}
        <section class="question">
          <p class="kicker">Ta phrase secrète</p>
          <h1 class="titre-q" id="q-titre">Écris ta phrase</h1>
          <p class="aide">Douze caractères au moins. ${aide}</p>
          <div class="champs" role="group" aria-labelledby="q-titre">
            <div class="champ-bloc"><label class="champ-libelle" for="phrase-1">Ta phrase secrète</label><input class="champ" id="phrase-1" type="password" autocomplete="new-password"></div>
            <div class="champ-bloc"><label class="champ-libelle" for="phrase-2">Écris-la une deuxième fois</label><input class="champ" id="phrase-2" type="password" autocomplete="new-password"></div>
          </div>
          <button type="button" class="btn btn--principal" data-a="phrase-creer">Créer ma phrase</button>
          <p class="astuce" id="astuce" aria-live="polite"></p>
          ${secondaires(btnTexte('Plus tard', 'go', 'data-to="#moi"'))}
        </section>`);
    }
    const mots = MOTS[(S.ui.motsIndex || 0) % MOTS.length];
    return ecran(`${barre(lienRetour('#compte'), 'Compte')}
      <section class="question">
        <p class="kicker">Ta phrase secrète</p>
        <h1 class="titre-q">Cinq mots, tirés au hasard</h1>
        <p class="aide">${aide}</p>
        <div class="encart"><ol class="mots" aria-label="Tes cinq mots">${mots.map((m) => `<li class="mot">${m}</li>`).join('')}</ol><p class="aide aide--petite">Note-les dans l'ordre, à un endroit sûr, hors de ce téléphone.</p></div>
        <button type="button" class="btn btn--principal" data-a="phrase-garder">Garder ces mots</button>
        ${secondaires(btnTexte('Autres mots', 'phrase-autres'), btnTexte("J'écris la mienne", 'phrase-ecrire'), btnTexte('Plus tard', 'go', 'data-to="#moi"'))}
      </section>`);
  }
  function rCompteSupprimer() {
    const deux = S.ui.supprEtape === 2;
    return ecran(`${barre(lienRetour('#compte'), 'Compte')}
      <section class="question">
        <p class="kicker">Supprimer mon compte · ${deux ? 2 : 1} sur 2</p>
        <h1 class="titre-q">${deux ? "C'est définitif." : 'Supprimer ton compte ?'}</h1>
        ${deux ? '<p class="aide">Les copies effacées ne se retrouvent pas, même avec ta phrase secrète. Tes données restent sur ce téléphone.</p>'
          : '<div class="encart"><div><p class="encart__titre">Ce qui s\'efface, sur le serveur</p><p class="aide">Ton adresse courriel et tes copies.</p></div><div><p class="encart__titre">Ce qui reste</p><p class="aide">Toutes tes données, sur ce téléphone.</p></div></div>'}
        <button type="button" class="btn btn--danger" data-a="${deux ? 'compte-supprimer-ok' : 'compte-supprimer-1'}">${deux ? 'Supprimer définitivement' : 'Supprimer mon compte'}</button>
        <button type="button" class="btn btn--second" data-a="go" data-to="#compte">Annuler</button>
      </section>`);
  }
  function rSauvegarde() {
    return ecran(`${barre(lienRetour('#moi'))}
      ${bandeau()}
      <div class="entete"><h1 class="titre-q">Sauvegarde et restauration</h1></div>
      <div class="encart"><p class="encart__titre">La sauvegarde dans un fichier</p><p class="aide">Un fichier chiffré par ta phrase secrète, que tu gardes où tu veux, pour tout retrouver sur un autre téléphone. Elle vient avec Confort.</p><a class="lien-fort" href="#confort">Voir Confort</a></div>
      <div class="champ-bloc"><p class="ligne-ico"><span class="point__ico">${I.cadenas}</span><span>${S.compte ? 'Ton compte garde déjà une copie de tes données, gratuitement.' : 'Le compte, gratuit, garde aussi une copie de tes données.'}</span></p>
        <a class="lien-fort" href="#compte">${S.compte ? 'Voir ton compte' : 'Ouvrir un compte'}</a></div>
      ${liste([rangee({ titre: 'Restaurer', sous: 'Depuis ton compte ou un fichier', href: '#restauration' })])}
    `, { onglet: 'moi' });
  }
  function rRestauration() {
    return ecran(`${barre(lienRetour('#sauvegarde'))}
      ${bandeau()}
      <div class="entete"><p class="kicker">Restauration</p><h1 class="titre-q">Retrouver tes données</h1><p class="aide">Elles remplaceront tout ce qui est sur ce téléphone.</p></div>
      ${liste([
        rangee({ titre: 'Depuis mon compte', sous: 'Gratuit : ta dernière copie, avec ta phrase secrète', href: '#restauration-compte', ico: I.cadenas }),
        rangee({ titre: 'Depuis un fichier', sous: 'Avec Confort : un fichier de sauvegarde', href: '#restauration-fichier', ico: I.dossier }),
      ])}
      ${secondaires(btnTexte('Plus tard', 'go', 'data-to="#sauvegarde"'))}
    `, { onglet: 'moi' });
  }
  function rRestaurationCompte() {
    const L = S.ui.lien && S.ui.lien.but === 'restaurer' ? S.ui.lien : null;
    return ecran(`${barre(lienRetour('#restauration'), 'Restauration')}
      <section class="question">
        <p class="kicker">Depuis ton compte</p>
        <h1 class="titre-q"><label for="champ-adresse">Ton adresse courriel</label></h1>
        <p class="aide" id="adresse-aide">Celle de ton compte. Un lien de connexion y part, sans mot de passe.</p>
        ${champAdresse((L && L.adresse) || (S.compte && S.compte.adresse) || '', 'adresse-aide')}
        <button type="button" class="btn btn--principal" data-a="compte-envoyer" data-b="restaurer">${I.envoyer}Envoyer le lien</button>
        <p class="astuce" id="astuce" aria-live="polite"></p>
        ${secondaires(btnTexte('Plus tard', 'go', 'data-to="#sauvegarde"'))}
      </section>`);
  }
  function rRestaurationPhrase() {
    return ecran(`${barre(lienRetour('#restauration'), 'Restauration')}
      <section class="question">
        <p class="kicker">Depuis ton compte</p>
        <h1 class="titre-q"><label for="champ-phrase">Ta phrase secrète</label></h1>
        ${S.ui.phraseFausse ? '<div class="encart encart--alerte" role="alert"><p class="encart__titre">Cette phrase ne correspond pas.</p><p class="aide">Rien n\'a changé sur ce téléphone. Essaie de nouveau.</p></div>' : ''}
        <p class="aide" id="phrase-aide">Celle qui chiffre ta copie. Sans elle, personne ne peut l'ouvrir, pas même nous.</p>
        <input class="champ" id="champ-phrase" type="password" autocomplete="current-password" aria-describedby="phrase-aide">
        <button type="button" class="btn btn--principal" data-a="restauration-phrase">Continuer</button>
        <p class="astuce" id="astuce" aria-live="polite"></p>
        ${secondaires(btnTexte('Plus tard', 'go', 'data-to="#sauvegarde"'))}
      </section>`);
  }
  function rRestaurationConfirmer() {
    return ecran(`${barre(lienRetour('#restauration-phrase'), 'Restauration')}
      <section class="question">
        <p class="kicker">Depuis ton compte</p>
        <h1 class="titre-q">Remplacer les données de ce téléphone ?</h1>
        <div class="encart"><p class="encart__titre">Ta copie d'aujourd'hui, 14${NB}h${NB}02, remplacera toutes les données de ce téléphone.</p><p class="aide">Ce qui s'y trouve maintenant sera effacé.</p></div>
        <button type="button" class="btn btn--principal" data-a="restauration-remplacer">Remplacer mes données</button>
        <button type="button" class="btn btn--second" data-a="go" data-to="#restauration">Annuler</button>
      </section>`);
  }
  function rRestaurationFaite() {
    return ecran(`${barre('', 'Restauration')}
      <section class="question">
        <div class="carte carte--resultat" role="status">${ARCHE()}<span class="carte__coche" aria-hidden="true">${I.check}</span><p class="carte__kicker">Depuis ton compte</p><h1 class="carte__titre">Tes données sont de retour.</h1></div>
        <p class="aide">Ta copie d'aujourd'hui, 14${NB}h${NB}02, est sur ce téléphone. Ton compte reste connecté et gardera la suite.</p>
        <button type="button" class="btn btn--principal" data-a="go" data-to="#aujourdhui">Continuer</button>
      </section>`);
  }
  function rRestaurationFichier() {
    return ecran(`${barre(lienRetour('#restauration'), 'Restauration')}
      <section class="question">
        <p class="kicker">Depuis un fichier</p>
        <h1 class="titre-q">Un fichier de sauvegarde</h1>
        <p class="aide">Tu choisis ton fichier, tu écris ta phrase secrète, et tes données reviennent sur ce téléphone.</p>
        <div class="encart"><p class="encart__titre">La restauration d'un fichier vient avec Confort.</p><p class="aide">Sur un nouveau téléphone, restaure d'abord tes achats, depuis l'écran Confort.</p></div>
        <a class="btn btn--principal" href="#confort">Voir Confort</a>
        <div class="champ-bloc"><p class="aide">Ton compte, gratuit, garde aussi une copie.</p><a class="lien-fort" href="#restauration-compte">Restaurer depuis mon compte</a></div>
      </section>`);
  }

  /* ================= Signalement ================= */
  const signalNeuf = (depuis, titre, html) => ({ depuis, titre, html, type: null, texte: '', capture: false, etat: null, fige: false });
  const capturer = () => app.innerHTML.replace(/\s(?:id|for|href|tabindex|role|data-[\w-]+|aria-[\w-]+)="[^"]*"/g, '');
  const TYPES_SIGNAL = { probleme: 'Un problème', idee: 'Une idée' };
  const texteSignal = (G) => `${TYPES_SIGNAL[G.type] || 'Un message'} sur Ancréa (essai)\nÉcran${NB}: ${G.titre}\n\n${G.texte}`;
  function rSignalement() {
    const G = S.ui.signal || (S.ui.signal = signalNeuf('#moi', 'Moi', ''));
    const tete = barre(btnFermer('signal-fermer'), 'Signalement');
    const fin = {
      envoye: ["Merci, c'est envoyé.", `Tu reviens à l'écran «${NB}${esc(G.titre)}${NB}».`],
      copie: ['Ton message est copié.', "Colle-le dans un message à la personne qui t'a envoyé ce lien."],
      'copie-echec': ["Ton message n'a pas pu être copié.", "Recopie-le dans un message à la personne qui t'a envoyé ce lien."],
    }[G.etat];
    if (fin) {
      return ecran(`${tete}
        <section class="question">
          <div class="carte carte--resultat" role="status">${ARCHE()}<span class="carte__coche" aria-hidden="true">${I.check}</span><h1 class="carte__titre">${fin[0]}</h1></div>
          <p class="aide">${fin[1]}</p>
          ${G.etat === 'copie-echec' ? `<div class="encart"><p class="texte-copie">${esc(texteSignal(G))}</p></div>` : ''}
          <button type="button" class="btn btn--second" data-a="signal-revenir">Revenir</button>
        </section>`);
    }
    const echec = G.etat === 'echec';
    return ecran(`${tete}
      <section class="question">
        ${echec ? '<div class="encart encart--alerte" role="alert"><p class="encart__titre">Pas de réseau : ton message attend.</p><p class="aide">Il reste gardé sur ce téléphone. Tu peux le renvoyer d\'ici, ou plus tard depuis Moi.</p></div>' : ''}
        <h1 class="titre-q" id="sig-titre">Un problème, une idée ?</h1>
        <div class="choix-liste" role="radiogroup" aria-labelledby="sig-titre">${Object.entries(TYPES_SIGNAL).map(([k, l]) => `<button type="button" class="choix" role="radio" aria-checked="${G.type === k}" data-a="signal-type" data-k="${k}"><span>${l}</span><span class="choix__marque" aria-hidden="true">${I.check}</span></button>`).join('')}</div>
        <div class="champ-bloc"><label class="champ-libelle" for="signal-texte">Ton message</label><textarea class="champ" id="signal-texte" rows="3" aria-describedby="signal-aide">${esc(G.texte)}</textarea><p class="aide aide--petite" id="signal-aide">Quelques mots suffisent. Évite d'y écrire des noms.</p></div>
        <div class="groupe-tete"><h2 class="titre-groupe">Ce qui part avec</h2><p class="groupe-tete__aide">Rien d'autre : ni compte, ni adresse.</p></div>
        <div class="encart encart--infos"><dl class="infos">
          <div class="infos__ligne"><dt>Écran</dt><dd>${esc(G.titre)}</dd></div>
          <div class="infos__ligne"><dt>Version</dt><dd>${VERSION}</dd></div>
          <div class="infos__ligne"><dt>Téléphone</dt><dd>${APPAREIL}</dd></div>
        </dl></div>
        ${G.html ? `<div class="capture">
          <div class="vignette" aria-hidden="true"><div class="vignette__ecran" inert>${G.html}</div></div>
          <div class="capture__corps">
            <button type="button" class="choix" role="checkbox" aria-checked="${G.capture}" data-a="signal-capture" aria-describedby="capture-aide"><span>Joindre cette capture</span><span class="choix__marque" aria-hidden="true">${I.check}</span></button>
            <p class="aide aide--petite" id="capture-aide">Elle montre l'écran tel que tu le voyais, tes mots compris. Elle part seulement si tu la coches.</p>
          </div>
        </div>` : ''}
        <button type="button" class="btn btn--principal" data-a="signal-envoyer">${I.envoyer}${echec ? 'Renvoyer' : 'Envoyer'}</button>
        <p class="astuce" id="astuce" aria-live="polite"></p>
        ${secondaires(echec ? btnTexte('Plus tard', 'signal-plus-tard') : btnTexte('Annuler', 'signal-annuler'))}
        <p class="aide aide--petite aide--centre">${S.secousse ? 'Secouer ton téléphone ouvre aussi cet écran. Tu peux couper la secousse dans Moi.' : "La secousse est coupée : cet écran s'ouvre depuis Moi."}</p>
      </section>`);
  }
  function revenirDuSignal() { aller((S.ui.signal && S.ui.signal.depuis) || '#moi'); }
  function finSignal(etat, fige) {
    const G = S.ui.signal;
    G.etat = etat;
    G.fige = fige;
    S.signalAttente = null;
    if (courant.nom === 'signalement') rendre(true);
  }
  function partagerSignal(G) {
    const texte = texteSignal(G);
    const copier = () => {
      const secours = () => {
        const zone = document.createElement('textarea');
        zone.value = texte;
        zone.setAttribute('readonly', '');
        zone.style.position = 'fixed';
        zone.style.opacity = '0';
        document.body.appendChild(zone);
        zone.select();
        let reussi = false;
        try { reussi = document.execCommand('copy'); } catch (err) { reussi = false; }
        zone.remove();
        finSignal(reussi ? 'copie' : 'copie-echec', true);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texte).then(() => finSignal('copie', true), secours);
      else secours();
    };
    if (navigator.share) {
      navigator.share({ title: 'Un problème, une idée ? Ancréa', text: texte })
        .then(() => finSignal('envoye', false))
        .catch((err) => { if (!err || err.name !== 'AbortError') copier(); });
    } else copier();
  }
  function secouer() {
    if (!S.secousse || !courant || S.verrou) return;
    if (['crise', 'verrou'].includes(courant.type) || courant.nom === 'signalement') return;
    if (panneau.innerHTML) fermerEtats();
    aller('#signalement');
  }

  /* ================= Crise ================= */
  function rCrise() {
    const ks = S.crise.choisies || CRISE_DEFAUT;
    return ecran(`<header class="barre">${btnFermer('fermer-crise')}<div class="pousse"></div>${btnCrise()}</header>
      <h1 class="sr-only">Aide maintenant</h1>
      <div class="tuiles">${ks.map((k, i) => `<button type="button" class="tuile tuile--${i + 1}" data-a="crise-action" data-k="${k}"><span class="tuile__ico">${ACTIONS_CRISE[k].ico}</span><span class="tuile__mot">${ACTIONS_CRISE[k].mot()}</span></button>`).join('')}</div>
    `, { nuit: true });
  }
  const teteCrise = () => `<header class="barre">${lienRetour('#crise')}<div class="pousse"></div>${btnCrise()}</header>`;
  function rRespirer() {
    const fini = !!S.ui.respirerFini;
    return ecran(`<header class="barre"><div class="pousse"></div>${btnCrise()}</header>
      <h1 class="sr-only">Respirer</h1>
      <div class="souffle-zone"><div class="souffle${fini ? ' souffle--fini' : ''}" aria-hidden="true"></div></div>
      <div class="pile">
        ${fini ? '<button type="button" class="btn btn--corail" data-a="respirer-recommencer">Recommencer</button>' : ''}
        <button type="button" class="btn btn--clair" data-a="go" data-to="#crise">Fermer</button>
      </div>
    `, { nuit: true });
  }
  function rContacts() {
    const p = S.parrain;
    const tous = [{ nom: p.nom, tel: p.tel, role: `Ton ${p.forme}`, parrain: true }, ...S.membres.map((m) => ({ ...m, role: 'Membre' }))];
    return ecran(`${teteCrise()}
      <h1 class="titre-q">Appeler ou écrire</h1>
      <ul class="contacts">${tous.map((c, i) => `<li class="contact${c.parrain ? ' contact--parrain' : ''}"><div><p class="contact__nom" id="ct-${i}">${esc(c.nom)}</p><p class="contact__role">${c.role}</p></div>
        <div class="duo"><button type="button" class="btn ${c.parrain ? 'btn--principal' : 'btn--corail'}" data-a="contact" data-i="${i}" data-v="appeler" aria-describedby="ct-${i}">${I.tel}Appeler</button><button type="button" class="btn ${c.parrain ? 'btn--sur-corail' : 'btn--second'}" data-a="contact" data-i="${i}" data-v="ecrire" aria-describedby="ct-${i}">${I.bulle}Écrire</button></div></li>`).join('')}</ul>
    `, { nuit: true });
  }
  function rCriseTexte(titre, blocs) {
    return ecran(`${teteCrise()}
      <h1 class="sr-only">${titre}</h1>
      ${blocs.map(([k, t]) => `<section class="pile">${k ? `<p class="kicker" style="color:var(--corail)">${k}</p>` : ''}<p class="grand-texte">${esc(t)}</p></section>`).join('')}
      ${ecouter()}
    `, { nuit: true });
  }
  const rCriseEcrit = () => rCriseTexte('Ce que je me suis écrit', [["Le film joue jusqu'au bout", S.crise.film], ['Mes raisons de rester abstinent', S.crise.raisons]]);
  const rCriseQuestion = () => rCriseTexte('Ma question de crise', [['', S.crise.question]]);
  const rCrisePriere = () => rCriseTexte('Prière de la sérénité', [['', `${S.pn}, accorde-moi la sérénité d'accepter ce que je ne peux pas changer, le courage de changer ce que je peux, et la sagesse d'en voir la différence.`]]);
  function rMinuterie() {
    const m = S.ui.min || {};
    if (m.fini) {
      return ecran(`${teteCrise()}<div class="souffle-zone"><p class="grand-texte" style="text-align:center">Le temps est écoulé.</p></div>
        <h1 class="sr-only">Minuterie d'envie</h1>
        <div class="pile"><button type="button" class="btn btn--corail" data-a="minuterie" data-v="${m.duree || 10}">Recommencer</button><button type="button" class="btn btn--clair" data-a="go" data-to="#crise">Fermer</button></div>`, { nuit: true });
    }
    if (m.fin) {
      return ecran(`${teteCrise()}<h1 class="sr-only">Minuterie d'envie</h1>
        <div class="souffle-zone"><p class="temps" id="temps" role="timer">${formatTemps(m.fin - Date.now())}</p></div>
        <div class="pile"><button type="button" class="btn btn--clair" data-a="go" data-to="#crise">Arrêter</button></div>`, { nuit: true });
    }
    return ecran(`${teteCrise()}
      <h1 class="titre-q">Combien de temps ?</h1>
      <div class="pile">${[5, 10, 20].map((v) => `<button type="button" class="btn btn--corail choix-gros" data-a="minuterie" data-v="${v}">${v}${NB}min</button>`).join('')}</div>
    `, { nuit: true });
  }
  const formatTemps = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  /* ================= Verrou ================= */
  function rVerrou() {
    return `<main class="ecran"><header class="barre"><div class="pousse"></div>${btnCrise()}</header>
      <section class="verrou">${LOGO}<h1 class="aide">Déverrouille pour continuer.</h1>
        <button type="button" class="btn btn--principal" style="max-width:320px" data-a="deverrouiller">${I.cadenas}Déverrouiller</button>
        <button type="button" class="btn btn--texte" data-a="go" data-to="#code-oublie">Code oublié ?</button>
      </section>
      ${S.ui.bio ? `<div class="bio"><div class="feuille" role="dialog" aria-labelledby="bio-titre"><div class="feuille__poignee"></div><p class="feuille__nom" id="bio-titre" style="text-align:center">Ancréa</p><p class="feuille__meta" style="text-align:center">Touche le capteur d'empreinte</p>
        <button type="button" class="cible" style="align-self:center" data-a="bio-ok" aria-label="Capteur d'empreinte"><span class="cible__ico" style="width:72px;height:72px;border-radius:50%">${I.empreinte}</span></button>
        <button type="button" class="systeme__btn" data-a="bio-annuler">Annuler</button></div></div>` : ''}
    </main>`;
  }

  /* ================= Écrans du système (simulés) ================= */
  const teteSys = (titre = '') => `<div class="systeme__barre" style="padding-top:26px"><button type="button" class="systeme__retour" data-a="retour-sys">${I.retour}Revenir à Ancréa</button><span class="systeme__titre">${titre}</span></div>`;
  function rComposeur() {
    const c = S.ui.appel || { nom: S.parrain.nom, tel: S.parrain.tel, initiales: S.parrain.initiales };
    const initiales = c.initiales || c.nom.split(/\s+/).map((x) => x[0]).slice(0, 2).join('');
    return `<div class="systeme">${teteSys('Téléphone')}
      <div class="composeur"><div class="composeur__avatar" aria-hidden="true">${esc(initiales)}</div><h1 class="composeur__nom">${esc(c.nom)}</h1><p class="composeur__num">${c.tel}</p>
        <p class="composeur__etat" aria-live="polite">${S.ui.enAppel ? 'Appel en cours…' : ''}</p>
        ${S.ui.enAppel ? `<button type="button" class="composeur__appel composeur__appel--fin" data-a="sys-raccrocher" aria-label="Raccrocher">${I.tel}</button>` : `<button type="button" class="composeur__appel" data-a="sys-appel" aria-label="Lancer l'appel">${I.tel}</button>`}
      </div></div>`;
  }
  function rMessage() {
    const c = S.ui.message || { nom: S.parrain.nom, tel: S.parrain.tel };
    return `<div class="systeme">${teteSys('Messages')}
      <div style="background:#fff;padding:4px 20px 14px"><h1 style="font-size:20px;font-weight:600">${esc(c.nom)}</h1><p style="color:#44474F;font-size:14px">${c.tel}</p></div>
      <div class="messages">${S.ui.envoye ? `<p class="bulle">${esc(S.ui.envoye)}</p><p class="bulle__etat">Envoyé</p>` : ''}</div>
      ${S.ui.envoye ? '' : `<div class="saisie-msg"><label class="sr-only" for="msg">Message</label><textarea id="msg" rows="1">${esc(S.message)}</textarea><button type="button" data-a="sys-envoyer" aria-label="Envoyer">${I.envoyer}</button></div>`}
    </div>`;
  }
  function documentPdf() {
    const v = (x) => (x && (!Array.isArray(x) || x.length) ? esc(Array.isArray(x) ? x.map(minuscule).join(', ') : x) : 'sans réponse');
    const ligne = (k, x) => `<dt>${k} : </dt><dd>${v(x)}</dd>`;
    const bloc = (titre, l, f) => `<h2>${titre}</h2>${l.length ? `<ol>${l.map(f).join('')}</ol>` : '<p>Aucune entrée.</p>'}`;
    return `<article class="doc" aria-label="Aperçu du document">
      <h1>Inventaire</h1><p>${dateLongue(S.date)}</p>
      ${Object.keys(SECTIONS).map((k) => bloc(SECTIONS[k].titre, S.inv[k], (e) => `<li><h3>${v(teteDe(k, e))}</h3><dl>${SECTIONS[k].cols.map((c) => ligne(Q[c].court, e[Q[c].champ])).join('')}</dl></li>`)).join('')}
      ${S.aRanger.length ? `<h2>Pas encore rangé</h2><ol>${S.aRanger.map((x) => `<li><h3>${esc(x.texte)}</h3></li>`).join('')}</ol>` : ''}
      <h2>Ce que je veux pour mes relations</h2><p>${S.souhaitsRelations ? esc(S.souhaitsRelations) : 'Rien d\'écrit.'}</p>
    </article>`;
  }
  const FICHIER = () => `notes-${S.date}.pdf`;
  function rPdf() {
    return `<div class="systeme systeme--cadre">${teteSys(FICHIER())}<div class="doc-zone">${documentPdf()}</div>
      <div class="systeme__pied"><button type="button" class="systeme__btn" data-a="go" data-to="#feuille-partage">${I.partager}Partager</button></div></div>`;
  }
  function rFeuille() {
    const cibles = [['Messages', I.bulle], ['Courriel', I.courriel], ['Fichiers', I.dossier], ['Imprimer', I.imprimante]];
    return `<div class="systeme systeme--cadre">${teteSys(FICHIER())}<div class="doc-zone">${documentPdf()}</div></div>
      <div class="voile"><div class="feuille" role="dialog" aria-modal="true" aria-labelledby="feuille-titre">
        <div class="feuille__poignee"></div>
        <div class="feuille__fichier"><div class="feuille__vignette">${I.doc}</div><div><p class="feuille__nom" id="feuille-titre">${FICHIER()}</p><p class="feuille__meta">Document PDF</p></div></div>
        <div class="cibles">${cibles.map(([l, ico]) => `<button type="button" class="cible" data-a="partage-cible" data-v="${l}"><span class="cible__ico">${ico}</span>${l}</button>`).join('')}</div>
        <button type="button" class="systeme__btn" data-a="partage-fermer">Fermer</button>
      </div></div>`;
  }
  function rNavigateur() {
    const u = S.ui.url || { url: 'aa.org/fr/the-twelve-steps', titre: 'Les Douze Étapes' };
    return `<div class="systeme">${teteSys('Navigateur')}
      <div class="systeme__barre"><span class="nav-url">${I.cadenas}${esc(u.url)}</span></div>
      <div class="nav-page"><p class="nav-page__site">aa.org</p><h1 class="nav-page__titre">${esc(u.titre)}</h1>
        <p style="color:#44474F">La page s'ouvre dans ton navigateur, hors d'Ancréa.</p>
        <div class="nav-page__ligne" style="width:92%"></div><div class="nav-page__ligne" style="width:84%"></div><div class="nav-page__ligne" style="width:88%"></div><div class="nav-page__ligne" style="width:60%"></div>
      </div></div>`;
  }

  /* ================= Écrans simples (hors des parcours de Martin) ================= */
  const SIMPLES = {
    pause: ['plein', 'Pause', "Quatre gestes, un par écran : demander que le défaut soit enlevé, en parler tout de suite à quelqu'un, réparer vite, penser à quelqu'un à aider.", '#aujourdhui'],
    'plan-reparation': ['plein', 'Plan de réparation', "Ce que tu veux dire et ce que tu t'engages à changer, avec les deux rappels qui accompagnent chaque réparation.", '#aujourdhui'],
    'cinquieme-faite': ['plein', "Je l'ai faite", `Avec qui et quand tu as fait ta ${ord(5)} étape, puis l'heure au calme qui suit la conversation.`, '#relecture'],
    'ce-qui-revient': ['plein', 'Ce qui revient', 'Ce qui est touché, ta part et les noms, du plus fréquent au moins fréquent, pour tout ton inventaire.', '#inventaire'],
    'mon-texte': ['plein', 'Mon texte', "Le texte de l'étape tiré de ton propre livre, collé ici. Il reste sur ton téléphone et remplace le nôtre.", '#inventaire'],
    'relations-souhaits': ['plein', 'Ce que je veux pour mes relations', 'Un texte libre, gardé à part des entrées de la section Relations.', '#inventaire-section'],
    'etape-1-pratiquer': ['plein', `${ord(1)} étape`, "Tes tentatives de contrôle, ton journal des pensées et la question de l'aveu.", '#etapes'],
    'etape-2-pratiquer': ['plein', `${ord(2)} étape`, "Le nom de ta Puissance supérieure, ce qu'elle est, ce qu'elle n'est pas, et la phrase qui les réunit.", '#etapes'],
    'etape-3-pratiquer': ['plein', `${ord(3)} étape`, `La prière de la ${ord(3)} étape, et avec qui tu l'as dite : avec Michel, le 2 septembre 2026.`, '#etapes'],
    quotidien: ['plein', 'Le quotidien', 'Le bilan du matin, la pause, le bilan du soir, le bilan éclair, la méditation, le journal de service et les bilans passés.', '#etapes'],
    profil: ['moi', 'Profil', 'Ton accord, ta Puissance supérieure, ta langue, ta province, tes heures du matin et du soir, et ton point de départ.', '#moi'],
    membres: ['moi', 'Membres', "Patrice, Jean-François, Ginette et les autres, dans l'ordre que tu choisis, chacun à un geste.", '#moi'],
    groupe: ['moi', "Groupe d'attache", `Groupe du Renouveau de Hawkesbury, lundi et jeudi à 19${NB}h${NB}30, sous-sol de l'église Saint-Alphonse.`, '#moi'],
    evolution: ['moi', "Vue de l'évolution", "Par semaine : tes réponses au bilan du soir, tes jours d'abstinence et ton journal des pensées.", '#moi'],
    gratitudes: ['moi', 'Gratitudes passées', 'Tes gratitudes, jour par jour, de la plus récente à la plus ancienne.', '#moi'],
    notifications: ['moi', 'Notifications', 'Chaque rappel, son heure, et son texte neutre qui ne dit rien de ta démarche.', '#moi'],
    'verrou-reglages': ['moi', 'Verrou et confidentialité', "Le verrou à l'ouverture, le code de l'application et l'écran masqué dans les applications récentes.", '#moi'],
    confort: ['moi', 'Confort', "Ce que l'abonnement ajoute, sans rien retirer de ce qui est gratuit : résumés sans limite, sauvegarde dans un fichier, musiques.", '#moi'],
    soutiens: ['moi', 'Soutiens', "Trois façons de soutenir l'application, qui ne débloquent rien.", '#moi'],
    export: ['moi', 'Export', 'Toutes tes données dans un fichier lisible, que tu gardes où tu veux.', '#moi'],
    effacement: ['moi', 'Effacer toutes mes données', () => ['Ce qui sera effacé, et la confirmation en deux temps.', ...(S.compte ? ['Ton compte et ses copies sur le serveur seront supprimés aussi.'] : [])], '#moi'],
    licences: ['moi', 'Licences', "Les licences des bibliothèques de l'application et des musiques de méditation.", '#a-propos'],
    lexique: ['moi', 'Lexique', 'Les mots du programme, chacun expliqué en une phrase.', '#moi'],
    'parrain-saisie': ['moi', 'Modifier ton parrain', 'Son nom, son numéro et la forme « parrain » ou « marraine ».', '#parrain'],
    'ajouter-dependance': ['moi', 'Ajouter une dépendance', 'Le catalogue, ou une dépendance que tu écris, avec sa date de départ.', '#compteurs'],
    'compteur-date': ['moi', 'Corriger la date de départ', 'Une date passée ou celle du jour.', '#compteur'],
    'compteur-masquer': ['moi', "Masquer d'Aujourd'hui", "Le compteur disparaît de l'écran Aujourd'hui et continue de compter.", '#compteur'],
    'compteur-definition': ['moi', "Définition d'abstinence", 'Ce que tu as défini avec ton parrain, rappelé le soir.', '#compteur'],
    'compteur-recommencer': ['moi', 'Recommencer', 'Une nouvelle date de départ ; la période en cours rejoint ton historique.', '#compteur'],
    'compteur-retirer': ['moi', 'Retirer cette dépendance', 'Ce qui sera effacé avec elle, et une confirmation.', '#compteur'],
    'crise-question-reglage': ['moi', 'Ta question de crise', S.crise.question, '#crise-reglages'],
    'crise-ecrit-reglage': ['moi', "Ce que tu t'es écrit", "« Le film joue jusqu'au bout » et « Mes raisons de rester abstinent », écrits d'avance.", '#crise-reglages'],
    'lignes-aide': ['moi', "Lignes d'aide", `9-8-8, appel ou texto, 24${NB}h sur 24 ; 9-1-1 ; ConnexOntario, 1-866-531-2600, 24${NB}h sur 24.`, '#crise-reglages'],
    'crise-halt': ['crise', 'HALT', 'Faim, colère, solitude, fatigue : quatre questions, une par écran, puis un geste simple pour chaque « Oui ».', '#crise'],
    'code-oublie': ['verrou', 'Code oublié', 'Sans ton code, tes données ne peuvent pas être ouvertes. Tu peux les effacer et repartir, en deux confirmations.', '#verrou'],
  };
  for (let n = 6; n <= 12; n += 1) {
    const lignes = {
      6: () => `Être entièrement prêt à ce que ${S.pn} enlève tes défauts, même ceux auxquels tu tiens encore, et accepter de progresser patiemment : ce que le Douze et Douze en dit, en quelques écrans courts.`,
      7: () => "Demander humblement que tes défauts soient enlevés. L'humilité n'est pas une humiliation : c'est demander de l'aide plutôt que tout exiger. Et la prière de la 7<sup>e</sup> étape.",
      8: () => "La liste des personnes à qui tu as fait du tort, tirée de ton inventaire, sans oublier le tort que tu t'es fait. Pardonner d'abord, puis consentir à réparer.",
      9: () => `Faire amende honorable directement, au bon moment, avec courage et prudence, sauf quand cela nuirait. Ta paix ne s'achète pas aux dépens d'un autre : en parler d'abord à ${S.parrain.prenom}.`,
      10: () => "Continuer l'inventaire chaque jour : sur le moment quand une émotion déborde, le soir en faisant le bilan, et de temps en temps avec ton parrain. Admettre tes torts aussitôt, sans ressasser.",
      11: () => `Prier et méditer pour garder le contact avec ${S.pn}, en ne demandant que de savoir ce qui est attendu de toi et la force de le faire. Le matin, pendant la journée et le soir.`,
      12: () => "Le réveil spirituel que les étapes ont amené : ce qu'on ne pouvait pas seul devient possible. Transmettre le message à qui souffre encore, donner sans rien attendre, vivre ces principes partout.",
    };
    SIMPLES[`etape-${n}-decouvrir`] = ['plein', `${ord(n)} étape`, lignes[n], '#etapes'];
  }
  function rSimple(nom) {
    const [type, titre, ligne, retour] = SIMPLES[nom];
    const back = type === 'plein' ? (S.ui.origine && ['#etapes', '#aujourdhui'].includes(retour) ? retour : retour) : retour;
    const val = typeof ligne === 'function' ? ligne() : ligne;
    const corps = `<div class="entete"><h1 class="titre-q">${titre}</h1>${(Array.isArray(val) ? val : [val]).map((l) => `<p class="aide">${esc(l).replace(/&lt;(\/?)sup&gt;/g, '<$1sup>')}</p>`).join('')}</div>`;
    if (type === 'crise') return ecran(`${teteCrise()}${corps}`, { nuit: true });
    if (type === 'verrou') return ecran(`${barre(lienRetour(back))}${corps}`);
    if (type === 'moi') return ecran(`${barre(lienRetour(back))}${corps}`, { onglet: 'moi' });
    return ecran(`${barre(lienRetour(back))}${corps}`);
  }

  /* ================= Routes ================= */
  const ROUTES = {
    aujourdhui: ['onglet', rAujourdhui, "Aujourd'hui"],
    etapes: ['onglet', rEtapes, 'Étapes'],
    moi: ['onglet', rMoi, 'Moi'],
    parrain: ['onglet', rParrain, 'Ton parrain'],
    'fil-du-chemin': ['onglet', rFil, 'Fil du chemin'],
    compteurs: ['onglet', rCompteurs, 'Dépendances et compteurs'],
    compteur: ['onglet', rCompteur, 'Compteur'],
    'crise-reglages': ['onglet', rCriseReglages, 'Crise'],
    'matin-besoin': ['plein', rMatinBesoin, 'Bilan du matin'],
    'matin-demande': ['plein', rMatinDemande, 'Bilan du matin'],
    'matin-pensee': ['plein', rMatinPensee, 'Bilan du matin'],
    'soir-gratitudes': ['plein', rSoirGratitudes, 'Bilan du soir'],
    'soir-abstinence': ['plein', rSoirAbstinence, 'Bilan du soir'],
    'soir-apres-non': ['plein', rSoirApresNon, 'Bilan du soir'],
    'soir-merci': ['plein', rSoirMerci, 'Bilan du soir'],
    'bilan-eclair': ['plein', rBilanEclair, 'Bilan éclair'],
    'demande-7e': ['plein', rDemande7, 'Demande de la 7e étape'],
    nuisance: ['plein', rNuisance, 'Réparation'],
    'reparation-attente': ['plein', rReparationAttente, 'Réparation'],
    'etape-4-decouvrir': ['plein', () => rDecouvrir(4), '4e étape'],
    'etape-5-decouvrir': ['plein', () => rDecouvrir(5), '5e étape'],
    inventaire: ['plein', rInventaire, 'Inventaire'],
    'inventaire-section': ['plein', rSection, 'Inventaire'],
    'inventaire-ecrire': ['plein', rEcrire, 'Écrire d\'un jet'],
    'inventaire-a-ranger': ['plein', rARanger, 'À ranger'],
    'inventaire-colonne': ['plein', rColonne, 'Inventaire'],
    notes: ['plein', rNotes, 'Notes de parrainage'],
    'passage-etape': ['plein', rPassage, "Changer d'étape"],
    relecture: ['plein', rRelecture, '5e étape'],
    'relecture-question': ['plein', rRelectureQuestion, 'Relecture'],
    resume: ['plein', rResume, 'Résumé'],
    'bonne-personne': ['plein', rBonnePersonne, 'Choisir la bonne personne'],
    crise: ['crise', rCrise, 'Aide'],
    'crise-respirer': ['crise', rRespirer, 'Respirer'],
    'crise-contacts': ['crise', rContacts, 'Appeler ou écrire'],
    'crise-ecrit': ['crise', rCriseEcrit, 'Ce que je me suis écrit'],
    'crise-question': ['crise', rCriseQuestion, 'Ma question'],
    'crise-priere': ['crise', rCrisePriere, 'Prière de la sérénité'],
    'crise-minuterie': ['crise', rMinuterie, "Minuterie d'envie"],
    verrou: ['verrou', rVerrou, 'Ancréa'],
    composeur: ['systeme', rComposeur, 'Téléphone'],
    'message-appel': ['systeme', rMessage, 'Messages'],
    'pdf-resume': ['systeme', rPdf, FICHIER()],
    'feuille-partage': ['systeme', rFeuille, 'Partager'],
    navigateur: ['systeme', rNavigateur, 'Navigateur'],
    compte: ['onglet', rCompte, 'Compte'],
    'compte-lien': ['plein', rCompteLien, 'Regarde tes courriels'],
    'compte-phrase': ['plein', rComptePhrase, 'Ta phrase secrète'],
    'compte-supprimer': ['plein', rCompteSupprimer, 'Supprimer mon compte'],
    courriel: ['systeme', rCourriel, 'Courriel'],
    sauvegarde: ['onglet', rSauvegarde, 'Sauvegarde et restauration'],
    restauration: ['onglet', rRestauration, 'Restauration'],
    'restauration-compte': ['plein', rRestaurationCompte, 'Restauration'],
    'restauration-phrase': ['plein', rRestaurationPhrase, 'Restauration'],
    'restauration-confirmer': ['plein', rRestaurationConfirmer, 'Restauration'],
    'restauration-faite': ['plein', rRestaurationFaite, 'Restauration'],
    'restauration-fichier': ['plein', rRestaurationFichier, 'Restauration'],
    signalement: ['plein', rSignalement, 'Un problème, une idée ?'],
    noms: ['plein', rNoms, 'Personnes et organismes'],
    nom: ['plein', rNom, 'Fiche d\'un nom'],
    'reparation-faite': ['plein', rReparationFaite, 'Réparation faite'],
    'a-propos': ['onglet', rAPropos, 'À propos'],
  };
  Object.keys(SIMPLES).forEach((k) => {
    const t = SIMPLES[k][0];
    ROUTES[k] = [t === 'moi' ? 'onglet' : t, () => rSimple(k), SIMPLES[k][1].replace(/<[^>]+>/g, '')];
  });

  /* ================= Navigation ================= */
  let courant = null;
  let dejaAffiche = false;
  let minuteurs = [];
  const aller = (h) => { if (!h.startsWith('#')) h = `#${h}`; if (location.hash === h) naviguer(); else location.hash = h; };

  function entrer(nom, prec) {
    const p = prec && prec.nom;
    if (nom === 'etape-4-decouvrir') S.ouvertes[4] = true;
    if (nom === 'etape-5-decouvrir') S.ouvertes[5] = true;
    if (nom === 'crise-respirer') S.ui.respirerFini = false;
    if (nom === 'crise-minuterie' && p !== 'crise-minuterie') S.ui.min = {};
    if (nom === 'composeur') S.ui.enAppel = false;
    if (nom === 'message-appel') S.ui.envoye = '';
    if (nom === 'feuille-partage') S.resumeCeMois = true;
    if (nom === 'notes' && p !== 'notes') S.ui.noteAjout = false;
    if (nom === 'bilan-eclair' && p !== 'demande-7e') S.ui.eclair = { q: 0 };
    if (nom === 'soir-gratitudes' && p !== 'soir-abstinence') S.ui.soir = { grat: ['', '', ''], dep: 0 };
    if (nom === 'soir-abstinence' && !S.ui.soir) S.ui.soir = { grat: ['', '', ''], dep: 0 };
    if (nom === 'matin-demande') S.ui.appui = '';
    if (nom === 'crise-reglages' && p !== 'crise-reglages') {
      S.ui.choixCrise = S.crise.choisies ? [...S.crise.choisies] : [];
      if (!S.ui.depuisCarte) S.ui.reglageRetour = '#moi';
      S.ui.depuisCarte = false;
    }
    if (nom === 'inventaire-ecrire' && p !== 'inventaire-ecrire') { S.ui.jet = []; S.ui.nouvelles = []; if (p !== 'nom') S.ui.ecrirePour = ''; }
    if (nom === 'noms' && p !== 'noms') S.ui.ajoutNom = false;
    if (nom === 'reparation-faite' && p !== 'reparation-faite') S.ui.faite = { nom: S.ui.nom || 'Le contremaître Dubé', etape: 'date' };
    if (nom === 'inventaire-a-ranger' && p !== 'inventaire-a-ranger') S.ui.ranger = { idx: 0, pos: 0 };
    if (!nom.startsWith('inventaire')) S.ui.nouvelles = [];
    if (nom === 'resume' && p !== 'resume') S.ui.resumeEtat = null;
    if (nom === 'verrou') S.ui.bio = false;
    if (nom === 'compte-phrase' && p !== 'compte-phrase') S.ui.phraseMode = 'mots';
    if (nom === 'compte-supprimer' && p !== 'compte-supprimer') S.ui.supprEtape = 1;
    if (nom === 'restauration-phrase' && p !== 'restauration-phrase') S.ui.phraseFausse = false;
    if (nom === 'signalement' && p !== 'signalement' && !(prec && prec.type === 'crise' && S.ui.signal)) {
      S.ui.signal = S.ui.signalReprise && S.signalAttente
        ? { ...S.signalAttente, depuis: '#moi', etat: 'echec', fige: false }
        : signalNeuf(prec ? `#${prec.nom}` : '#moi', prec ? prec.titre : 'Moi', prec ? capturer() : '');
      const z = app.querySelector(':scope > .ecran--onglets');
      S.ui.signal.y = z ? z.scrollTop : lireY();
      S.ui.signalReprise = false;
    }
  }

  function naviguer() {
    let nom = location.hash.replace(/^#/, '') || 'aujourdhui';
    if (!ROUTES[nom]) nom = 'aujourdhui';
    let def = ROUTES[nom];
    if (S.verrou && !['crise', 'systeme', 'verrou'].includes(def[0])) {
      nom = 'verrou';
      def = ROUTES.verrou;
      history.replaceState(null, '', '#verrou');
    }
    const prec = courant;
    const retourSignal = !!(prec && prec.nom === 'signalement' && S.ui.signal && S.ui.signal.depuis === `#${nom}`);
    if (prec && prec.nom !== nom && !retourSignal) {
      if (def[0] === 'crise' && prec.type !== 'crise') S.ui.criseRetour = `#${prec.nom}`;
      if (def[0] === 'systeme' && prec.type !== 'systeme') S.ui.sysRetour = `#${prec.nom}`;
      if (def[0] === 'plein' && prec.type === 'onglet' && nom !== 'signalement') S.ui.origine = `#${prec.nom}`;
    }
    if (S.ui.toast && S.ui.toast.pour !== `#${nom}`) S.ui.toast = null;
    const meme = prec && prec.nom === nom;
    if (!meme && !retourSignal) entrer(nom, prec);
    courant = { nom, type: def[0], rendu: def[1], titre: def[2] };
    rendre(!meme && !retourSignal);
    if (retourSignal) {
      const z = app.querySelector(':scope > .ecran--onglets');
      if (z) z.scrollTop = S.ui.signal.y || 0; else allerY(S.ui.signal.y || 0);
    }
  }

  const dansLeCadre = () => getComputedStyle(app).overflowY !== 'visible';
  const lireY = () => (dansLeCadre() ? app.scrollTop : window.scrollY);
  const allerY = (y) => { if (dansLeCadre()) app.scrollTop = y; else window.scrollTo(0, y); };

  function rendre(haut = true) {
    minuteurs.forEach((t) => { clearTimeout(t); clearInterval(t); });
    minuteurs = [];
    const ZONE = ':scope > .ecran--onglets, :scope > .systeme > .doc-zone';
    const ancien = app.querySelector(ZONE);
    const y = ancien ? ancien.scrollTop : lireY();
    app.innerHTML = typo(courant.rendu());
    const zone = app.querySelector(ZONE);
    document.body.classList.toggle('theme-nuit', !!app.querySelector('.ecran--nuit'));
    document.title = `${courant.titre} · Ancréa`;
    if (haut) {
      allerY(0);
      if (zone) zone.scrollTop = 0;
      const h = app.querySelector('h1');
      if (h && dejaAffiche) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    } else if (zone) {
      zone.scrollTop = y;
    } else {
      allerY(y);
    }
    dejaAffiche = true;
    apres();
  }
  const rafraichir = () => rendre(false);

  function apres() {
    const nom = courant.nom;
    if (nom === 'crise-respirer' && !S.ui.respirerFini) {
      minuteurs.push(setTimeout(() => { S.ui.respirerFini = true; rafraichir(); }, 60000));
    }
    if (nom === 'crise-minuterie' && S.ui.min && S.ui.min.fin && !S.ui.min.fini) {
      minuteurs.push(setInterval(() => {
        const el = document.getElementById('temps');
        const reste = S.ui.min.fin - Date.now();
        if (reste <= 0) { S.ui.min.fini = true; rafraichir(); return; }
        if (el) el.textContent = formatTemps(reste);
      }, 250));
    }
    if (nom === 'signalement' && S.ui.signal && S.ui.signal.etat === 'envoye' && !S.ui.signal.fige) {
      minuteurs.push(setTimeout(revenirDuSignal, 1800));
    }
    if (nom === 'matin-demande' && S.ui.appuiSimule) {
      S.ui.appuiSimule = false;
      const b = app.querySelector('[data-hold]');
      if (b) commencerAppui(b);
    }
  }

  function finir(texte, dest) {
    const d = dest || S.ui.origine || '#aujourdhui';
    S.ui.toast = texte ? { texte, pour: d } : null;
    aller(d);
  }
  const toastIci = (texte) => { S.ui.toast = { texte, pour: `#${courant.nom}` }; };
  const astuce = (t) => { const el = document.getElementById('astuce'); if (el) el.textContent = t; };
  const valeur = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };

  /* ================= Appui long ================= */
  let tenue = null;
  function commencerAppui(b) {
    if (tenue || b.classList.contains('valide')) return;
    b.classList.remove('partiel');
    void b.offsetWidth;
    b.classList.add('en-cours');
    astuce('');
    tenue = { b, t: setTimeout(() => { tenue = null; b.classList.add('valide'); ACTIONS[b.dataset.hold](); }, 1000) };
  }
  function lacherAppui() {
    if (!tenue) return;
    clearTimeout(tenue.t);
    tenue.b.classList.remove('en-cours');
    tenue = null;
    astuce("Garde le doigt appuyé une seconde, jusqu'à ce que le bouton soit rempli.");
  }
  document.addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-hold]'); if (b) { e.preventDefault(); commencerAppui(b); } });
  document.addEventListener('pointerup', lacherAppui);
  document.addEventListener('pointercancel', lacherAppui);
  document.addEventListener('keydown', (e) => { const b = e.target.closest && e.target.closest('[data-hold]'); if (b && (e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); commencerAppui(b); } });
  document.addEventListener('keyup', (e) => { if (e.target.closest && e.target.closest('[data-hold]') && (e.key === ' ' || e.key === 'Enter')) lacherAppui(); });
  document.addEventListener('contextmenu', (e) => { if (e.target.closest('[data-hold]')) e.preventDefault(); });

  /* ================= Propositions de noms ================= */
  function majPropositions() {
    const champ = document.getElementById('champ-nom');
    const zone = document.getElementById('propositions');
    if (!champ || !zone) return;
    const q = norm(champ.value);
    if (!q) { zone.innerHTML = ''; return; }
    const trouves = tousLesNoms().filter((n) => { const k = norm(n); return k.startsWith(q) || k.split(/[\s'’()-]+/).some((w) => w.startsWith(q)); });
    const moi = trouves.find((n) => norm(n) === norm(MOI_MEME));
    const noms = trouves.filter((n) => n !== moi).slice(0, moi ? 4 : 5).concat(moi ? [moi] : []);
    zone.innerHTML = typo(noms.map((n) => { const c = compteNom(n); return `<button type="button" class="proposition" data-a="choisir-nom" data-v="${esc(n)}">${I.personne}<span>${esc(n)}</span><span class="proposition__sous" aria-hidden="true">${c ? `${c}${NB}entrée${c > 1 ? 's' : ''}` : ''}</span></button>`; }).join(''));
  }
  function majRangement() {
    const c = document.getElementById('champ-nom');
    if (!c || courant.nom !== 'inventaire-ecrire') return;
    const vide = !c.value.trim();
    app.querySelectorAll('[data-a="ranger"]').forEach((b) => b.setAttribute('aria-disabled', String(vide)));
  }
  document.addEventListener('input', (e) => { if (e.target.id === 'champ-nom') { majPropositions(); majRangement(); } if (e.target.id === 'signal-texte') { astuce(''); if (S.ui.signal) S.ui.signal.texte = e.target.value.trim(); } });
  document.addEventListener('mousedown', (e) => { if (courant && courant.nom === 'inventaire-ecrire' && e.target.closest('[data-a="ranger"], [data-a="jet-a-ranger"]')) e.preventDefault(); });

  /* ================= Actions ================= */
  const ACTIONS = {
    go: (d) => aller(d.to),
    crise: () => aller('#crise'),
    'fermer-crise': () => aller(S.ui.criseRetour || '#aujourdhui'),
    'fermer-flux': () => aller(S.ui.origine || '#aujourdhui'),
    'fermer-etape': () => aller(S.ui.origine && S.ui.origine !== '#moi' ? S.ui.origine : '#etapes'),
    'retour-sys': () => aller(S.ui.sysRetour || '#aujourdhui'),
    ecouter: (d, el) => {
      const on = el.getAttribute('aria-pressed') !== 'true';
      el.setAttribute('aria-pressed', String(on));
      el.querySelector('.ecouter__mot').textContent = on ? 'Arrêter' : 'Écouter';
    },
    'carte-plus-tard': (d) => { S.jour.cartes[d.cle] = 'plus-tard'; rafraichir(); },
    'carte-passer': (d) => { S.jour.cartes[d.cle] = 'passer'; rafraichir(); },
    'flux-plus-tard': (d) => { if (d.cle) S.jour.cartes[d.cle] = 'plus-tard'; aller(S.ui.origine || '#aujourdhui'); },
    'appeler-parrain': () => { S.ui.appel = { nom: S.parrain.nom, tel: S.parrain.tel, initiales: S.parrain.initiales }; aller('#composeur'); },
    'ecrire-parrain': () => { S.ui.message = { nom: S.parrain.nom, tel: S.parrain.tel }; aller('#message-appel'); },
    'reglage-crise': () => { S.ui.depuisCarte = true; S.ui.reglageRetour = '#aujourdhui'; aller('#crise-reglages'); },
    'commencer-matin': () => aller('#matin-besoin'),
    'commencer-soir': () => aller('#soir-gratitudes'),
    navigateur: (d) => { S.ui.url = { url: d.url, titre: d.titre }; aller('#navigateur'); },

    'matin-continuer': () => { S.besoin = valeur('champ'); aller('#matin-demande'); },
    'matin-demande-ok': () => { setTimeout(() => aller('#matin-pensee'), 350); },
    'matin-terminer': () => { S.jour.matin = true; finir('Ton bilan du matin est gardé.'); },

    'soir-continuer': () => { S.ui.soir.grat = [0, 1, 2].map((i) => valeur(`grat-${i}`)); S.ui.soir.dep = 0; aller('#soir-abstinence'); },
    'soir-passer-grat': () => { S.ui.soir.dep = 0; aller('#soir-abstinence'); },
    abst: (d) => {
      const i = S.ui.soir.dep || 0;
      const dp = S.deps[i];
      if (d.v === 'non') { dp.repartDemain = true; S.ui.soir.non = dp.id; aller('#soir-apres-non'); return; }
      ACTIONS['soir-suite']();
    },
    'soir-suite': () => {
      const courantDep = courant.nom === 'soir-apres-non' ? S.deps.findIndex((x) => x.id === S.ui.soir.non) : (S.ui.soir.dep || 0);
      const suivant = courantDep + 1;
      if (suivant < S.deps.length) { S.ui.soir.dep = suivant; if (courant.nom === 'soir-abstinence') rendre(true); else aller('#soir-abstinence'); } else aller('#soir-merci');
    },
    'soir-terminer': () => {
      S.jour.soir = true;
      const items = ((S.ui.soir && S.ui.soir.grat) || []).filter(Boolean);
      if (items.length) S.gratitudes.unshift({ date: S.date, items });
      finir('Ton bilan du soir est gardé.');
    },

    eclair: (d) => {
      const q = S.ui.eclair.q;
      if (q === 0) { S.ui.eclair.q = 1; if (d.v === 'oui') aller('#demande-7e'); else rendre(true); return; }
      if (d.v === 'oui') { S.ui.eclair.q = 2; rendre(true); return; }
      ACTIONS['eclair-fin']();
    },
    'eclair-fin': () => finir('Ton bilan éclair est fait.'),
    'demande-continuer': () => { if (!S.ui.eclair) S.ui.eclair = { q: 1 }; aller('#bilan-eclair'); },
    'eclair-nom': () => {
      const saisi = valeur('champ-nom');
      if (!saisi) { astuce('Écris un nom, ou choisis-en un.'); return; }
      const nom = tousLesNoms().find((n) => norm(n) === norm(saisi)) || saisi;
      S.bilans.push({ nom, date: S.date });
      derangerNom(nom);
      setRep(nom, 'question', { date: S.date, source: 'Bilan éclair' });
      S.ui.reparation = { nom };
      aller('#nuisance');
    },
    'choisir-nom': (d) => { const c = document.getElementById('champ-nom'); if (c) { c.value = d.v; c.focus(); } document.getElementById('propositions').innerHTML = ''; majRangement(); },
    nuisance: (d) => {
      const nom = S.ui.reparation ? S.ui.reparation.nom : 'Le contremaître Dubé';
      if (d.v === 'non') { setRep(nom, 'prete'); aller('#plan-reparation'); return; }
      setRep(nom, 'attente', { date: S.date });
      aller('#reparation-attente');
    },
    'attente-fait': () => { const nom = (S.ui.reparation && S.ui.reparation.nom) || 'Le contremaître Dubé'; setRep(nom, 'prete'); aller('#plan-reparation'); },
    'attente-plus-tard': () => finir(`Ta réparation attend ton échange avec ${S.parrain.prenom}. Tu la retrouves sur sa fiche.`),

    'ouvrir-etape': (d) => {
      if (d.n === 'q') { aller('#quotidien'); return; }
      const n = Number(d.n);
      if (PRATIQUER[n] && S.ouvertes[n]) aller(`#${PRATIQUER[n]}`);
      else if (n === 4 || n === 5) { S.ui.dec = { ...(S.ui.dec || {}), [n]: 0 }; aller(`#etape-${n}-decouvrir`); } else aller(S.ouvertes[n] ? `#etape-${n}-pratiquer` : `#etape-${n}-decouvrir`);
    },
    'dec-page': (d) => { const n = Number(d.n); S.ui.dec = S.ui.dec || {}; S.ui.dec[n] = Math.max(0, (S.ui.dec[n] || 0) + Number(d.d)); rendre(true); },
    travailler: (d) => { S.ui.passage = Number(d.n); aller('#passage-etape'); },
    'passage-oui': () => {
      const n = S.ui.passage || 5;
      const avant = S.etape;
      S.etape = n;
      S.ouvertes[n] = true;
      S.fil.unshift({ date: S.date, texte: `${ord(n)} étape en cours` });
      finir(`La ${ord(n)} étape est ton étape en cours. Ta ${ord(avant)} reste ouverte, tout y est gardé.`, `#${PRATIQUER[n]}`);
    },
    'ouvrir-section': (d) => { S.ui.section = d.s; S.ui.ordre = 'saisie'; aller('#inventaire-section'); },
    ordre: (d) => { S.ui.ordre = d.k; rafraichir(); },
    ranger: (d) => {
      if (courant.nom === 'inventaire-a-ranger') { rangerElement(d.s); return; }
      const texte = valeur('champ-nom');
      if (!texte) { astuce("Écris d'abord quelques mots."); return; }
      const e = ajouterEntree(d.s, texte, S.date);
      const c = SECTIONS[d.s].tete === 'nom' ? compteNom(e.nom) : 0;
      S.ui.jet.push({ s: d.s, texte: teteDe(d.s, e) });
      majJet(c > 1 ? `«${NB}${e.nom}${NB}» a maintenant ${c}${NB}entrées.` : `Rangé dans ${SECTIONS[d.s].dans}.`);
    },
    'jet-a-ranger': () => {
      const texte = valeur('champ-nom');
      if (!texte) { astuce("Écris d'abord quelques mots."); return; }
      S.aRanger.push({ texte, date: S.date });
      S.ui.jet.push({ s: 'aRanger', texte });
      majJet(`Gardé dans «${NB}À ranger${NB}».`);
    },
    'jet-terminer': () => { const n = S.ui.jet.length; finir(n ? `${n}${NB}ajout${n > 1 ? 's' : ''} dans ton inventaire.` : '', S.ui.ecrirePour ? '#nom' : '#inventaire'); },
    'ranger-garder': () => { const R = S.ui.ranger; R.idx += 1; R.pos += 1; suiteRanger(''); },
    'ouvrir-colonne': (d) => { S.ui.colonne = initColonne(S.ui.section || 'ressentiments', d.k); S.ui.ajoutDefaut = false; aller('#inventaire-colonne'); },
    'col-multi': (d, el) => {
      const C = S.ui.colonne;
      const l = C.tmp || (C.tmp = []);
      const i = l.indexOf(d.v);
      if (i >= 0) l.splice(i, 1); else l.push(d.v);
      el.setAttribute('aria-pressed', String(i < 0));
    },
    'defaut-ouvrir': () => { S.ui.ajoutDefaut = true; rafraichir(); const c = document.getElementById('champ-defaut'); if (c) c.focus(); },
    'defaut-ajouter': () => ajouterDefaut(valeur('champ-defaut')),
    'defaut-propose': (d) => ajouterDefaut(d.v),
    'col-continuer': () => {
      const C = S.ui.colonne;
      const q = Q[C.k];
      const e = S.inv[C.s][C.ids[C.pos]];
      if (e) e[q.champ] = q.type === 'texte' ? valeur('champ') : [...(C.tmp || [])];
      avancerColonne();
    },
    'col-passer': () => avancerColonne(),
    'col-plus-tard': () => { const C = S.ui.colonne; S.ui.colonne = null; finir(messageColonne(C), '#inventaire-section'); },
    'col-retour': () => { const C = S.ui.colonne; if (C.pos > 0) { C.pos -= 1; C.tmp = null; S.ui.ajoutDefaut = false; rendre(true); } else aller('#inventaire-section'); },

    'ouvrir-notes': (d) => { S.ui.notesEtape = Number(d.n); S.ui.noteNouvelle = null; aller('#notes'); },
    'note-ouvrir': () => { S.ui.noteAjout = true; S.ui.noteAborder = false; rendre(true); },
    'note-annuler': () => { S.ui.noteAjout = false; rendre(true); },
    'note-aborder': (d, el) => { S.ui.noteAborder = el.getAttribute('aria-pressed') !== 'true'; el.setAttribute('aria-pressed', String(S.ui.noteAborder)); },
    'note-enregistrer': () => {
      const t = valeur('champ-note');
      if (!t) { astuce("Écris ta note d'abord."); return; }
      const id = Math.max(...S.notes.map((x) => x.id)) + 1;
      S.notes.push({ id, etape: S.ui.notesEtape || 4, date: S.date, texte: t, aborder: !!S.ui.noteAborder });
      S.ui.noteAjout = false;
      S.ui.noteNouvelle = id;
      toastIci(S.ui.noteAborder ? `Note ajoutée. Elle paraît aussi sur la fiche de ${S.parrain.prenom}.` : 'Note ajoutée.');
      rendre(true);
    },
    'note-abordee': (d) => {
      const x = S.notes.find((n) => n.id === Number(d.id));
      if (x) x.aborder = false;
      toastIci(`Note marquée comme abordée. Elle reste dans les notes de la ${ord(x.etape)} étape.`);
      rafraichir();
    },

    'relecture-q': (d) => { S.ui.relQ = Number(d.i); aller('#relecture-question'); },
    'relecture-continuer': () => { S.relecture[S.ui.relQ || 0] = valeur('champ'); ACTIONS['relecture-passer'](); },
    'relecture-passer': () => { const i = S.ui.relQ || 0; if (i < 2) { S.ui.relQ = i + 1; rendre(true); } else finir('Ta relecture est gardée.', '#relecture'); },
    'produire-pdf': () => { S.ui.resumeEtat = null; aller('#pdf-resume'); },
    'partage-fermer': () => finir('Le fichier du résumé est effacé de ton téléphone.', '#relecture'),
    'partage-cible': (d) => finir(`Le résumé est parti par ${minuscule(d.v)}. Le fichier est effacé de ton téléphone.`, '#relecture'),

    'ouvrir-compteur': (d) => { S.ui.dep = d.id; aller('#compteur'); },

    'crise-choix': (d, el) => {
      const ch = S.ui.choixCrise || (S.ui.choixCrise = []);
      const i = ch.indexOf(d.k);
      if (i >= 0) ch.splice(i, 1);
      else if (ch.length >= 3) { astuce("Tu en as déjà trois. Retire-en un pour en choisir un autre."); return; } else ch.push(d.k);
      rafraichir();
    },
    'crise-enregistrer': () => {
      const ch = S.ui.choixCrise || [];
      if (ch.length < 3) { astuce(`Choisis encore ${3 - ch.length} geste${3 - ch.length > 1 ? 's' : ''}.`); return; }
      S.crise.choisies = [...ch];
      S.carteCrise = false;
      S.jour.cartes['reglage-crise'] = 'fait';
      const dest = S.ui.reglageRetour || '#moi';
      finir('Tes trois gestes sont enregistrés. Le bouton en haut à droite les ouvre.', dest);
    },
    'crise-plus-tard': () => { if (S.ui.reglageRetour === '#aujourdhui') S.jour.cartes['reglage-crise'] = 'plus-tard'; aller(S.ui.reglageRetour || '#moi'); },
    'crise-action': (d) => {
      const k = d.k;
      if (k === 'contact') aller('#crise-contacts');
      else if (k === 'ligne') { S.ui.appel = { nom: 'ConnexOntario', tel: '1-866-531-2600', initiales: 'C' }; aller('#composeur'); } else if (k === 'eclair') aller('#bilan-eclair');
      else aller({ respirer: '#crise-respirer', question: '#crise-question', halt: '#crise-halt', priere: '#crise-priere', ecrit: '#crise-ecrit', minuterie: '#crise-minuterie' }[k]);
    },
    'respirer-recommencer': () => { S.ui.respirerFini = false; rafraichir(); },
    contact: (d) => {
      const p = S.parrain;
      const tous = [{ nom: p.nom, tel: p.tel, initiales: p.initiales }, ...S.membres];
      const c = tous[Number(d.i)];
      if (d.v === 'appeler') { S.ui.appel = c; aller('#composeur'); } else { S.ui.message = c; aller('#message-appel'); }
    },
    minuterie: (d) => { const v = Number(d.v); S.ui.min = { duree: v, fin: Date.now() + v * 60000 }; rendre(true); },

    deverrouiller: () => { S.ui.bio = true; rafraichir(); },
    'bio-annuler': () => { S.ui.bio = false; rafraichir(); },
    'bio-ok': () => { S.verrou = false; S.ui.bio = false; aller('#aujourdhui'); },

    'sys-appel': () => { S.ui.enAppel = true; rafraichir(); },
    'sys-raccrocher': () => { S.ui.enAppel = false; aller(S.ui.sysRetour || '#aujourdhui'); },
    'sys-envoyer': () => { S.ui.envoye = valeur('msg') || S.message; rafraichir(); },

    'reparation-abordee': (d) => {
      setRep(d.v, 'prete');
      toastIci(`La réparation envers «${NB}${esc(d.v)}${NB}» est abordée : son plan est ouvert.`);
      rafraichir();
    },

    'ouvrir-nom': (d) => { S.ui.nom = d.v; aller('#nom'); },
    'nom-ouvrir': () => { S.ui.ajoutNom = true; rafraichir(); const c = document.getElementById('champ-nom'); if (c) c.focus(); },
    'nom-ajouter': () => {
      const saisi = valeur('champ-nom');
      if (!saisi) { astuce('Écris un nom, ou choisis-en un.'); return; }
      const nom = tousLesNoms().find((n) => norm(n) === norm(saisi)) || saisi;
      const dejaLa = nomsDeLaListe().some((n) => norm(n) === norm(nom));
      if (!dejaLa) { derangerNom(nom); if (!nomsConnus().some((n) => norm(n) === norm(nom))) S.nomsAjoutes.push(nom); }
      S.ui.ajoutNom = false;
      toastIci(dejaLa ? `«${NB}${esc(nom)}${NB}» est déjà dans ta liste.` : `«${NB}${esc(nom)}${NB}» est dans ta liste.`);
      rafraichir();
    },
    'nom-ecrire': () => { S.ui.ecrirePour = S.ui.nom; aller('#inventaire-ecrire'); },
    'nom-nuisance': () => { S.ui.reparation = { nom: S.ui.nom }; aller('#nuisance'); },
    'nom-echange-fait': () => { S.ui.reparation = { nom: S.ui.nom }; ACTIONS['attente-fait'](); },
    'nom-faite': () => aller('#reparation-faite'),
    'nom-ranger': () => { const r = repDe(S.ui.nom); rangerNom(S.ui.nom, (r && r.date) || S.date); },
    'faite-enregistrer': () => {
      const F = S.ui.faite;
      const el = document.getElementById('faite-date');
      const date = (el && el.value && el.value <= S.date) ? el.value : S.date;
      setRep(F.nom, 'faite', { date, recit: valeur('faite-recit') });
      S.fil.unshift({ date, texte: `Réparation faite : ${esc(F.nom)}` });
      F.etape = 'ranger';
      toastIci('La réparation est notée, avec sa date, dans le fil du chemin.');
      rendre(true);
    },
    'faite-ranger': () => { const F = S.ui.faite; rangerNom(F.nom, (repDe(F.nom) || {}).date || S.date); },
    'faite-garder': () => finir(`«${NB}${esc(S.ui.faite.nom)}${NB}» reste dans ta liste.`, '#nom'),

    'compte-envoyer': (d) => {
      const a = valeur('champ-adresse');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a)) { astuce('Écris une adresse courriel complète, comme nom@exemple.ca.'); return; }
      S.ui.lien = { but: d.b, adresse: a, expire: false };
      aller('#compte-lien');
    },
    'lien-code': () => {
      const c = valeur('champ-code').replace(/\D/g, '');
      if (c.length !== 6) { astuce('Saisis les six chiffres du courriel.'); return; }
      if (c !== CODE.replace(/\D/g, '')) { astuce('Ce code ne correspond pas à celui du courriel.'); return; }
      connecter();
    },
    'lien-connecter': () => connecter(),
    'lien-renvoyer': () => { lien().expire = false; toastIci('Un nouveau courriel est parti.'); rendre(true); },
    'phrase-garder': () => { S.phrase = true; ouvrirCompte(); },
    'phrase-autres': () => { S.ui.motsIndex = (S.ui.motsIndex || 0) + 1; rafraichir(); },
    'phrase-ecrire': () => { S.ui.phraseMode = 'ecrite'; rendre(true); },
    'phrase-mots': () => { S.ui.phraseMode = 'mots'; rendre(true); },
    'phrase-creer': () => {
      const a = (document.getElementById('phrase-1') || {}).value || '';
      const b = (document.getElementById('phrase-2') || {}).value || '';
      if (a.length < 12) { astuce('Ta phrase doit avoir douze caractères au moins.'); return; }
      if (a !== b) { astuce('Les deux saisies ne sont pas pareilles. Écris-la de nouveau.'); return; }
      S.phrase = true;
      ouvrirCompte();
    },
    'compte-deconnecter': () => { S.compte = null; S.ui.lien = null; finir('Tu es déconnecté. Tes données restent sur ce téléphone, ta copie sur le serveur.', '#compte'); },
    'compte-supprimer-1': () => { S.ui.supprEtape = 2; rendre(true); },
    'compte-supprimer-ok': () => { S.compte = null; S.ui.lien = null; finir('Ton compte est supprimé, avec ses copies sur le serveur. Tes données restent sur ce téléphone.', '#compte'); },
    'restauration-phrase': () => {
      if (!valeur('champ-phrase')) { astuce('Écris ta phrase secrète.'); return; }
      S.ui.phraseFausse = false;
      aller('#restauration-confirmer');
    },
    'restauration-remplacer': () => { S.compte = { ...compteExemple(), adresse: lien().adresse }; S.phrase = true; S.ui.lien = null; aller('#restauration-faite'); },

    signaler: () => aller('#signalement'),
    'signal-reprendre': () => { S.ui.signalReprise = true; aller('#signalement'); },
    'signal-type': (d, el) => { S.ui.signal.type = d.k; el.parentElement.querySelectorAll('[role="radio"]').forEach((b) => b.setAttribute('aria-checked', String(b === el))); },
    'signal-capture': (d, el) => { const G = S.ui.signal; G.capture = !G.capture; el.setAttribute('aria-checked', String(G.capture)); },
    'signal-envoyer': () => {
      const G = S.ui.signal;
      G.texte = valeur('signal-texte');
      if (!G.texte) { astuce("Écris quelques mots d'abord."); return; }
      if (ESSAI) { partagerSignal(G); return; }
      finSignal('envoye', false);
    },
    'signal-annuler': () => revenirDuSignal(),
    'signal-revenir': () => revenirDuSignal(),
    'signal-plus-tard': () => {
      const G = S.ui.signal;
      G.texte = valeur('signal-texte') || G.texte;
      S.signalAttente = { ...G, etat: 'echec' };
      revenirDuSignal();
    },
    'signal-fermer': () => ACTIONS[S.ui.signal && S.ui.signal.etat === 'echec' ? 'signal-plus-tard' : 'signal-annuler'](),
    secousse: () => { S.secousse = !S.secousse; rafraichir(); },

    'etats-ouvrir': () => ouvrirEtats(),
    'etats-fermer': () => fermerEtats(),
    'etats-voile': (d, el, e) => { if (e.target === el) fermerEtats(); },
    etat: (d) => { fermerEtats(); appliquerEtat(d.k); },
  };

  function ajouterEntree(s, texte, date) {
    const SEC = SECTIONS[s];
    let t = texte;
    if (SEC.tete === 'nom') { const ex = tousLesNoms().find((n) => norm(n) === norm(t)); if (ex) t = ex; derangerNom(t); }
    const e = { [SEC.tete]: t };
    SEC.cols.forEach((k) => { e[Q[k].champ] = Q[k].type === 'multi' ? [] : ''; });
    S.inv[s].push(e);
    S.ui.nouvelles.push(e);
    if (!S.derniere[s] || S.derniere[s] < date) S.derniere[s] = date;
    return e;
  }
  function connecter() {
    const L = lien();
    if (L.expire) { aller('#compte-lien'); return; }
    if (L.but === 'restaurer') { aller('#restauration-phrase'); return; }
    if (!S.phrase) { aller('#compte-phrase'); return; }
    ouvrirCompte();
  }
  function ouvrirCompte() {
    S.compte = { adresse: lien().adresse, derniere: `aujourd'hui, ${heureMaintenant()}`, etat: null };
    S.ui.lien = null;
    finir('Ton compte est ouvert. Ta première copie est partie, chiffrée.', '#compte');
  }
  function rangerNom(nom, date) {
    derangerNom(nom);
    S.ranges.push({ nom, date });
    finir(`«${NB}${esc(nom)}${NB}» est rangé avec les réparations faites. Ses entrées restent dans ton inventaire.`, '#noms');
  }
  function ajouterDefaut(v) {
    S.ui.ajoutDefaut = false;
    if (v && !S.defautsPerso.concat(DEFAUTS).some((x) => norm(x) === norm(v))) { S.defautsPerso.push(v); const C = S.ui.colonne; (C.tmp = C.tmp || []).push(v); }
    rafraichir();
  }
  function majJet(msg) {
    const c = document.getElementById('champ-nom');
    if (c) { c.value = ''; c.focus(); }
    const p = document.getElementById('propositions');
    if (p) p.innerHTML = '';
    majRangement();
    const a = document.getElementById('astuce');
    if (a) { a.textContent = ''; setTimeout(() => { a.textContent = msg; }, 60); }
    const r = document.getElementById('jet-recents');
    if (r) r.innerHTML = typo(recentsHTML());
  }
  function rangerElement(s) {
    const R = S.ui.ranger;
    const x = R && S.aRanger[R.idx];
    if (!x) return;
    const e = ajouterEntree(s, x.texte, x.date);
    S.aRanger.splice(R.idx, 1);
    R.pos += 1;
    suiteRanger(`«${NB}${esc(teteDe(s, e))}${NB}» est rangé dans ${SECTIONS[s].dans}.`);
  }
  function suiteRanger(msg) {
    const R = S.ui.ranger;
    if (R.idx < S.aRanger.length) { if (msg) toastIci(msg); else S.ui.toast = null; rendre(true); return; }
    S.ui.ranger = null;
    finir(S.aRanger.length ? '' : 'Tout est rangé.', '#inventaire');
  }
  function messageColonne(C) {
    const { aVenir } = compteCol(C.s, C.k);
    const nomCol = Q[C.k].court;
    return aVenir ? `Colonne « ${nomCol} » : ${aVenir}${NB}à venir.` : `Colonne « ${nomCol} » : une réponse pour chaque entrée.`;
  }
  function avancerColonne() {
    const C = S.ui.colonne;
    C.pos += 1;
    C.tmp = null;
    S.ui.ajoutDefaut = false;
    if (C.pos < C.ids.length) { rendre(true); return; }
    S.ui.colonne = null;
    finir(messageColonne(C), '#inventaire-section');
  }

  /* ================= États du prototype ================= */
  const ETATS_ECRAN = {
    'matin-demande': [['appui-cours', 'Appui en cours'], ['appui-seconde', "Appui d'une seconde"]],
    resume: [['resume-dispo', 'Résumé disponible'], ['resume-limite', 'Limite du mois'], ['resume-echec', 'Échec de production']],
    'crise-respirer': [['respirer-fin', 'Fin de la minute']],
    'crise-minuterie': [['minuterie-fin', 'Minuterie terminée']],
    inventaire: [['inventaire-vide', 'Inventaire vide']],
    'inventaire-a-ranger': [['rien-a-ranger', 'Rien à ranger']],
    moi: [['signal-coupe', 'Secousse coupée'], ['signal-attente', 'Message en attente']],
    compte: [['compte-sans', 'Sans compte'], ['compte-envoye', 'Lien envoyé'], ['compte-expire', 'Lien expiré'], ['compte-avec', 'Avec compte'], ['compte-reseau', 'Sans réseau'], ['compte-attente', 'Copie en attente']],
    'compte-lien': [['compte-envoye', 'Lien envoyé'], ['compte-expire', 'Lien expiré'], ['courriel-ouvrir', 'Le courriel']],
    'compte-phrase': [['phrase-mots', 'Cinq mots proposés'], ['phrase-ecrite', 'Phrase écrite deux fois']],
    'compte-supprimer': [['suppr-1', 'Première confirmation'], ['suppr-2', 'Seconde confirmation']],
    'restauration-phrase': [['phrase-fausse', 'Phrase fausse']],
    signalement: [['signal-envoye', 'Envoyé'], ['signal-echec', "Échec de l'envoi"], ['signal-coupe', 'Secousse coupée']],
    noms: [['noms-vide', 'Liste vide'], ['nom-range', 'Un nom rangé']],
    nom: [['nom-sans', 'Fiche sans réparation'], ['nom-range', 'Un nom rangé']],
    'reparation-faite': [['faite-ranger', 'Proposition de ranger']],
  };
  function ouvrirEtats() {
    const b = (k, l, on = false) => `<button type="button" data-a="etat" data-k="${k}" aria-pressed="${on}">${l}</button>`;
    const propres = ETATS_ECRAN[courant.nom] || [];
    panneau.innerHTML = typo(`<div class="etats-voile" data-a="etats-voile"><div class="etats-feuille" role="dialog" aria-modal="true" aria-labelledby="etats-titre">
      <div class="etats-entete"><h2 class="etats-titre" id="etats-titre">États</h2><button type="button" class="btn-rond" data-a="etats-fermer" aria-label="Fermer les états">${I.fermer}</button></div>
      <div class="etats-groupe"><p class="kicker">Moment (Martin, ${dateJour(S.date).toLowerCase()})</p><div class="etats-boutons">
        ${b('matin', `Matin (7${NB}h${NB}10)`, S.moment === 'matin')}${b('journee', `Journée (13${NB}h${NB}05)`, S.moment === 'journee')}${b('soir', `Soir (20${NB}h${NB}40)`, S.moment === 'soir')}${b('lendemain', 'Le lendemain', S.lendemain)}
      </div></div>
      <div class="etats-groupe"><p class="kicker">Situations</p><div class="etats-boutons">
        ${b('verrou', 'Verrou', S.verrou)}${b('carte-crise', 'Carte de réglage des actions de crise', S.carteCrise)}${b('compte', 'Avec un compte', !!S.compte)}${b('secouer', 'Secouer le téléphone')}
      </div></div>
      ${propres.length ? `<div class="etats-groupe"><p class="kicker">Cet écran</p><div class="etats-boutons">${propres.map(([k, l]) => b(k, l)).join('')}</div></div>` : ''}
      <div class="etats-groupe"><div class="etats-boutons">${b('reset', 'Repartir des données de départ')}</div></div>
    </div></div>`);
    const f = panneau.querySelector('[data-a="etats-fermer"]');
    if (f) f.focus();
  }
  function fermerEtats() { panneau.innerHTML = ''; if (btnEtats) btnEtats.focus({ preventScroll: true }); }
  function appliquerEtat(k) {
    S.ui.toast = null;
    if (['matin', 'journee', 'soir'].includes(k)) { S.moment = k; rafraichir(); return; }
    if (k === 'lendemain') {
      if (!S.lendemain) {
        const demain = '2026-12-18';
        S.deps.forEach((d) => {
          if (d.repartDemain) {
            d.historique.unshift({ debut: d.depart, fin: S.date, jours: nbJours(d.depart, S.date) });
            d.depart = demain;
            d.repartDemain = false;
            d.nouveauDepart = true;
            S.fil.unshift({ date: demain, texte: `${d.nom}, 1 jour` }, { date: demain, texte: `Nouvelle date de départ : ${minuscule(d.nom)}` });
          }
        });
        S.date = demain;
        S.lendemain = true;
        S.moment = 'matin';
        S.jour = { matin: false, soir: false, pause: false, cartes: {} };
      }
      rafraichir();
      return;
    }
    if (k === 'verrou') { S.verrou = true; aller('#verrou'); return; }
    if (k === 'carte-crise') { S.carteCrise = true; delete S.jour.cartes['reglage-crise']; aller('#aujourdhui'); return; }
    if (k === 'reset') { S = donneesDeDepart(); courant = null; if (location.hash === '#aujourdhui') naviguer(); else location.hash = '#aujourdhui'; return; }
    if (k === 'appui-cours') { S.ui.appui = 'partiel'; rafraichir(); return; }
    if (k === 'appui-seconde') { S.ui.appui = ''; S.ui.appuiSimule = true; rafraichir(); return; }
    if (k === 'resume-dispo') { S.ui.resumeEtat = 'dispo'; rafraichir(); return; }
    if (k === 'resume-limite') { S.ui.resumeEtat = 'limite'; rafraichir(); return; }
    if (k === 'resume-echec') { S.ui.resumeEtat = 'echec'; rafraichir(); return; }
    if (k === 'respirer-fin') { S.ui.respirerFini = true; rafraichir(); return; }
    if (k === 'minuterie-fin') { S.ui.min = { duree: (S.ui.min && S.ui.min.duree) || 10, fini: true }; rafraichir(); return; }
    if (k === 'inventaire-vide') {
      S.inv = { ressentiments: [], peurs: [], torts: [], relations: [] };
      S.aRanger = [];
      S.derniere = { ressentiments: null, peurs: null, torts: null, relations: null };
      S.ui.nouvelles = [];
      S.ui.colonne = null;
      rafraichir();
      return;
    }
    if (k === 'rien-a-ranger') { S.aRanger = []; S.ui.ranger = { idx: 0, pos: 0 }; rafraichir(); return; }
    if (k === 'compte') { S.compte = S.compte ? null : compteExemple(); if (S.compte) S.phrase = true; rafraichir(); return; }
    if (k === 'secouer') { secouer(); return; }
    if (k === 'compte-sans') { S.compte = null; S.ui.lien = null; aller('#compte'); return; }
    if (['compte-avec', 'compte-reseau', 'compte-attente'].includes(k)) { S.compte = compteExemple({ 'compte-reseau': 'reseau', 'compte-attente': 'attente' }[k] || null); S.phrase = true; aller('#compte'); return; }
    if (k === 'compte-envoye' || k === 'compte-expire') {
      S.compte = null;
      S.ui.lien = { but: (S.ui.lien && S.ui.lien.but) || 'ouvrir', adresse: (S.ui.lien && S.ui.lien.adresse) || ADRESSE, expire: k === 'compte-expire' };
      aller('#compte-lien');
      return;
    }
    if (k === 'courriel-ouvrir') { aller('#courriel'); return; }
    if (k === 'phrase-mots' || k === 'phrase-ecrite') { S.ui.phraseMode = k === 'phrase-mots' ? 'mots' : 'ecrite'; rafraichir(); return; }
    if (k === 'suppr-1' || k === 'suppr-2') { S.ui.supprEtape = k === 'suppr-2' ? 2 : 1; rafraichir(); return; }
    if (k === 'phrase-fausse') { S.ui.phraseFausse = true; rafraichir(); return; }
    if (k === 'signal-envoye') { Object.assign(S.ui.signal, { etat: 'envoye', fige: true }); rendre(true); return; }
    if (k === 'signal-echec') {
      const G = S.ui.signal;
      G.texte = valeur('signal-texte') || G.texte || "L'écran est resté figé quand j'ai touché Continuer.";
      G.type = G.type || 'probleme';
      G.etat = 'echec';
      rendre(true);
      return;
    }
    if (k === 'signal-coupe') { S.secousse = false; rafraichir(); return; }
    if (k === 'signal-attente') { S.signalAttente = { ...signalNeuf('#moi', 'Inventaire', ''), type: 'probleme', texte: "L'écran est resté figé quand j'ai touché Continuer.", etat: 'echec' }; rafraichir(); return; }
    if (k === 'noms-vide') {
      S.inv = { ressentiments: [], peurs: [], torts: [], relations: [] };
      S.aRanger = [];
      S.derniere = { ressentiments: null, peurs: null, torts: null, relations: null };
      S.bilans = [];
      S.reps = [];
      S.ranges = [];
      S.nomsAjoutes = [];
      rafraichir();
      return;
    }
    if (k === 'nom-range') {
      const nom = 'Le contremaître Dubé';
      setRep(nom, 'faite', { date: '2026-12-16' });
      if (!rangeDe(nom)) S.ranges.push({ nom, date: '2026-12-16' });
      if (courant.nom === 'nom') S.ui.nom = nom;
      rafraichir();
      return;
    }
    if (k === 'nom-sans') { S.ui.nom = 'Mon père (Réjean)'; rafraichir(); return; }
    if (k === 'faite-ranger') { S.ui.faite.etape = 'ranger'; rafraichir(); }
  }

  /* ================= Délégation ================= */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-a]');
    if (!t) return;
    const f = ACTIONS[t.dataset.a];
    if (!f) return;
    if (t.getAttribute('aria-disabled') === 'true' && !['crise-choix', 'crise-enregistrer', 'ranger'].includes(t.dataset.a)) { e.preventDefault(); return; }
    e.preventDefault();
    f(t.dataset, t, e);
  });
  if (btnEtats) btnEtats.addEventListener('click', () => (panneau.innerHTML ? fermerEtats() : ouvrirEtats()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panneau.innerHTML) fermerEtats(); });
  if ('DeviceMotionEvent' in window) {
    let pics = [];
    let calme = 0;
    try {
      window.addEventListener('devicemotion', (e) => {
        const a = e.acceleration && e.acceleration.x !== null ? e.acceleration : e.accelerationIncludingGravity;
        if (!a || a.x === null) return;
        const g = a === e.acceleration ? 0 : 9.81;
        const force = Math.abs(Math.hypot(a.x || 0, a.y || 0, a.z || 0) - g);
        const t = Date.now();
        if (force < 15 || t < calme) return;
        if (pics.length && t - pics[pics.length - 1] < 90) return;
        pics = pics.filter((p) => t - p < 900).concat(t);
        if (pics.length >= 3) { pics = []; calme = t + 2000; secouer(); }
      });
    } catch (err) { /* capteur absent */ }
  }
  const telephone = document.getElementById('telephone');
  function ajusterCadre() {
    if (!telephone) return;
    telephone.style.transform = '';
    telephone.style.marginBottom = '';
    if (!dansLeCadre()) return;
    const corps = getComputedStyle(document.body);
    const ecart = parseFloat(corps.rowGap) || 0;
    let pris = parseFloat(corps.paddingTop) + parseFloat(corps.paddingBottom);
    for (const el of document.body.children) {
      if (el !== telephone && el.offsetHeight && getComputedStyle(el).position !== 'fixed') pris += el.offsetHeight + ecart;
    }
    const h = telephone.offsetHeight;
    const s = Math.floor(Math.min(1, (window.innerHeight - pris) / h) * 1000) / 1000;
    if (s < 1) {
      telephone.style.transform = `scale(${s})`;
      telephone.style.marginBottom = `${(s - 1) * h}px`;
    }
  }
  window.addEventListener('resize', ajusterCadre);
  if (document.fonts) document.fonts.ready.then(ajusterCadre);
  ajusterCadre();
  window.addEventListener('hashchange', naviguer);
  naviguer();
}());
