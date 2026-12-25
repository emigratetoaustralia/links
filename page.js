// Draws the buttons from links.json. To change a link, edit links.json only.
const ICONS = {
  book: 'M12 6v14M12 6c-2-1.6-5-2-9-2v14c4 0 7 .4 9 2 2-1.6 5-2 9-2V4c-4 0-7 .4-9 2',
  video: 'M3 5h18v14H3zM10 9l5 3-5 3z',
  people: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7M18.5 14.5A7 7 0 0 1 22 21',
  article: 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3',
  chat: 'M4 4h16v12H9l-5 4z',
  check: 'M4 4h16v16H4zM8 12l3 3 5-6',
  pin: 'M12 21c4-4.5 7-8 7-11a7 7 0 0 0-14 0c0 3 3 6.5 7 11M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
  money: 'M3 6h18v12H3zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
  calendar: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',
  link: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1'
};

function icon(name, extra = '') {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', `ea-icon ${extra}`);
  svg.setAttribute('aria-hidden', 'true');
  path.setAttribute('d', name === 'go' ? 'm9 6 6 6-6 6' : ICONS[name] || ICONS.link);
  svg.append(path);
  return svg;
}

function button(link, main = false) {
  const a = document.createElement('a');
  const text = document.createElement('span');
  a.className = main ? 'link link--main' : 'link';
  a.href = link.url;
  a.addEventListener('click', () => window.goatcounter?.count?.({ path: `links-${link.id || link.title}`, title: link.title, event: true }));
  text.append(link.title);
  if (link.note) {
    const note = document.createElement('small');
    note.textContent = link.note;
    text.append(note);
  }
  a.append(icon(link.icon || (main ? 'book' : 'link')), text, icon('go', 'go'));
  return a;
}

const visible = (link) => link && link.show !== false && link.title && /^https:\/\//.test(link.url);

function draw(data) {
  const items = [];
  if (visible(data.featured)) items.push(button(data.featured, true));
  for (const group of data.groups || []) {
    const links = (group.links || []).filter(visible);
    if (!links.length) continue;
    if (group.heading) {
      const h2 = document.createElement('h2');
      h2.className = 'ea-h3';
      h2.textContent = group.heading;
      items.push(h2);
    }
    items.push(...links.map((link) => button(link)));
  }
  if (!items.length) throw new Error('links.json has no visible links');
  document.getElementById('links').replaceChildren(...items);
}

fetch('links.json', { cache: 'no-cache' })
  .then((r) => { if (!r.ok) throw new Error(`links.json: ${r.status}`); return r.json(); })
  .then(draw)
  .catch((error) => {
    console.error(error);
    document.getElementById('links').hidden = true;
    document.getElementById('fallback').hidden = false;
  });
