/* =========================================================
   Роман Ли // WEB — взаимодействия (Vanilla JS)
   ========================================================= */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* =======================================================
     Header + mobile navigation
  ======================================================= */
  const header = $("#header");
  const burger = $("#burger");
  const nav = $("#nav");

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 16);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const closeMenu = () => {
    nav.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  };
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  $$(".nav__link").forEach((l) => l.addEventListener("click", closeMenu));

  /* =======================================================
     Scroll reveal
  ======================================================= */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* =======================================================
     Modal system
  ======================================================= */
  let lastFocused = null;

  function openModal(el) {
    if (!el) return;
    lastFocused = document.activeElement;
    el.hidden = false;
    document.body.classList.add("no-scroll");
    const f = el.querySelector("input, select, textarea, button");
    if (f) setTimeout(() => f.focus(), 60);
  }
  function closeModal(el) {
    if (!el) return;
    el.hidden = true;
    if (!$$(".modal:not([hidden])").length) document.body.classList.remove("no-scroll");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  const closeAll = () => $$(".modal:not([hidden])").forEach(closeModal);
  $$("[data-modal-close]").forEach((b) =>
    b.addEventListener("click", () => closeModal(b.closest(".modal")))
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAll();
      closeMenu();
    }
  });

  /* =======================================================
     Toast
  ======================================================= */
  const toast = $("#toast");
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add("is-visible"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => (toast.hidden = true), 500);
    }, 3200);
  }

  /* =======================================================
     Portfolio data
  ======================================================= */
  const projects = {
    apex: {
      cat: "Авто и услуги",
      title: "Студия автодетейлинга «APEX DETAILING»",
      lead: "Тёмный премиум-лендинг для студии детейлинга в Туле: акцент на статусе и доверии, интерактивный расчёт и понятная запись.",
      tech: [
        "Semantic HTML5, CSS Grid и Flexbox, Vanilla JS без библиотек",
        "Glassmorphism-хедер и плавные cubic-bezier анимации",
        "Интерактивный калькулятор стоимости по классу авто",
        "Яндекс.Карта, формы с маской телефона и согласием 152-ФЗ",
      ],
      conv: [
        "6 карточек услуг с прозрачным прайсом",
        "Портфолио из 3 кейсов с детальными модалками",
        "Ключевые метрики студии на первом экране",
        "Cookie-бар и юридическая оговорка (ст. 437 ГК РФ)",
      ],
      url: "https://ylorid2007-cyber.github.io/apex-detailing/",
    },
    aura: {
      cat: "Бьюти и здоровье",
      title: "Студия косметологии и маникюра «AURA»",
      lead: "Светлый минималистичный сайт бутика красоты: мягкие формы, интерактивный прайс и удобная запись услуги в пару кликов.",
      tech: [
        "Арочные рамки изображений и «тихая роскошь» в типографике",
        "Vanilla JS: мульти-выбор услуг через Map-состояние",
        "Плавающая панель-корзина записи с суммой и временем",
        "Модальное окно записи с чипсами выбранных услуг",
      ],
      conv: [
        "Прайс от 11 позиций с фильтром по категориям",
        "Карточки мастеров и блок отзывов",
        "Подарочный баннер и понятный первый экран",
        "Формы с чекбоксом 152-ФЗ и политикой",
      ],
      url: "https://ylorid2007-cyber.github.io/aura-beauty/",
    },
    stroygrad: {
      cat: "Ремонт и стройка",
      title: "Ремонт квартир «СТРОЙГРАД»",
      lead: "Строгий деловой лендинг строительной компании: структурная сетка, инженерное доверие и главный инструмент — онлайн-квиз смет.",
      tech: [
        "Модульная Swiss-сетка и моноширинные цифры",
        "Vanilla JS: 3-шаговый квиз-калькулятор сметы",
        "Ползунок площади 30–150 м² с живым расчётом стоимости",
        "Тарифы с подсветкой, кейсы объектов и Яндекс.Карта",
      ],
      conv: [
        "Расчёт стоимости, срока и бонуса в реальном времени",
        "3 тарифа с чётким сравнением работ",
        "3 реализованных объекта с бюджетом и сроком",
        "Гарантии, cookie-бар и полный юридический футер",
      ],
      url: "https://ylorid2007-cyber.github.io/stroygrad/",
    },
  };

  const modalProject = $("#modalProject");
  function openProject(key) {
    const p = projects[key];
    if (!p) return;
    $("#projectCat").textContent = p.cat;
    $("#projectTitle").textContent = p.title;
    $("#projectLead").textContent = p.lead;
    $("#projectTech").innerHTML = p.tech.map((t) => "<li>" + t + "</li>").join("");
    $("#projectConv").innerHTML = p.conv.map((t) => "<li>" + t + "</li>").join("");
    $("#projectLink").href = p.url;
    openModal(modalProject);
  }

  /* =======================================================
     Legal documents
  ======================================================= */
  const legal = {
    policy: {
      title: "Политика конфиденциальности",
      body:
        "<p>Настоящая Политика составлена в соответствии с Федеральным законом № 152-ФЗ от 27.07.2006 «О персональных данных» и определяет порядок обработки персональных данных.</p>" +
        "<h4>1. Оператор</h4><p>Оператор — Роман Ли, плательщик налога на профессиональный доход (самозанятый), ИНН 712809994203.</p>" +
        "<h4>2. Состав данных</h4><p>Имя, контактный телефон или Telegram, выбранный тариф и описание задачи, указанные вами в форме сайта.</p>" +
        "<h4>3. Цели обработки</h4><p>Ответ на обращение, расчёт стоимости, согласование сроков и заключение договорённости об оказании услуг.</p>" +
        "<h4>4. Правовое основание</h4><p>Ваше согласие, выраженное путём проставления отметки в поле формы обратной связи.</p>" +
        "<h4>5. Права субъекта</h4><p>Вы вправе в любой момент отозвать согласие и запросить уточнение, блокирование или уничтожение своих данных, написав мне в Telegram.</p>",
    },
  };

  const modalLegal = $("#modalLegal");
  function openLegal(key) {
    const d = legal[key];
    if (!d) return;
    $("#legalTitle").textContent = d.title;
    $("#legalBody").innerHTML = d.body;
    openModal(modalLegal);
  }

  // unified trigger: projects or legal docs
  $$("[data-modal-open]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const key = el.dataset.modalOpen;
      if (projects[key]) openProject(key);
      else openLegal(key);
    });
  });

  /* =======================================================
     Portfolio filter
  ======================================================= */
  const cardsWrap = $(".cards");
  const filterBtns = $$(".filter__btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      const f = btn.dataset.filter;
      let visible = 0;
      $$(".pcard").forEach((card) => {
        const show = f === "all" || card.dataset.cat === f;
        card.classList.toggle("is-hidden", !show);
        if (show) visible += 1;
      });
      cardsWrap.classList.toggle("single", visible === 1);
    });
  });

  /* =======================================================
     Validation helpers
  ======================================================= */
  const validPhone = (v) => v.replace(/\D/g, "").length >= 11;
  const validContact = (v) => {
    const t = v.trim();
    return validPhone(t) || /^@?[a-zA-Z0-9_.]{3,}$/.test(t.replace(/\s/g, ""));
  };
  const markErr = (el, bad) => el.closest(".field").classList.toggle("is-error", bad);

  /* =======================================================
     Tariff pre-select
  ======================================================= */
  const taskSelect = $("#fTask");
  $$("[data-tariff]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (taskSelect) taskSelect.value = btn.dataset.tariff;
      document.getElementById("contacts").scrollIntoView({ behavior: "smooth" });
      showToast("Тариф «" + btn.dataset.tariff + "» выбран — заполните форму ниже");
    });
  });

  /* =======================================================
     Telegram Bot API — отправка заявок
     ВНИМАНИЕ: замените значения ниже на реальные данные бота:
       BOT_TOKEN — токен из @BotFather
       CHAT_ID   — ваш цифровой ID чата (узнать: @userinfobot)
  ======================================================= */
  const TG = {
    BOT_TOKEN: "9148669675:AAGTTP7c6HzWF3AThk8sFq9hu10F1sjdeJk",
    CHAT_ID: "1650210623",
  };

  // считаем конфиг заполненным, только если подставлены реальные значения
  const tgConfigured = () =>
    TG.BOT_TOKEN.indexOf("ВСТАВЬ") === -1 && TG.CHAT_ID.indexOf("ВСТАВЬ") === -1 &&
    TG.BOT_TOKEN.length > 20;

  const escapeHtml = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  async function sendToTelegram(p) {
    const text = [
      "📩 <b>Новая заявка с сайта «Роман Ли // WEB»</b>",
      "",
      "👤 <b>Имя:</b> " + escapeHtml(p.name),
      "📱 <b>Контакт:</b> " + escapeHtml(p.contact),
      "🎯 <b>Тариф / задача:</b> " + escapeHtml(p.task || "не выбран"),
      "📝 <b>Комментарий:</b> " + escapeHtml(p.description || "—"),
      "",
      "🕐 " + escapeHtml(p.time),
    ].join("\n");

    const res = await fetch("https://api.telegram.org/bot" + TG.BOT_TOKEN + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TG.CHAT_ID,
        text: text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.description || "Telegram API error");
    return data;
  }

  /* =======================================================
     Brief form
  ======================================================= */
  const form = $("#briefForm");
  const note = $("#formNote");
  const consent = $("#fConsent");

  if (consent) {
    consent.addEventListener("change", () => consent.closest(".consent").classList.remove("is-error"));
  }

  if (form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const btnLabel = submitBtn ? submitBtn.textContent : "";
    let sending = false;

    const showNote = (html, isError) => {
      note.innerHTML = html;
      note.classList.toggle("form__note--error", Boolean(isError));
      note.hidden = false;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (sending) return;

      let ok = true;
      const name = form.querySelector('input[name="name"]');
      if (!name.value.trim()) { markErr(name, true); ok = false; } else { markErr(name, false); }

      const contact = form.querySelector('input[name="contact"]');
      if (!validContact(contact.value)) { markErr(contact, true); ok = false; } else { markErr(contact, false); }

      if (!consent.checked) { consent.closest(".consent").classList.add("is-error"); ok = false; }
      if (!ok) { showToast("Проверьте имя, контакт и согласие на обработку данных"); return; }

      const desc = form.querySelector('textarea[name="description"]');
      const payload = {
        name: name.value.trim(),
        contact: contact.value.trim(),
        task: taskSelect ? taskSelect.value : "",
        description: desc ? desc.value.trim() : "",
        time: new Date().toLocaleString("ru-RU", {
          timeZone: "Europe/Moscow",
          day: "2-digit", month: "2-digit", year: "numeric",
          hour: "2-digit", minute: "2-digit",
        }),
      };

      // блокируем кнопку на время отправки, чтобы избежать дублей
      sending = true;
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Отправка..."; }
      note.hidden = true;

      try {
        if (!tgConfigured()) throw new Error("Telegram не настроен");
        await sendToTelegram(payload);

        showNote("Спасибо! Заявка отправлена — свяжусь с вами в течение 15 минут.", false);
        form.reset();
        showToast("Спасибо! Заявка отправлена — свяжусь с вами в течение 15 минут");
        setTimeout(() => { note.hidden = true; }, 8000);
      } catch (err) {
        showNote(
          'Не удалось отправить заявку 😔 Пожалуйста, напишите напрямую в Telegram ' +
          '<a href="https://t.me/Leemice" target="_blank" rel="noopener">@Leemice</a> — отвечу быстро.',
          true
        );
      } finally {
        sending = false;
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = btnLabel; }
      }
    });
  }

  /* =======================================================
     Cookie bar
  ======================================================= */
  const cookieBar = $("#cookieBar");
  const COOKIE_KEY = "roman_li_cookie_ok";
  let stored = false;
  try { stored = localStorage.getItem(COOKIE_KEY) === "1"; } catch (err) { stored = false; }
  if (!stored) setTimeout(() => cookieBar.classList.add("is-visible"), 1500);
  $("#cookieAccept").addEventListener("click", () => {
    cookieBar.classList.remove("is-visible");
    try { localStorage.setItem(COOKIE_KEY, "1"); } catch (err) {}
  });

  /* =======================================================
     Year
  ======================================================= */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
