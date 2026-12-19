/* ==========================================================================
   Direct Leads — site script (plain JS, no dependencies)
   ========================================================================== */

/* ============================================================
   WHATSAPP NUMBER — SET THIS BEFORE PUBLISHING
   ------------------------------------------------------------
   Paste your WhatsApp number in international format, digits only:
   country code first, no "+", no spaces, no dashes.

   Example:  const WHATSAPP_NUMBER = "919876543210";

   Leave it empty ("") and every "WhatsApp us" button will open
   WhatsApp with the message pre-filled, letting the visitor pick
   the chat — so nothing breaks before you add your number.
   ============================================================ */
const WHATSAPP_NUMBER = "916001677718";

(function () {
  'use strict';

  /* ---------- WhatsApp links ---------- */
  var waLinks = document.querySelectorAll('[data-whatsapp]');
  waLinks.forEach(function (link) {
    var text = link.getAttribute('data-wa-text') ||
      'Hi Direct Leads — I would like to know more about your verified B2B lead lists.';
    var base = WHATSAPP_NUMBER ? 'https://wa.me/' + WHATSAPP_NUMBER : 'https://wa.me/';
    link.setAttribute('href', base + '?text=' + encodeURIComponent(text));
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener');
  });

  /* ---------- Sticky header shadow ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var nav = document.getElementById('nav');
  var navToggle = document.getElementById('navToggle');

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
  }
  function openNav() {
    if (!nav || !navToggle) return;
    nav.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
  }

  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      if (nav.classList.contains('open')) closeNav();
      else openNav();
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeNav();
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (nav.classList.contains('open') && !nav.contains(event.target) && !navToggle.contains(event.target)) {
        closeNav();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900) closeNav();
    });
  }

  /* ---------- FAQ accordion ---------- */
  var faqButtons = Array.prototype.slice.call(document.querySelectorAll('.faq-q'));

  function setPanel(btn, open) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    var item = btn.closest('.faq-item');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (panel) panel.hidden = !open;
    if (item) item.classList.toggle('open', open);
  }

  faqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      // Accordion: keep a single panel open at a time.
      faqButtons.forEach(function (other) {
        if (other !== btn) setPanel(other, false);
      });
      setPanel(btn, !isOpen);
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
})();