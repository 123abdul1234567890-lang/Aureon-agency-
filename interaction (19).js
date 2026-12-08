// Header disclosures work with touch, a mouse and the keyboard.
const nav = document.querySelector('#mainnav');
const toggle = document.querySelector('.hamb');
const groups = [...nav.querySelectorAll('.group')];
const desktop = matchMedia('(min-width: 961px)');
let pointerOpened = null;
function showGroup(group = null) {
  for (const item of groups) {
    item.firstElementChild.setAttribute('aria-expanded', String(item === group));
    item.lastElementChild.hidden = item !== group;
  }
}
function mobileMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  if (!open) showGroup();
}
toggle.addEventListener('click', () => mobileMenu(!nav.classList.contains('open')));
for (const group of groups) {
  const button = group.firstElementChild;
  group.addEventListener('pointerenter', event => {
    if (desktop.matches && event.pointerType === 'mouse') {
      pointerOpened = group;
      showGroup(group);
    }
  });
  group.addEventListener('pointerleave', () => {
    pointerOpened = null;
    if (desktop.matches && !group.contains(document.activeElement)) showGroup();
  });
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    showGroup(open && pointerOpened !== group ? null : group);
    pointerOpened = null;
  });
  button.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') {
      event.preventDefault(); showGroup(group); group.querySelector('a').focus();
    }
  });
  group.addEventListener('focusout', event => {
    if (!group.contains(event.relatedTarget)) showGroup();
  });
}
document.addEventListener('pointerdown', e => { if (!e.target.closest('header')) mobileMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const active = groups.find(g => !g.lastElementChild.hidden);
  if (active) { active.firstElementChild.focus(); showGroup(); }
  else if (nav.classList.contains('open')) { mobileMenu(false); toggle.focus(); }
});
desktop.addEventListener('change', () => mobileMenu(false));

for (const list of document.querySelectorAll('[role=tablist]')) {
  const tabs = [...list.querySelectorAll('[role=tab]')];
  const narrow = matchMedia('(max-width:700px)');
  const orientation = () => list.setAttribute('aria-orientation',narrow.matches?'horizontal':'vertical');
  orientation(); narrow.addEventListener('change',orientation);
  function select(index) {
    tabs.forEach((tab,i) => {
      tab.tabIndex = i === index ? 0 : -1;
      tab.setAttribute('aria-selected', String(i === index));
      document.getElementById(tab.getAttribute('aria-controls')).hidden = i !== index;
    });
  }
  tabs.forEach((tab,i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', event => {
      const destinations = {ArrowLeft:i-1, ArrowUp:i-1, ArrowDown:i+1, ArrowRight:i+1, Home:0, End:tabs.length-1};
      if (!(event.key in destinations)) return;
      event.preventDefault();
      const next = (destinations[event.key]+tabs.length)%tabs.length;
      select(next); tabs[next].focus();
    });
  });
}

const form = document.querySelector('form.form');
if (form) {
  const fields = form.elements;
  const requested = new URLSearchParams(location.search).get('service');
  if ([...fields.service.options].some(o => o.value === requested)) fields.service.value = requested;
  const status = form.querySelector('[role=status]');
  form.addEventListener('input', e => {e.target.setCustomValidity?.('');status.textContent='';});
  form.addEventListener('submit', async event => {
    event.preventDefault();
    for (const key of ['name','message']) {
      fields[key].setCustomValidity(fields[key].value.trim() ? '' : 'Please enter a value.');
    }
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    data.service = fields.service.selectedOptions[0].text;
    const message = ['Project inquiry for Aureon',data.name.trim(),data.email,data.service,data.message.trim()].join('\n');
    const url = 'https://wa.me/'+form.dataset.phone+'?text='+encodeURIComponent(message);
    if (!form.dataset.endpoint) {
      status.textContent = 'Review your brief in WhatsApp, then press Send.';
      location.assign(url); return;
    }
    const submit = form.querySelector('[type=submit]');
    submit.disabled=true;
    status.textContent='Sending your inquiry…';
    try {
      const result = await fetch(form.dataset.endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(15000)});
      if (!result.ok) throw new Error();
      form.reset();status.textContent='Your inquiry was received. Thank you.';
    } catch {
      const fallback=document.createElement('a');fallback.href=url;fallback.textContent='Continue in WhatsApp ↗';fallback.className='textlink';
      status.replaceChildren('Delivery could not be confirmed. ',fallback);
    } finally {submit.disabled=false;}
  });
}
