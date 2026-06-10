// Модалка «Запросить демо» + отправка формы обратной связи на бэк.
// Открывается с любой кнопки «Запросить демо»/«Демо» на любой странице — без
// редиректа на /contacts.html. Форма: 2 поля (Имя, Контакты) + кнопка.
//
// Бэкенд (открытый, без авторизации): POST /contact (через gateway),
// Content-Type: application/json. Тело: { name, phone, company?, email?, comment? }.
// Обязательны name + phone (бэк подстроился под форму лендинга).
// На лендинге 2 поля: Имя → name, Контакты (телефон/почта/телеграм) → phone.

// Прод-gateway. Хардкод намеренно: лендинг деплоится ТОЛЬКО с main (prod-only,
// DevOps отключил dev-пайплайн) — других окружений у формы нет.
const CONTACT_ENDPOINT = 'https://crm.lima.uz/api/contact';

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

      <label for="mf-contact">Контакты</label>
      <input type="text" id="mf-contact" name="contact" placeholder="Телефон, почта или Телеграм" required />

      <button type="submit" class="btn btn--primary btn--lg">
        Запросить демо
        <span class="btn__arrow">&rarr;</span>
      </button>
    </form>
  </div>
</div>`;

// Статус под кнопкой (loading / success / error). Создаётся лениво.
function setStatus(form, message, type) {
  let el = form.querySelector('.form-status');
  if (!el) {
    el = document.createElement('p');
    el.className = 'form-status';
    form.appendChild(el);
  }
  el.textContent = message;
  el.dataset.type = type;
}

function clearStatus(form) {
  const el = form && form.querySelector('.form-status');
  if (el) el.remove();
}

// Отправка заявки на бэк: POST /contact { name, comment }.
// Возвращает true при успехе (200 OK), иначе false.
async function submitLead(form) {
  const name = form.querySelector('[name="name"]').value.trim();
  const contact = form.querySelector('[name="contact"]').value.trim();
  if (!name || !contact) return false; // подстраховка (поля и так required)

  const payload = {
    name,
    // Бэк сделал обязательными name + phone. «Контакты» (телефон/почта/телеграм)
    // кладём в phone — отдельных полей в форме нет.
    phone: contact,
  };

  const btn = form.querySelector('button[type="submit"]');
  if (btn) btn.disabled = true;
  setStatus(form, 'Отправляем…', 'loading');

  try {
    const res = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      // Ошибка: бэк присылает JSON { tag, code, message }.
      let message = 'Не удалось отправить. Попробуйте позже.';
      try {
        const err = await res.json();
        if (err && err.message) message = err.message;
      } catch (_) { /* тело не JSON — оставляем дефолт */ }
      setStatus(form, message, 'error');
      return false;
    }

    form.reset();
    setStatus(form, 'Спасибо! Мы свяжемся с вами.', 'success');
    return true;
  } catch (_) {
    setStatus(form, 'Ошибка сети. Проверьте подключение и попробуйте снова.', 'error');
    return false;
  } finally {
    if (btn) btn.disabled = false;
  }
}

export function initDemoModal() {
  if (!document.getElementById('demoModal')) {
    document.body.insertAdjacentHTML('beforeend', MODAL_HTML);
  }
  const modal = document.getElementById('demoModal');
  if (!modal) return;

  const modalForm = modal.querySelector('#demoForm');

  const open = () => {
    clearStatus(modalForm); // сброс прошлого статуса при повторном открытии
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

  // Сабмит модалки — закрываем только при успехе (при ошибке оставляем открытой).
  modalForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const ok = await submitLead(modalForm);
    if (ok) setTimeout(close, 1800);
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
