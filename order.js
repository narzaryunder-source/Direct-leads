/* ==========================================================================
   Direct Leads — Lead Order page script (plain JS, no dependencies)
   Reuses the WHATSAPP_NUMBER constant declared at the top of script.js
   ========================================================================== */
(function () {
  'use strict';

  var form = document.getElementById('orderForm');
  if (!form) return;

  var MAIL_TO = 'narzarymahonmohan@gmail.com';

  var PACKS = {
    '50':  { name: 'Starter Trial', leads: 50,  label: '50 leads',  price: '₹800',   delivery: '24 hours',     summary: 'Starter Trial — 50 leads · ₹800 · 24 hours' },
    '100': { name: 'Growth',        leads: 100, label: '100 leads', price: '₹1,500', delivery: '24–48 hours', summary: 'Growth — 100 leads · ₹1,500 · 24–48 hours' },
    '200': { name: 'Scale',         leads: 200, label: '200 leads', price: '₹2,500', delivery: '24–48 hours', summary: 'Scale — 200 leads · ₹2,500 · 24–48 hours' }
  };

  var els = {
    fullName: document.getElementById('fullName'),
    email: document.getElementById('email'),
    company: document.getElementById('company'),
    whatsapp: document.getElementById('whatsapp'),
    niche: document.getElementById('niche'),
    nicheOtherWrap: document.getElementById('nicheOtherWrap'),
    nicheOther: document.getElementById('nicheOther'),
    city: document.getElementById('city'),
    notes: document.getElementById('notes'),
    preview: document.getElementById('preview'),
    packSummary: document.getElementById('packSummary'),
    note: document.getElementById('orderNote'),
    waBtn: document.getElementById('waOrderBtn')
  };

  function packInputs() {
    return Array.prototype.slice.call(form.querySelectorAll('input[name="pack"]'));
  }

  function getPackKey() {
    var checked = form.querySelector('input[name="pack"]:checked');
    return checked ? checked.value : null;
  }

  /* ---------- Preselect pack from ?pack=50 | 100 | 200 ---------- */
  (function () {
    var params = null;
    try { params = new URLSearchParams(window.location.search); } catch (e) { params = null; }
    var wanted = params ? params.get('pack') : null;
    if (wanted && PACKS[wanted]) {
      var radio = form.querySelector('input[name="pack"][value="' + wanted + '"]');
      if (radio) radio.checked = true;
    }
  })();

  function updatePackSummary() {
    var key = getPackKey();
    els.packSummary.textContent = key && PACKS[key]
      ? 'Selected: ' + PACKS[key].summary
      : 'Select a pack to continue.';
  }
  packInputs().forEach(function (input) {
    input.addEventListener('change', updatePackSummary);
  });
  updatePackSummary();

  /* ---------- "Other" niche → show the specify field ---------- */
  function syncNicheOther() {
    var isOther = els.niche.value === 'Other';
    els.nicheOtherWrap.hidden = !isOther;
    els.nicheOther.required = isOther;
    if (!isOther) els.nicheOther.value = '';
  }
  if (els.niche) {
    els.niche.addEventListener('change', syncNicheOther);
    syncNicheOther();
  }

  function getNicheValue() {
    if (els.niche.value === 'Other') {
      return els.nicheOther.value.trim() || 'Other';
    }
    return els.niche.value;
  }

  /* ---------- Build the order (subject + body + mailto) ---------- */
  function buildOrder() {
    var key = getPackKey();
    var pack = key ? PACKS[key] : null;
    if (!pack) return null;

    var name = els.fullName.value.trim();
    var email = els.email.value.trim();
    var company = els.company.value.trim();
    var whatsapp = els.whatsapp.value.trim();
    var niche = getNicheValue();
    var city = els.city.value.trim();
    var notes = els.notes.value.trim();
    var preview = els.preview.checked ? 'yes' : 'no';

    var subject = 'Lead order — ' + pack.label + ' — ' + niche + ' — ' + city;
    var body = [
      'Hi Direct Leads,',
      '',
      'I would like to order a verified lead list.',
      '',
      'Name: ' + name,
      'Email: ' + email,
      'Company / agency: ' + (company || '—'),
      'WhatsApp number: ' + (whatsapp || '—'),
      'Niche: ' + niche,
      'City / region: ' + city,
      'Pack: ' + pack.label + ' — ' + pack.price + ' (' + pack.delivery + ')',
      'Anything specific: ' + (notes || '—'),
      'Preview first: ' + preview,
      '',
      'Thanks!'
    ].join('\n');

    var mailto = 'mailto:' + MAIL_TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    return { subject: subject, body: body, mailto: mailto, pack: pack, preview: preview };
  }

  function validate() {
    if (!form.checkValidity()) {
      form.reportValidity();
      return false;
    }
    return true;
  }

  /* ---------- Submit → mailto ---------- */
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!validate()) return;

    var order = buildOrder();
    if (!order) return;

    // Kept on the form so the built order can be inspected / tested.
    form.dataset.lastSubject = order.subject;
    form.dataset.lastMailto = order.mailto;

    var note = els.note;
    note.hidden = false;
    note.textContent = "Thanks! Send the email that opened — you'll get a reply, usually within the hour (10am–10pm IST).";

    window.location.href = order.mailto;
  });

  /* ---------- "Send the same order on WhatsApp" ---------- */
  var waNumber = '';
  try {
    if (typeof WHATSAPP_NUMBER !== 'undefined' && WHATSAPP_NUMBER) {
      waNumber = String(WHATSAPP_NUMBER);
    }
  } catch (e) { waNumber = ''; }

  if (els.waBtn) {
    if (!waNumber) {
      // No number configured yet — hide the button (per brief).
      els.waBtn.hidden = true;
    } else {
      els.waBtn.addEventListener('click', function (event) {
        event.preventDefault();
        if (!validate()) return;

        var order = buildOrder();
        if (!order) return;

        var url = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(order.body);
        form.dataset.lastWhatsapp = url;

        var note = els.note;
        note.hidden = false;
        note.textContent = "Opening WhatsApp with your order details — send the message and you'll get a reply, usually within the hour (10am–10pm IST).";

        window.open(url, '_blank', 'noopener');
      });
    }
  }
})();