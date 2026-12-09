// Создаёт элемент с классом и текстом
function createElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

// Форматирует дату из ISO в читаемый вид
function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

// Находит категорию по id
function getCategoryName(categoryId) {
  const category = categories.find(c => c.id === categoryId);
  return category ? category.name : "Без категории";
}




function renderArticleCard(article) {
  const card = document.createElement("article");
  card.className = "article-card";

  // Статус
  const status = createElement("span", `status status--${article.status}`);
  status.textContent =
    article.status === "published" ? "Опубликовано" :
    article.status === "draft" ? "Черновик" : "На модерации";

  // Категория
  const category = createElement("span", "article-card__category",
    getCategoryName(article.categoryId));

  // Заголовок
  const title = createElement("h3", "article-card__title", article.title);

  // Превью текста
  const content = createElement("p", "article-card__content",
    article.content);

  // Теги
  const tagsContainer = document.createElement("ul");
  tagsContainer.className = "article-card__tags";
  article.tags.forEach(tag => {
    const li = createElement("li", "article-card__tag", `#${tag}`);
    tagsContainer.appendChild(li);
  });

  // Автор
  const author = createElement("span", "article-card__author",
    article.author.name);

  // Дата
  const date = document.createElement("time");
  date.setAttribute("datetime", article.createdAt);
  date.className = "article-card__date";
  date.textContent = formatDate(article.createdAt);

  // Подвал карточки
  const footer = document.createElement("footer");
  footer.className = "article-card__footer";
  footer.appendChild(author);
  footer.appendChild(date);

  // Собираем карточку
  card.appendChild(status);
  card.appendChild(category);
  card.appendChild(title);
  card.appendChild(content);
  card.appendChild(tagsContainer);
  card.appendChild(footer);

  return card;
}




function renderAuthorRow(author) {
  const row = document.createElement("tr");

  // Имя + фамилия
  const name = createElement("td", "table__cell",
    `${author.firstName} ${author.lastName}`);

  // Email
  const email = createElement("td", "table__cell", author.email);

  // Роль
  const roleText =
    author.role === "editor" ? "Редактор" :
    author.role === "moderator" ? "Модератор" : "Автор";
  const role = createElement("td", "table__cell", roleText);

  // Количество статей
  const count = createElement("td", "table__cell",
    String(author.articles.length));

  // Дата регистрации
  const dateCell = document.createElement("td");
  dateCell.className = "table__cell";
  const time = document.createElement("time");
  time.setAttribute("datetime", author.createdAt);
  time.textContent = formatDate(author.createdAt);
  dateCell.appendChild(time);

  row.appendChild(name);
  row.appendChild(email);
  row.appendChild(role);
  row.appendChild(count);
  row.appendChild(dateCell);

  return row;
}




function renderModerationCard(article) {
  const card = document.createElement("article");
  card.className = "moderation-card";
  card.dataset.id = article.id;

  // Заголовок
  const title = createElement("h4", "moderation-card__title", article.title);

  // Автор
  const author = createElement("p", "moderation-card__author",
    `Автор: ${article.author.name}`);

  // Дата
  const date = document.createElement("time");
  date.setAttribute("datetime", article.createdAt);
  date.textContent = formatDate(article.createdAt);

  // Кнопки
  const btnApprove = createElement("button", "btn btn--success", "Одобрить");
  const btnReject = createElement("button", "btn btn--danger", "Отклонить");

  btnApprove.addEventListener("click", () => {
    article.status = "published";
    card.remove();
    updatePendingCount();
  });

  btnReject.addEventListener("click", () => {
    article.status = "draft";
    card.remove();
    updatePendingCount();
  });

  const actions = document.createElement("div");
  actions.className = "moderation-card__actions";
  actions.appendChild(btnApprove);
  actions.appendChild(btnReject);

  card.appendChild(title);
  card.appendChild(author);
  card.appendChild(date);
  card.appendChild(actions);

  return card;
}




function renderStats() {
  const list = document.getElementById("statsList");
  list.innerHTML = "";

  const total = articles.length;
  const published = articles.filter(a => a.status === "published").length;
  const draft = articles.filter(a => a.status === "draft").length;
  const pending = articles.filter(a => a.status === "pending").length;

  const stats = [
    { label: "Всего статей", value: total },
    { label: "Опубликовано", value: published },
    { label: "Черновики", value: draft },
    { label: "На модерации", value: pending },
    { label: "Авторов", value: authors.length },
    { label: "Категорий", value: categories.filter(c => c.isActive).length }
  ];

  stats.forEach(stat => {
    const li = document.createElement("li");
    li.className = "stats__item";

    const label = createElement("span", "stats__label", stat.label);
    const value = createElement("strong", "stats__value", String(stat.value));

    li.appendChild(label);
    li.appendChild(value);
    list.appendChild(li);
  });
}




function renderCategories() {
  const list = document.getElementById("categoriesList");
  list.innerHTML = "";

  categories
    .filter(c => c.isActive)
    .forEach(category => {
      const li = document.createElement("li");
      li.className = "categories-panel__item";

      const name = createElement("span", "categories-panel__name",
        category.name);
      const count = createElement("span", "categories-panel__count",
        String(category.articlesCount));

      li.appendChild(name);
      li.appendChild(count);
      list.appendChild(li);
    });
}




function updatePendingCount() {
  const pending = articles.filter(a => a.status === "pending").length;
  const badge = document.getElementById("pendingCount");
  badge.textContent = `${pending} ожидают`;
}