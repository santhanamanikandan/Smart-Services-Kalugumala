/* ==========================================================================
   Smart Services Kalugumalai — Interactive Front-End Logic
   ========================================================================== */

(function () {
  'use strict';

  document.documentElement.classList.add('js-enabled');

  const PHONE_DISPLAY = '6374496643';
  const WA_NUMBER = '916374496643';

  const ICONS = {
    ac: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="9" rx="2"/><path d="M6 13v2a2 2 0 0 1-2 2"/><path d="M12 13v5"/><path d="M18 13v2a2 2 0 0 0 2 2"/></svg>',
    fridge: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="5" y1="10" x2="19" y2="10"/><line x1="9" y1="6" x2="9" y2="7.5"/><line x1="9" y1="14" x2="9" y2="16.5"/></svg>',
    washer: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="14" r="5"/><line x1="8" y1="6" x2="8.01" y2="6"/><line x1="12" y1="6" x2="16" y2="6"/></svg>',
    purifier: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    mixer: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h10l-1 9H8L7 3z"/><path d="M6 12h12v7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-7z"/><line x1="10" y1="16" x2="14" y2="16"/></svg>',
    grinder: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v8c0 1.66 3.13 3 7 3s7-1.34 7-3V6"/><path d="M7 17v2a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2"/></svg>',
    stove: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="10" width="20" height="10" rx="2"/><circle cx="7" cy="15" r="1"/><circle cx="12" cy="15" r="1"/><circle cx="17" cy="15" r="1"/><path d="M7 10c0-2 1-3 1-4"/><path d="M12 10c0-2 1-3 1-4"/><path d="M17 10c0-2 1-3 1-4"/></svg>',
    fan: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.5"/><path d="M12 9.5V3a3 3 0 0 1 3 3"/><path d="M14.5 12H21a3 3 0 0 1-3 3"/><path d="M12 14.5V21a3 3 0 0 1-3-3"/><path d="M9.5 12H3a3 3 0 0 1 3-3"/></svg>',
    cooler: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="16" y2="15"/></svg>',
    tower: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="17" rx="3"/><line x1="12" y1="5" x2="12" y2="16"/><line x1="6" y1="22" x2="18" y2="22"/><line x1="12" y1="19" x2="12" y2="22"/></svg>'
  };

  // Exact 10 services grounded from the uploaded official flyer
  const SERVICES = [
    { id: 'AC', category: 'major', categoryLabel: 'Major Home', name: 'AC', icon: 'ac' },
    { id: 'Fridge', category: 'major', categoryLabel: 'Major Home', name: 'Fridge', icon: 'fridge' },
    { id: 'Washing Machine', category: 'major', categoryLabel: 'Major Home', name: 'Washing Machine', icon: 'washer' },
    { id: 'Water Purifier', category: 'major', categoryLabel: 'Major Home', name: 'Water Purifier', icon: 'purifier' },
    { id: 'Mixer', category: 'kitchen', categoryLabel: 'Kitchen', name: 'Mixer', icon: 'mixer' },
    { id: 'Grinder', category: 'kitchen', categoryLabel: 'Kitchen', name: 'Grinder', icon: 'grinder' },
    { id: 'Gas Stove', category: 'kitchen', categoryLabel: 'Kitchen', name: 'Gas Stove', icon: 'stove' },
    { id: 'Ceiling Fan Winding', category: 'cooling', categoryLabel: 'Fans & Cooling', name: 'Ceiling Fan Winding', icon: 'fan' },
    { id: 'Air Cooler', category: 'cooling', categoryLabel: 'Fans & Cooling', name: 'Air Cooler', icon: 'cooler' },
    { id: 'Tower Fan', category: 'cooling', categoryLabel: 'Fans & Cooling', name: 'Tower Fan', icon: 'tower' }
  ];

  // Utility: Toast notification
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  // Utility: Clipboard copy with fallback for sandboxed previews
  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (e) {
      showToast('Copy failed — please select manually');
    }
    document.body.removeChild(ta);
  }

  // State
  let activeFilter = 'all';
  let selectedIssue = 'Not Cooling';

  // Render services grid
  const servicesGrid = document.getElementById('services-grid');
  function renderServices() {
    if (!servicesGrid) return;
    const filtered = activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter(s => s.category === activeFilter);

    servicesGrid.innerHTML = filtered.map(service => `
      <button type="button" class="service-card" data-service-id="${service.id}">
        <div>
          <div class="service-icon-box" aria-hidden="true">${ICONS[service.icon]}</div>
          <div class="service-cat" style="margin-top: 0.9rem;">${service.categoryLabel}</div>
          <h3 class="service-name">${service.name}</h3>
        </div>
        <span class="service-action">
          Book service
          <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </span>
      </button>
    `).join('');
  }

  // Filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterBtns.forEach(b => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      renderServices();
    });
  });

  // Booking form elements
  const applianceSelect = document.getElementById('appliance-select');
  const customerName = document.getElementById('customer-name');
  const customerArea = document.getElementById('customer-area');
  const customerPhone = document.getElementById('customer-phone');
  const issueNotes = document.getElementById('issue-notes');
  const ticketMessage = document.getElementById('ticket-message');
  const sendWhatsappBtn = document.getElementById('send-whatsapp-btn');

  function buildRequestText() {
    const appliance = applianceSelect ? applianceSelect.value : 'AC';
    const name = customerName && customerName.value.trim() ? customerName.value.trim() : '';
    const area = customerArea && customerArea.value.trim() ? customerArea.value.trim() : '';
    const phone = customerPhone && customerPhone.value.trim() ? customerPhone.value.trim() : '';
    const notes = issueNotes && issueNotes.value.trim() ? issueNotes.value.trim() : '';

    const lines = [
      'Hello Smart Services Kalugumalai,',
      'I would like to request a service:',
      `Appliance: ${appliance}`,
      `Issue: ${selectedIssue}`
    ];
    if (name) lines.push(`Name: ${name}`);
    if (area) lines.push(`Location: ${area}`);
    if (phone) lines.push(`Callback: ${phone}`);
    if (notes) lines.push(`Notes: ${notes}`);

    return lines.join('\n');
  }

  function updateTicket() {
    const text = buildRequestText();
    if (ticketMessage) ticketMessage.textContent = text;
    if (sendWhatsappBtn) {
      sendWhatsappBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    }
  }

  // Click any service card to pre-fill booking form
  if (servicesGrid) {
    servicesGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.service-card');
      if (!card) return;
      const serviceId = card.dataset.serviceId;
      if (applianceSelect && serviceId) {
        applianceSelect.value = serviceId;
        updateTicket();
        showToast(`Selected ${serviceId} for booking`);
      }
      const bookSection = document.getElementById('book');
      if (bookSection) {
        bookSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // Issue chip toggles
  const issueChips = document.querySelectorAll('#issue-chips .chip');
  issueChips.forEach(chip => {
    chip.addEventListener('click', () => {
      selectedIssue = chip.dataset.issue || 'General Service';
      issueChips.forEach(c => c.classList.toggle('active', c === chip));
      updateTicket();
    });
  });

  // Live form input updates
  [applianceSelect, customerName, customerArea, customerPhone, issueNotes].forEach(el => {
    if (!el) return;
    el.addEventListener('input', updateTicket);
    el.addEventListener('change', updateTicket);
  });

  // Copy buttons
  const copyPhoneBtn = document.getElementById('copy-phone-btn');
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
      copyText(PHONE_DISPLAY, `Copied ${PHONE_DISPLAY}`);
    });
  }

  const copyRequestBtn = document.getElementById('copy-request-btn');
  if (copyRequestBtn) {
    copyRequestBtn.addEventListener('click', () => {
      copyText(buildRequestText(), 'Service request copied!');
    });
  }

  // Mobile navigation drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Lightbox modal for flyer & QR code
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const openFlyerBtn = document.getElementById('open-flyer-btn');

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox-src]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      openLightbox(trigger.dataset.lightboxSrc, trigger.dataset.lightboxAlt);
    });
  });

  if (openFlyerBtn) {
    openFlyerBtn.addEventListener('click', () => {
      openLightbox('assets/services-flyer.jpeg', 'Smart Services Kalugumalai official Appliance Repair and Services flyer');
    });
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.querySelectorAll('[data-close-lightbox]').forEach(el => {
      el.addEventListener('click', closeLightbox);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  // Scroll-reveal animation via IntersectionObserver
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  // Dynamic footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Initial render
  renderServices();
  updateTicket();
})();
