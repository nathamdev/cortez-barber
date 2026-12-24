(() => {
  'use strict';   

  const root = document.documentElement;
  const menu = document.querySelector('.menu');
  const panel = document.getElementById('mobile-menu');
  const dialog = document.getElementById('booking');
  const form = document.getElementById('booking-form');
  const service = document.getElementById('service');
  const date = document.getElementById('date');
  const preview = document.getElementById('message-preview');
  const result = document.getElementById('simulation-status');
  const submit = document.getElementById('submit-booking');
  const submitLabel = document.getElementById('submit-label');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(min-width: 961px)');

  const servicePhrases = Object.freeze({
    'Corte de cabelo': 'um corte de cabelo',
    'Corte em degradê': 'um corte em degradê',
    'Corte militar': 'um corte militar',
    'Barba': 'um serviço de barba',
    'Corte + barba': 'corte de cabelo e barba',
    'Corte infantil': 'um corte infantil',
    'Coloração de cabelo': 'uma coloração de cabelo',
    'Alisamento de cabelo': 'um alisamento de cabelo',
    'Outro / a definir': 'um serviço a combinar'
  });

  // Menu e foco.
  const isVisible = element => Boolean(
    element && element.isConnected && element.getClientRects().length
    && getComputedStyle(element).visibility !== 'hidden'
  );

  function closeMenu(restoreFocus = false) {
    panel.hidden = true;
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Abrir menu');
    menu.querySelector('use').setAttribute('href', '#i-menu');
    if (restoreFocus && isVisible(menu)) menu.focus({ preventScroll: true });
  }

  function openMenu() {
    panel.hidden = false;
    menu.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', 'Fechar menu');
    menu.querySelector('use').setAttribute('href', '#i-close');
  }

  menu.addEventListener('click', () => panel.hidden ? openMenu() : closeMenu(true));
  panel.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
      document.querySelector(link.hash)?.focus({ preventScroll: true });
    });
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden && !dialog.open) {
      event.preventDefault();
      closeMenu(true);
    }
  });

  document.addEventListener('click', event => {
    if (!panel.hidden && !panel.contains(event.target) && !menu.contains(event.target)) {
      closeMenu(panel.contains(document.activeElement));
    }
  });

  document.addEventListener('focusin', event => {
    if (!panel.hidden && !panel.contains(event.target) && !menu.contains(event.target)) {
      closeMenu();
    }
  });

  desktop.addEventListener('change', event => {
    if (!event.matches) return;
    const focusWasInMenu = panel.contains(document.activeElement) || document.activeElement === menu;
    closeMenu();
    if (focusWasInMenu) document.querySelector('.header .brand').focus({ preventScroll: true });
  });
  menu.disabled = false;
  document.getElementById('year').textContent = String(new Date().getFullYear());

  // Mensagem de demonstração.
  function bookingMessage() {
    const chosenService = servicePhrases[service.value];
    const period = form.elements.period.value;
    let message = `Olá! Gostaria de agendar ${chosenService || 'um horário'}`;

    if (isValidISO(date.value)) {
      const [year, month, day] = date.value.split('-');
      message += ` para o dia ${day}/${month}/${year}`;
    }
    if (period === 'Manhã') message += ' no período da manhã';
    if (period === 'Tarde') message += ' no período da tarde';
    return `${message} na Cortez Barber. Vocês têm disponibilidade?`;
  }

  function clearResult() {
    result.replaceChildren();
    submitLabel.textContent = 'Simular solicitação';
  }

  function updatePreview() {
    preview.textContent = bookingMessage();
    clearResult();
  }

  // Calendário.
  const dateTrigger = document.getElementById('date-trigger');
  const dateLabel = document.getElementById('date-label');
  const calendar = document.getElementById('date-calendar');
  const monthLabel = document.getElementById('cal-month');
  const days = document.getElementById('cal-days');
  const prevMonth = document.getElementById('cal-prev');
  const nextMonth = document.getElementById('cal-next');
  const dateError = document.getElementById('date-error');

  const todayFormat = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'America/Sao_Paulo'
  });
  const dayFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'full', timeZone: 'UTC' });
  const monthFormat = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric', timeZone: 'UTC' });

  function todayISO() {
    const parts = Object.fromEntries(todayFormat.formatToParts(new Date()).map(part => [part.type, part.value]));
    return `${parts.year}-${parts.month}-${parts.day}`;
  }

  function dayFromISO(iso) { return new Date(`${iso}T12:00:00Z`); }
  function isoFromDate(value) { return value.toISOString().slice(0, 10); }
  function isValidISO(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
    const parsed = dayFromISO(iso);
    return !Number.isNaN(parsed.getTime()) && isoFromDate(parsed) === iso;
  }
  function monthStart(iso) {
    const first = dayFromISO(iso);
    first.setUTCDate(1);
    return first;
  }
  function shiftMonth(first, amount) {
    const shifted = new Date(first);
    shifted.setUTCMonth(shifted.getUTCMonth() + amount);
    return shifted;
  }
  function capitalize(text) { return text.charAt(0).toUpperCase() + text.slice(1); }

  let shownMonth = monthStart(todayISO());

  function clearDateError() {
    dateError.hidden = true;
    dateError.textContent = '';
    dateTrigger.removeAttribute('aria-invalid');
    dateTrigger.setAttribute('aria-describedby', 'date-help');
  }

  function formatSelectedDate() {
    dateLabel.textContent = isValidISO(date.value)
      ? capitalize(dayFormat.format(dayFromISO(date.value)))
      : 'Selecionar uma data';
  }

  function drawCalendar(focusISO = null) {
    const today = todayISO();
    const monthNumber = shownMonth.getUTCMonth();
    monthLabel.textContent = capitalize(monthFormat.format(shownMonth));
    prevMonth.disabled = isoFromDate(shownMonth) <= isoFromDate(monthStart(today));
    days.replaceChildren();

    const offset = (shownMonth.getUTCDay() + 6) % 7;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < offset; i += 1) {
      const blank = document.createElement('span');
      blank.setAttribute('aria-hidden', 'true');
      fragment.append(blank);
    }
    const cursor = new Date(shownMonth);
    while (cursor.getUTCMonth() === monthNumber) {
      const iso = isoFromDate(cursor);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'cal-day';
      button.textContent = String(cursor.getUTCDate());
      button.dataset.iso = iso;
      button.disabled = iso < today;
      button.tabIndex = -1;
      button.setAttribute('aria-label', dayFormat.format(cursor));
      button.setAttribute('aria-pressed', String(iso === date.value));
      if (iso === today) {
        button.classList.add('today');
        button.setAttribute('aria-current', 'date');
      }
      if (iso === date.value) button.classList.add('selected');
      fragment.append(button);
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    days.append(fragment);

    const available = [...days.querySelectorAll('.cal-day:not(:disabled)')];
    const wanted = focusISO || date.value || today;
    const focusTarget = available.find(button => button.dataset.iso === wanted) || available[0];
    if (focusTarget) {
      focusTarget.tabIndex = 0;
      if (focusISO) focusTarget.focus({ preventScroll: true });
    }
  }

  function closeCalendar(restoreFocus = false) {
    calendar.hidden = true;
    dateTrigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) dateTrigger.focus({ preventScroll: true });
  }

  function openCalendar() {
    const today = todayISO();
    if (date.value && (!isValidISO(date.value) || date.value < today)) {
      date.value = '';
      formatSelectedDate();
      updatePreview();
    }
    shownMonth = monthStart(date.value || today);
    calendar.hidden = false;
    dateTrigger.setAttribute('aria-expanded', 'true');
    drawCalendar(date.value || today);
  }

  dateTrigger.addEventListener('click', () => calendar.hidden ? openCalendar() : closeCalendar(true));
  prevMonth.addEventListener('click', () => {
    const previous = shiftMonth(shownMonth, -1);
    if (isoFromDate(previous) < isoFromDate(monthStart(todayISO()))) return;
    shownMonth = previous;
    drawCalendar();
    if (prevMonth.disabled) nextMonth.focus({ preventScroll: true });
  });
  nextMonth.addEventListener('click', () => {
    shownMonth = shiftMonth(shownMonth, 1);
    drawCalendar();
  });

  days.addEventListener('click', event => {
    const button = event.target.closest('.cal-day');
    if (!button || button.disabled || button.dataset.iso < todayISO()) return;
    date.value = button.dataset.iso;
    clearDateError();
    formatSelectedDate();
    updatePreview();
    closeCalendar(true);
  });

  document.getElementById('cal-clear').addEventListener('click', () => {
    date.value = '';
    clearDateError();
    formatSelectedDate();
    updatePreview();
    closeCalendar(true);
  });

  calendar.addEventListener('keydown', event => {
    const button = event.target.closest('.cal-day');
    if (!button) return;
    const target = dayFromISO(button.dataset.iso);
    const offsets = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

    if (Object.hasOwn(offsets, event.key)) {
      target.setUTCDate(target.getUTCDate() + offsets[event.key]);
    } else if (event.key === 'Home' || event.key === 'End') {
      const weekday = (target.getUTCDay() + 6) % 7;
      target.setUTCDate(target.getUTCDate() + (event.key === 'Home' ? -weekday : 6 - weekday));
    } else if (event.key === 'PageUp' || event.key === 'PageDown') {
      const oldDay = target.getUTCDate();
      target.setUTCDate(1);
      target.setUTCMonth(target.getUTCMonth() + (event.key === 'PageUp' ? -1 : 1));
      const endOfMonth = new Date(target);
      endOfMonth.setUTCMonth(endOfMonth.getUTCMonth() + 1, 0);
      target.setUTCDate(Math.min(oldDay, endOfMonth.getUTCDate()));
    } else {
      return;
    }

    event.preventDefault();
    const iso = isoFromDate(target);
    if (iso < todayISO()) return;
    shownMonth = monthStart(iso);
    drawCalendar(iso);
  });

  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !calendar.hidden) {
      event.preventDefault();
      event.stopPropagation();
      closeCalendar(true);
    }
  });

  // Demonstração e limpeza.
  let opener = null;
  let restoreFocusOnClose = true;

  function clearBooking() {
    form.reset();
    date.value = '';
    shownMonth = monthStart(todayISO());
    days.replaceChildren();
    monthLabel.textContent = '';
    clearDateError();
    formatSelectedDate();
    closeCalendar();
    updatePreview();
    dialog.returnValue = '';
  }

  function openBooking(trigger) {
    if (dialog.open) return;
    opener = panel.contains(trigger) ? menu : trigger;
    restoreFocusOnClose = true;
    closeMenu();
    clearBooking();
    if (Object.hasOwn(servicePhrases, trigger.dataset.book)) service.value = trigger.dataset.book;
    updatePreview();
    dialog.showModal();
    document.body.classList.add('lock');
    service.focus({ preventScroll: true });
    dialog.scrollTop = 0;
  }

  function closeBooking() {
    clearBooking();
    document.body.classList.remove('lock');
    if (dialog.open) dialog.close();
  }

  document.querySelectorAll('[data-book]').forEach(button => {
    button.addEventListener('click', () => openBooking(button));
    button.disabled = false;
  });
  submit.disabled = false;

  dialog.querySelector('.close').addEventListener('click', closeBooking);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    if (!calendar.hidden) closeCalendar(true);
    else closeBooking();
  });

  dialog.addEventListener('close', () => {
    clearBooking();
    document.body.classList.remove('lock');
    if (restoreFocusOnClose) {
      const target = isVisible(opener) ? opener
        : isVisible(menu) ? menu : document.querySelector('.header .brand');
      target.focus({ preventScroll: true });
    }
    opener = null;
  });

  function outsideDialog(event) {
    if (event.target !== dialog) return false;
    const box = dialog.getBoundingClientRect();
    return event.clientX < box.left || event.clientX > box.right
      || event.clientY < box.top || event.clientY > box.bottom;
  }
  let backdropPressed = false;
  dialog.addEventListener('pointerdown', event => { backdropPressed = outsideDialog(event); });
  dialog.addEventListener('click', event => {
    if (backdropPressed && outsideDialog(event)) closeBooking();
    backdropPressed = false;
  });
  dialog.addEventListener('pointercancel', () => { backdropPressed = false; });

  form.addEventListener('input', updatePreview);
  form.addEventListener('change', updatePreview);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (date.value && (!isValidISO(date.value) || date.value < todayISO())) {
      date.value = '';
      formatSelectedDate();
      updatePreview();
      dateError.textContent = 'Essa data não está disponível para a simulação. Escolha hoje ou uma data futura.';
      dateError.hidden = false;
      dateTrigger.setAttribute('aria-invalid', 'true');
      dateTrigger.setAttribute('aria-describedby', 'date-help date-error');
      openCalendar();
      return;
    }

    updatePreview();
    const heading = document.createElement('strong');
    heading.textContent = 'Simulação concluída.';
    const description = document.createElement('p');
    description.textContent = 'Você testou o fluxo completo. Nada foi enviado e nenhum horário foi reservado. Ao fechar, suas escolhas serão limpas.';
    result.append(heading, description);
    submitLabel.textContent = 'Simular novamente';
    result.focus({ preventScroll: true });
    result.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'nearest' });
  });

  document.getElementById('restart-demo').addEventListener('click', () => {
    clearBooking();
    dialog.scrollTop = 0;
    service.focus({ preventScroll: true });
  });

  function discardPageState() {
    restoreFocusOnClose = false;
    opener = null;
    backdropPressed = false;
    closeMenu();
    closeBooking();
  }
  window.addEventListener('pagehide', discardPageState);
  window.addEventListener('pageshow', () => {
    discardPageState();
    restoreFocusOnClose = true;
  });
  clearBooking();

  // Faixa contínua.
  const ticker = document.querySelector('.ticker-window');
  const track = document.querySelector('.ticker-track');
  const original = track.firstElementChild;
  const cloneItems = items => [...items].map(item => item.cloneNode(true));
  const baseItems = cloneItems(original.children);
  const duplicate = document.createElement('div');
  duplicate.className = 'ticker-set';
  duplicate.setAttribute('aria-hidden', 'true');
  track.append(duplicate);

  function sizeTicker() {
    original.replaceChildren(...cloneItems(baseItems));
    const width = original.getBoundingClientRect().width;
    if (width > 0 && width < ticker.clientWidth) {
      const repeats = Math.ceil(ticker.clientWidth / width);
      for (let i = 1; i < repeats; i++) {
        cloneItems(baseItems).forEach(item => {
          item.setAttribute('aria-hidden', 'true');
          original.append(item);
        });
      }
    }
    duplicate.replaceChildren(...cloneItems(original.children));
  }

  reducedMotion.addEventListener('change', () => {
    sizeTicker();
    if (reducedMotion.matches) {
      document.querySelectorAll('[data-reveal]').forEach(element => {
        element.classList.add('visible');
      });
    }
  });
  sizeTicker();

  // Animações e navegação.
  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.06 });
    root.classList.add('motion-ready');
    revealItems.forEach(element => observer.observe(element));
  } else {
    revealItems.forEach(element => element.classList.add('visible'));
  }

  const sections = [...document.querySelectorAll('main section[id]')];
  const navigationLinks = [...document.querySelectorAll('.nav a, .menu-panel a')];
  let frameRequested = false;
  let resizeRequested = false;

  function updateFrame() {
    frameRequested = false;
    if (resizeRequested) {
      sizeTicker();
      resizeRequested = false;
    }
    const active = sections.filter(section => section.getBoundingClientRect().top <= 145).pop();
    navigationLinks.forEach(link => {
      if (active && link.hash === `#${active.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function queueFrame() {
    if (frameRequested) return;
    frameRequested = true;
    requestAnimationFrame(updateFrame);
  }
  window.addEventListener('scroll', queueFrame, { passive: true });
  window.addEventListener('resize', () => {
    resizeRequested = true;
    queueFrame();
  }, { passive: true });
  queueFrame();
})();
