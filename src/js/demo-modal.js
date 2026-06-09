// Модалка «Запросить демо».
// Открывается с любой кнопки «Запросить демо»/«Демо» на любой странице — без
// редиректа на /contacts.html. Форма: 2 поля (Имя, Контакты) + кнопка.
// Отправка на бэкенд будет добавлена позже (см. submitLead / TODO).

const MODAL_HTML = `
<div class="demo-modal" id="demoModal" aria-hidden="true">
  <div class="demo-modal__backdrop" data-demo-close></div>
  <div class="demo-modal__box" role="dialog" aria-modal="true" aria-labelledby="demoModalTitle">
    <button type="button" class="demo-modal__close" data-demo-close aria-label="Закрыть">&times;</button>
    <form class="contact-form" id="demoForm">
      <h3 id="demoModalTitle">Запросить демо</h3>
      <p class="hint">Оставьте контакты — согласуем удобное время и подготовим демо под ваши процессы.</p>

      <label for="mf-name">Имя</label>
      <input type="text" id="mf-name" name="name" placeholder="Иван Иванов" required />

      <label for="mf-contact">Контакты (телефон, почта, WhatsApp)</label>
      <input type="text" id="mf-contact" name="contact" placeholder="Телефон, почта или WhatsApp" required />

      <button type="submit" class="btn btn--primary btn--lg">
        Запросить демо
        <span class="btn__arrow">&rarr;</span>
      </button>
    </form>
  </div>
</div>`;

// Отправка заявки. Бэкенд-эндпоинт появится позже — тогда раскомментировать fetch.
async function submitLead(form) {
  const data = {
    name: form.querySelector('[name="name"]').value.trim(),
    contact: form.querySelector('[name="contact"]').value.trim(),
  };

  // TODO: бэкенд (ссылку дадут позже)
  // await fetch(LEAD_ENDPOINT, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data),
  // });
  console.log('[demo lead]', data);

  form.reset();
  alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
}

export function initDemoModal() {
  if (!document.getElementById('demoModal')) {
    document.body.insertAdjacentHTML('beforeend', MODAL_HTML);
  }
  const modal = document.getElementById('demoModal');
  if (!modal) return;

  const open = () => {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => modal.querySelector('#mf-name')?.focus(), 50);
  };
  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  // Триггеры: ссылки на /contacts с текстом про «демо» (Запросить демо, Демо).
  // «Контакты»/«Связаться» (без слова «демо») остаются обычными ссылками.
  document.querySelectorAll('a[href*="/contacts"]').forEach((a) => {
    if (a.textContent.toLowerCase().includes('демо')) {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        open();
      });
    }
  });

  // Закрытие: крестик, фон, Esc.
  modal.querySelectorAll('[data-demo-close]').forEach((el) => el.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });

  // Сабмит модалки.
  const modalForm = modal.querySelector('#demoForm');
  modalForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    await submitLead(modalForm);
    close();
  });

  // Сабмит inline-формы на странице контактов (если она есть) — тот же обработчик.
  const pageForm = document.getElementById('contactForm');
  if (pageForm) {
    pageForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      await submitLead(pageForm);
    });
  }
}
