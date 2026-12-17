/* ZAYA Sydney — content. Facts from Jai's brief 2026-12-17. No invented prices/capacity. */
window.MC = window.MC || {};
MC.CONFIG = { SHOW_PRICES: false, WHATSAPP: '61470528741', PHONE_LABEL: '+61 470 528 741', EMAIL: 'info@zayasydney.com', INSTAGRAM: 'zayasydney' };
MC.FACTS = [
  'ZAYA Sydney is Sydney\u2019s No.1 Saturday destination.',
  '36 Bayswater Rd, Potts Point. Every Saturday 10 PM\u20133 AM.',
  'Afro House, House and Euro anthems.',
  '14 brand-new VIP booths and premium bottle service.',
  'Grand opening Saturday 19 Dec 2026.',
  'Owner Stephen \u201cStevie\u201d Melani.',
  'Tables and birthdays on WhatsApp +61 470 528 741.'
];
MC.PACKAGES = [
  { id: 'tables', name: 'VIP Tables', sub: '14 booths', l: 'WhatsApp to book', r: '', veh: 'suv', pal: 2 },
  { id: 'birthdays', name: 'Birthdays', sub: 'Celebrate at ZAYA', l: 'WhatsApp to book', r: '', veh: 'suv', pal: 5 }
];
MC.DOCS = []; MC.PATHS = []; MC.DOCTEXT = []; MC.CARE = '';
const step = (slug, name, full, nick, headline, about) => ({ slug, name, full, nick, headline, aboutHead: full.toUpperCase(), about, stops: ['Arrive', 'Go inside', 'Meet the manager'], storiesIntro: '' });
MC.STEPS = [
  step('ana', 'ANA', 'ANA Double Bay \u00b7 53 Cross St', 'The Old Home', ['THE', 'LAST DANCE', 'IN DOUBLE', 'BAY'], ['ZAYA\u2019s home for 16 months of sold-out Saturdays, until 3 Oct 2026.']),
  step('arcade', 'Arcade Bar', 'Arcade Bar & Club \u00b7 16 O\u2019Connell St, Sydney', 'Club Santanna', ['CLUB', 'SANTANNA', 'EUROPEAN', 'CLUB NIGHT'], ['Stevie\u2019s European club night Club Santanna at Arcade Bar & Club.']),
  step('new-brighton', 'New Brighton Hotel', 'New Brighton Hotel L3 \u00b7 71 The Corso, Manly', 'Soho Manly', ['SOHO', 'MANLY', 'PREMIUM', 'DANCE EVENT'], ['Soho Manly, Manly\u2019s premium dance event, at the New Brighton Hotel Level 3.']),
  step('greenwood', 'Greenwood Hotel', 'Greenwood Hotel \u00b7 36 Blue St, North Sydney', 'Elite Events U18s', ['ELITE', 'EVENTS', 'U18s'], ['Elite Events U18s, Sydney\u2019s biggest U18s dance event, held at Greenwood Hotel.']),
  step('le-montage', 'Le Montage', 'Le Montage \u00b7 38 Frazer St, Lilyfield', 'Navarra', ['LE', 'MONTAGE', 'LILYFIELD'], ['Stevie led the events team at Le Montage with the Navarra Group.']),
  step('doltone', 'Doltone House', 'Doltone House Jones Bay Wharf \u00b7 Pirrama Rd, Pyrmont', 'Doltone House', ['DOLTONE', 'HOUSE', 'JONES BAY', 'WHARF'], ['Stevie was a senior event manager at Doltone House.'])
];
