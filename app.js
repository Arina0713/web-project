(() => {
  'use strict';
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.navlinks');
  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('show', !expanded);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('show'); burger.setAttribute('aria-expanded', 'false');
  }));

  const modal = document.querySelector('.modal');
  const panel = document.querySelector('.modal-panel');
  let animationId = 0;
  function animateModal(open) {
    cancelAnimationFrame(animationId);
    modal.classList.toggle('open', open);
    modal.setAttribute('aria-hidden', String(!open));
    const start = performance.now();
    const duration = 260;
    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      panel.style.opacity = String(open ? eased : 1 - eased);
      panel.style.transform = `translateY(${open ? 25 * (1 - eased) : 25 * eased}px) scale(${open ? .97 + .03 * eased : 1 - .03 * eased})`;
      if (progress < 1) animationId = requestAnimationFrame(frame);
      else if (!open) { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); }
    }
    if (open) { panel.style.opacity = '0'; panel.style.transform = 'translateY(25px) scale(.97)'; }
    animationId = requestAnimationFrame(frame);
  }
  document.querySelectorAll('.open-modal').forEach(button => button.addEventListener('click', event => {
    event.preventDefault(); animateModal(true); setTimeout(() => modal.querySelector('input')?.focus(), 280);
  }));
  modal.querySelector('.modal-close').addEventListener('click', () => animateModal(false));
  modal.querySelector('.modal-backdrop').addEventListener('click', () => animateModal(false));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) animateModal(false); });

  // Set FORM_ENDPOINT to your form service URL before publishing (e.g. Formspree).
  const FORM_ENDPOINT = 'https://formspree.io/f/maejjkqy';
  async function sendForm(form) {
    const status = form.querySelector('.form-status');
    const button = form.querySelector('button[type="submit"]');
    const original = button.textContent;
    button.disabled = true; button.textContent = 'Отправляем…'; status.textContent = 'Пожалуйста, подождите…';
    try {
      if (!FORM_ENDPOINT) throw new Error('Не настроен адрес сервиса отправки формы.');
      const response = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Не удалось отправить заявку. Попробуйте ещё раз.');
      status.textContent = 'Спасибо! Заявка отправлена.'; form.reset();
    } catch (error) {
      status.textContent = `${error.message} ${FORM_ENDPOINT ? 'Проверьте соединение и повторите отправку.' : 'Укажите FORM_ENDPOINT в app.js.'}`;
    } finally { button.disabled = false; button.textContent = original; }
  }
  document.querySelectorAll('#contact-form, #modal-form').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault(); if (form.reportValidity()) sendForm(form);
  }));
})();
