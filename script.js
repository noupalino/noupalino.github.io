(function () {
  "use strict";

  const newsItems = [
    {
      id: 1,
      category: "admin",
      tag: "Объявление",
      date: "8 апреля 2026",
      title: "Приём документов на заочное отделение продлён до 15 апреля",
      excerpt:
        "Студенты, планирующие перевод или поступление на заочную форму, могут подать пакет документов в учебном отделе.",
      image: "https://picsum.photos/id/3/900/500",
      imageAlt: "Документы и работа с заявлениями",
      content: [
        "Учебный отдел продлевает приём заявлений на заочную форму обучения до 15 апреля включительно. Пакет документов стандартный: заявление по форме колледжа, копии паспорта и предыдущего диплома или аттестата.",
        "Очередность рассмотрения сохраняется по дате подачи. После 15 апреля заявления принимаются только при наличии свободных мест — уточняйте у специалистов приёмной по телефону или на консультации.",
      ],
    },
    {
      id: 2,
      category: "events",
      tag: "Событие",
      date: "5 апреля 2026",
      title: "День открытых дверей: экскурсия по мастерским",
      excerpt:
        "12 апреля в 11:00 — презентация специальностей, встреча с преподавателями и демонстрация оборудования.",
      image: "https://picsum.photos/id/24/900/500",
      imageAlt: "Студенты в аудитории колледжа",
      content: [
        "Приглашаем абитуриентов и родителей 12 апреля в 11:00 в главный корпус. Программа: презентация направлений, экскурсия по фотостудии, лаборатории сетей и макетной мастерской.",
        "Регистрация по ссылке в новости или по телефону приёмной. Вход свободный, просьба прийти за 15 минут до начала для оформления бейджа на проходной.",
      ],
    },
    {
      id: 3,
      category: "study",
      tag: "Учёба",
      date: "3 апреля 2026",
      title: "Начало промежуточной аттестации",
      excerpt:
        "Расписание зачётов опубликовано в личном кабинете. Вопросы к экзаменам — на страницах кафедр.",
      image: "https://picsum.photos/id/28/900/500",
      imageAlt: "Академическая шапочка — символ учёбы",
      content: [
        "С 7 апреля стартует промежуточная аттестация. Полное расписание и списки допуска размещены в электронном дневнике.",
        "Студентам с уважительными причинами необходимо подать заявление в деканат не позднее чем за три дня до формы контроля. Вопросы к экзаменам согласованы с заведующими циклами и выложены на внутреннем портале.",
      ],
    },
    {
      id: 4,
      category: "events",
      tag: "Событие",
      date: "28 марта 2026",
      title: "Хакатон «Код города» — регистрация команд",
      excerpt:
        "Соревнование для групп 2–3 курсов по направлению «Информационные системы». Призы от партнёров колледжа.",
      image: "https://picsum.photos/id/60/900/500",
      imageAlt: "Программирование и код на экране",
      content: [
        "Регистрация команд до 10 апреля. Формат — 24 часа непрерывной разработки прототипа цифрового сервиса для городской среды. Жюри: представители IT-партнёров и преподаватели кафедры.",
        "Состав команды 3–5 человек, минимум один участник — 2 курс или старше. Питание и площадка предоставляются организаторами. Победители получат приглашения на стажировку.",
      ],
    },
    {
      id: 5,
      category: "study",
      tag: "Учёба",
      date: "25 марта 2026",
      title: "Библиотека: продлённый доступ к электронным ресурсам",
      excerpt:
        "До конца семестра доступны учебники и журналы через корпоративный портал без ограничения по трафику.",
      image: "https://picsum.photos/id/20/900/500",
      imageAlt: "Читальный зал библиотеки",
      content: [
        "Издательские пакеты и научные базы открыты для всех обучающихся до 30 июня. Логин — корпоративная почта, пароль тот же, что для Wi-Fi кампуса.",
        "При технических сбоях обращайтесь в чат библиотеки на портале или на стойку выдачи в корпусе А.",
      ],
    },
    {
      id: 6,
      category: "admin",
      tag: "Объявление",
      date: "20 марта 2026",
      title: "Изменение расписания автобуса до кампуса",
      excerpt:
        "Маршрут № 42: вечерние рейсы сдвинуты на 10 минут. Актуальное расписание на стенде у проходной.",
      image: "https://picsum.photos/id/1071/900/500",
      imageAlt: "Автобус городского маршрута",
      content: [
        "С 21 марта вечерние отправления от остановки «Колледж» в 17:40, 18:20 и 19:05 переносятся на +10 минут по просьбе перевозчика.",
        "Утренние интервалы без изменений. Распечатка у дежурного проходной и в телеграм-канале студсовета.",
      ],
    },
    {
      id: 7,
      category: "sport",
      tag: "Спорт",
      date: "18 марта 2026",
      title: "Чемпионат колледжа по волейболу — финал 22 марта",
      excerpt:
        "Сборные факультетов выходят на площадку спорткомплекса «Олимп». Начало в 14:00, вход для зрителей бесплатный.",
      image: "https://picsum.photos/id/39/900/500",
      imageAlt: "Волейбольный мяч на площадке",
      content: [
        "В финале встречаются сборные IT-факультета и экономического отделения. Призы от спортивного клуба и партнёров.",
        "Болельщикам рекомендуем занять места к 13:45. Форма обуви — сменная, для выхода на трибуны — чистая подошва.",
      ],
    },
    {
      id: 8,
      category: "events",
      tag: "Событие",
      date: "15 марта 2026",
      title: "Неделя карьеры: ярмарка вакансий и мастер-классы HR",
      excerpt:
        "Работодатели проведут короткие собеседования и разберут реальные кейсы резюме студентов 3–4 курсов.",
      image: "https://picsum.photos/id/180/900/500",
      imageAlt: "Командная работа и карьера",
      content: [
        "С 24 по 28 марта в актовом зале — стенды компаний-партнёров, экспресс-ревью портфолио для дизайнеров и тестовые задания для программистов.",
        "Регистрация на слоты 15 минут через центр карьеры. Участие засчитывается как внеаудиторная активность по согласованию с куратором.",
      ],
    },
    {
      id: 9,
      category: "study",
      tag: "Учёба",
      date: "10 марта 2026",
      title: "Летняя практика: списки предприятий на согласовании",
      excerpt:
        "До 1 апреля необходимо выбрать базу практики в личном кабинете или подать заявку на индивидуальное согласование.",
      image: "https://picsum.photos/id/431/900/500",
      imageAlt: "Рукопожатие — сотрудничество и практика",
      content: [
        "Кураторы практики обновили перечень организаций с заключёнными договорами. Если вашего работодателя нет в списке, принесите контакты в деканат для проверки юридической службой.",
        "Индивидуальные договоры согласовываются до 15 апреля. Без подписанного договора зачёт практики невозможен.",
      ],
    },
    {
      id: 10,
      category: "admin",
      tag: "Объявление",
      date: "5 марта 2026",
      title: "Технические работы на портале в ночь на 8 марта",
      excerpt:
        "С 01:00 до 06:00 возможны перебои в работе личного кабинета и электронного дневника.",
      image: "https://picsum.photos/id/119/900/500",
      imageAlt: "Серверное оборудование и сети",
      content: [
        "Плановое обновление серверов. В указанный интервал вход в личный кабинет может быть недоступен.",
        "Срочные справки в эту ночь оформляются через дежурного администратора по телефону учебного отдела (автоответчик даст номер).",
      ],
    },
    {
      id: 11,
      category: "sport",
      tag: "Спорт",
      date: "1 марта 2026",
      title: "Секция лёгкой атлетики набирает новичков",
      excerpt:
        "Тренировки по вторникам и четвергам в 17:30. Запись у председателя спортклуба в корпусе Б.",
      image: "https://picsum.photos/id/622/900/500",
      imageAlt: "Беговая дорожка и спортзал",
      content: [
        "Подойдёт для любого уровня подготовки. Первая тренировка — пробная, медсправка для постоянных занятий обязательна.",
        "Участники секции представляют колледж на городских стартах весной.",
      ],
    },
    {
      id: 12,
      category: "events",
      tag: "Событие",
      date: "25 февраля 2026",
      title: "Выставка дипломных проектов дизайнеров",
      excerpt:
        "Галерея в холле корпуса Б с 3 по 14 марта. Голосование посетителей за зрительские симпатии.",
      image: "https://picsum.photos/id/145/900/500",
      imageAlt: "Картины и экспозиция в галерее",
      content: [
        "Экспозиция включает графику, айдентику, моушн и 3D-работы выпускников и студентов 4 курса.",
        "Открытие 3 марта в 16:00. Приглашены работодатели и выпускники прошлых лет.",
      ],
    },
  ];

  const schedules = {
    "ПИ-1-23": {
      odd: [
        ["9:00–10:30", "Основы алгоритмизации · пр. · 201", "История · лек. · 305", "", "Базы данных · лаб. · 412", ""],
        ["10:40–12:10", "Математика · пр. · 108", "Английский · пр. · 214", "Физкультура", "Веб-технологии · лаб. · 412", "Экономика · лек. · 305"],
        ["12:20–13:50", "ОС и среды · лек. · 201", "", "Сети · лаб. · 412", "", "Право · сем. · 108"],
        ["14:00–15:30", "", "ОС и среды · лаб. · 301", "", "Проектный практикум · 412", ""],
      ],
      even: [
        ["9:00–10:30", "Программирование · лаб. · 412", "История · сем. · 305", "", "Базы данных · лек. · 201", ""],
        ["10:40–12:10", "Математика · лек. · 108", "Английский · пр. · 214", "Физкультура", "Веб-технологии · лек. · 201", "Экономика · пр. · 305"],
        ["12:20–13:50", "ОС и среды · пр. · 201", "", "Сети · лек. · 201", "", "Право · лек. · 108"],
        ["14:00–15:30", "", "Программирование · лаб. · 412", "", "Проектный практикум · 412", ""],
      ],
    },
    "ПИ-1-20": {
      odd: [
        ["9:00–10:30", "Администрирование · лек. · 412", "Безопасность · пр. · 201", "", "DevOps · лаб. · 412", ""],
        ["10:40–12:10", "Проектирование ИС · пр. · 201", "Английский · пр. · 214", "Физкультура", "Мобильная разработка · лаб. · 412", "Право · лек. · 108"],
        ["12:20–13:50", "Сети · лаб. · 301", "", "Базы данных · пр. · 412", "", "Экономика · сем. · 305"],
        ["14:00–15:30", "", "Технология разработки · лаб. · 412", "", "Практикум · 412", ""],
      ],
      even: [
        ["9:00–10:30", "Администрирование · лаб. · 412", "Безопасность · лек. · 201", "", "DevOps · лек. · 201", ""],
        ["10:40–12:10", "Проектирование ИС · лек. · 201", "Английский · пр. · 214", "Физкультура", "Мобильная разработка · пр. · 412", "Право · сем. · 108"],
        ["12:20–13:50", "Сети · лек. · 201", "", "Базы данных · лаб. · 412", "", "Экономика · пр. · 305"],
        ["14:00–15:30", "", "Технология разработки · лек. · 201", "", "Практикум · 412", ""],
      ],
    },
    "Дизайн-22": {
      odd: [
        ["9:00–10:30", "Рисунок · пр. · М1", "Композиция · лек. · М2", "", "Цветоведение · пр. · М1", ""],
        ["10:40–12:10", "История искусств · лек. · 401", "Композиция · пр. · М2", "Физкультура", "Графический дизайн · лаб. · 502", "Типографика · пр. · 502"],
        ["12:20–13:50", "", "История искусств · сем. · 401", "Академический рисунок · М1", "", "Психология · лек. · 305"],
        ["14:00–15:30", "Информатика · лаб. · 310", "", "", "3D-моделирование · лаб. · 502", ""],
      ],
      even: [
        ["9:00–10:30", "Рисунок · пр. · М1", "Композиция · пр. · М2", "", "Цветоведение · лек. · 401", ""],
        ["10:40–12:10", "История искусств · сем. · 401", "Проектирование · лек. · М2", "Физкультура", "Графический дизайн · пр. · 502", "Типографика · лаб. · 502"],
        ["12:20–13:50", "", "Информатика · лек. · 310", "Академический рисунок · М1", "", "Психология · сем. · 305"],
        ["14:00–15:30", "Материаловедение · 401", "", "", "3D-моделирование · пр. · 502", ""],
      ],
    },
    "Экономика-31": {
      odd: [
        ["9:00–10:30", "Бухучёт · лек. · 204", "Статистика · пр. · 206", "", "Налоги · лек. · 204", ""],
        ["10:40–12:10", "Финансы · пр. · 206", "Менеджмент · лек. · 305", "Физкультура", "Документоведение · лаб. · 102", "Право · лек. · 108"],
        ["12:20–13:50", "Бухучёт · пр. · 204", "", "Статистика · лек. · 206", "", "Иностранный · пр. · 214"],
        ["14:00–15:30", "", "Финансы · сем. · 206", "", "Налоги · пр. · 204", ""],
      ],
      even: [
        ["9:00–10:30", "Бухучёт · пр. · 204", "Статистика · лек. · 206", "", "Налоги · пр. · 204", ""],
        ["10:40–12:10", "Финансы · лек. · 206", "Менеджмент · пр. · 305", "Физкультура", "Документоведение · пр. · 102", "Право · сем. · 108"],
        ["12:20–13:50", "Бухучёт · лаб. · 204", "", "Статистика · пр. · 206", "", "Иностранный · пр. · 214"],
        ["14:00–15:30", "", "Финансы · пр. · 206", "", "Налоги · сем. · 204", ""],
      ],
    },
    "Туризм-21": {
      odd: [
        ["9:00–10:30", "География туризма · лек. · 401", "Иностранный · пр. · 214", "", "Технология туруслуг · пр. · 305", ""],
        ["10:40–12:10", "История · пр. · 108", "Иностранный · пр. · 214", "Физкультура", "Экскурсионное дело · лаб. · 102", "Этика сервиса · лек. · 305"],
        ["12:20–13:50", "Страноведение · сем. · 401", "", "Менеджмент в туризме · лек. · 305", "", "Право · пр. · 108"],
        ["14:00–15:30", "", "Культурология · 401", "", "Практикум по маршрутам · 102", ""],
      ],
      even: [
        ["9:00–10:30", "География туризма · пр. · 401", "Иностранный · пр. · 214", "", "Технология туруслуг · лек. · 305", ""],
        ["10:40–12:10", "История · лек. · 108", "Иностранный · пр. · 214", "Физкультура", "Экскурсионное дело · пр. · 102", "Этика сервиса · сем. · 305"],
        ["12:20–13:50", "Страноведение · лек. · 401", "", "Менеджмент в туризме · пр. · 305", "", "Право · лек. · 108"],
        ["14:00–15:30", "", "Культурология · сем. · 401", "", "Практикум по маршрутам · 102", ""],
      ],
    },
  };

  function parseLesson(cell) {
    if (!cell || !cell.trim()) return { title: "", meta: "" };
    const parts = cell.split(" · ");
    if (parts.length >= 2) {
      const title = parts[0].trim();
      const meta = parts.slice(1).join(" · ").trim();
      return { title, meta };
    }
    return { title: cell.trim(), meta: "" };
  }

  function getNewsById(id) {
    return newsItems.find((n) => String(n.id) === String(id));
  }

  function buildNewsCard(item, mode) {
    const card = document.createElement("article");
    card.className = "news-card";
    card.dataset.category = item.category;

    if (item.image) {
      const photoWrap = document.createElement("div");
      photoWrap.className = "news-card-photo";
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.imageAlt || "";
      img.loading = "lazy";
      img.width = 640;
      img.height = 400;
      photoWrap.appendChild(img);
      card.appendChild(photoWrap);
    }

    const top = document.createElement("div");
    top.className = "news-card-top";
    const date = document.createElement("span");
    date.className = "news-date";
    date.textContent = item.date;
    const tag = document.createElement("span");
    tag.className = "news-tag";
    tag.textContent = item.tag;
    top.append(date, tag);

    const h3 = document.createElement("h3");
    h3.textContent = item.title;

    const p = document.createElement("p");
    p.textContent = item.excerpt;

    card.append(top, h3, p);

    if (mode === "preview") {
      const link = document.createElement("a");
      link.className = "news-card-link";
      link.href = "news.html#article-" + item.id;
      link.textContent = "Читать";
      card.appendChild(link);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "news-card-link news-open";
      btn.dataset.newsId = String(item.id);
      btn.textContent = "Подробнее";
      card.appendChild(btn);
    }

    return card;
  }

  function renderNewsPreview() {
    const grid = document.getElementById("news-preview-grid");
    if (!grid) return;
    grid.innerHTML = "";
    newsItems.slice(0, 3).forEach((item) => {
      grid.appendChild(buildNewsCard(item, "preview"));
    });
  }

  function renderNewsFull(filter) {
    const grid = document.getElementById("news-full-grid");
    if (!grid) return;
    grid.innerHTML = "";
    const items =
      filter === "all" ? newsItems : newsItems.filter((n) => n.category === filter);
    items.forEach((item) => {
      grid.appendChild(buildNewsCard(item, "full"));
    });
  }

  function openNewsModal(id) {
    const item = getNewsById(id);
    const overlay = document.getElementById("news-modal");
    const titleEl = document.getElementById("news-modal-title");
    const metaEl = document.getElementById("news-modal-meta");
    const bodyEl = document.getElementById("news-modal-body");
    if (!item || !overlay || !titleEl || !metaEl || !bodyEl) return;

    titleEl.textContent = item.title;
    metaEl.textContent = item.date + " · " + item.tag;

    const media = document.getElementById("news-modal-media");
    const mediaImg = document.getElementById("news-modal-image");
    if (media && mediaImg) {
      if (item.image) {
        mediaImg.src = item.image;
        mediaImg.alt = item.imageAlt || "";
        media.classList.add("is-visible");
      } else {
        media.classList.remove("is-visible");
        mediaImg.removeAttribute("src");
        mediaImg.alt = "";
      }
    }

    bodyEl.innerHTML = "";
    const lead = document.createElement("p");
    lead.textContent = item.excerpt;
    bodyEl.appendChild(lead);
    (item.content || []).forEach((para) => {
      const p = document.createElement("p");
      p.textContent = para;
      bodyEl.appendChild(p);
    });

    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("news-modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeNewsModal() {
    const overlay = document.getElementById("news-modal");
    if (overlay) overlay.classList.remove("is-open");
    document.body.style.overflow = "";
    const media = document.getElementById("news-modal-media");
    const mediaImg = document.getElementById("news-modal-image");
    if (media && mediaImg) {
      media.classList.remove("is-visible");
      mediaImg.removeAttribute("src");
      mediaImg.alt = "";
    }
  }

  function initNewsPage() {
    const grid = document.getElementById("news-full-grid");
    if (!grid) return;

    const buttons = document.querySelectorAll(".news-filters .filter-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = btn.dataset.filter || "all";
        buttons.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        renderNewsFull(f);
      });
    });

    renderNewsFull("all");

    grid.addEventListener("click", (e) => {
      const t = e.target.closest(".news-open");
      if (!t || !t.dataset.newsId) return;
      openNewsModal(t.dataset.newsId);
    });

    const overlay = document.getElementById("news-modal");
    const closeBtn = document.getElementById("news-modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeNewsModal);
    if (overlay) {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeNewsModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNewsModal();
    });

    function tryHash() {
      const m = /^#article-(\d+)$/.exec(window.location.hash || "");
      if (m) openNewsModal(m[1]);
    }
    tryHash();
    window.addEventListener("hashchange", tryHash);
  }

  function renderSchedule() {
    const groupSelect = document.getElementById("group-select");
    const body = document.getElementById("schedule-body");
    const note = document.getElementById("schedule-note");
    if (!groupSelect || !body) return;

    const weekEven = document.querySelector('.week-btn[data-week="even"]');
    const isEven = weekEven && weekEven.classList.contains("is-active");
    const weekKey = isEven ? "even" : "odd";

    const group = groupSelect.value;
    const data = schedules[group];
    if (!data) {
      body.innerHTML = "";
      if (note) note.textContent = "";
      return;
    }

    const rows = data[weekKey];
    body.innerHTML = "";
    rows.forEach((row) => {
      const tr = document.createElement("tr");
      const timeTh = document.createElement("th");
      timeTh.scope = "row";
      timeTh.textContent = row[0];
      tr.appendChild(timeTh);
      for (let i = 1; i <= 5; i++) {
        const td = document.createElement("td");
        const { title, meta } = parseLesson(row[i] || "");
        if (title) {
          const span = document.createElement("span");
          span.className = "lesson";
          span.textContent = title;
          td.appendChild(span);
          if (meta) {
            const m = document.createElement("span");
            m.className = "lesson-meta";
            m.textContent = meta;
            td.appendChild(m);
          }
        }
        tr.appendChild(td);
      }
      body.appendChild(tr);
    });

    if (note) {
      note.textContent =
        "Группа " +
        group +
        ", " +
        (weekKey === "odd" ? "нечётная" : "чётная") +
        " неделя. Изменения уточняйте у старосты или в деканате.";
    }
  }

  function initSchedule() {
    const groupSelect = document.getElementById("group-select");
    if (!groupSelect) return;
    groupSelect.innerHTML = "";
    Object.keys(schedules).forEach((name) => {
      const opt = document.createElement("option");
      opt.value = name;
      opt.textContent = name;
      groupSelect.appendChild(opt);
    });
    groupSelect.addEventListener("change", renderSchedule);
    document.querySelectorAll(".week-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".week-btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        renderSchedule();
      });
    });
    renderSchedule();
  }

  function initNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", !open);
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
    });
  }

  function initFAQ() {
    const list = document.getElementById("faq-list");
    if (!list) return;
    list.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const open = item && item.classList.contains("is-open");
        list.querySelectorAll(".faq-item").forEach((el) => {
          el.classList.remove("is-open");
          el.querySelector(".faq-q")?.setAttribute("aria-expanded", "false");
        });
        if (item && !open) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  renderNewsPreview();
  initNewsPage();
  initSchedule();
  initNav();
  initFAQ();
})();
