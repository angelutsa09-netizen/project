function renderArticles(arr) {
  const container = document.getElementById("articlesList");
  container.innerHTML = "";

  if (arr.length === 0) {
    const empty = createElement("p", "empty-message", "Статьи не найдены");
    container.appendChild(empty);
    return;
  }

  arr.forEach(article => {
    const card = renderArticleCard(article);
    container.appendChild(card);
  });
}





function renderAuthors() {
  const tbody = document.getElementById("authorsTable");
  tbody.innerHTML = "";

  authors.forEach(author => {
    const row = renderAuthorRow(author);
    tbody.appendChild(row);
  });
}





function renderModeration() {
  const container = document.getElementById("moderationList");
  container.innerHTML = "";

  const pending = articles.filter(a => a.status === "pending");

  if (pending.length === 0) {
    const empty = createElement("p", "empty-message",
      "Нет статей на модерации");
    container.appendChild(empty);
    return;
  }

  pending.forEach(article => {
    const card = renderModerationCard(article);
    container.appendChild(card);
  });
}




function applyFilters() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const status = document.getElementById("statusFilter").value;
  const categoryId = Number(document.getElementById("categoryFilter").value);
  const sort = document.getElementById("sortSelect").value;

  let result = [...articles];

  // Поиск по названию
  if (query) {
    result = result.filter(a =>
      a.title.toLowerCase().includes(query)
    );
  }

  // Фильтр по статусу
  if (status) {
    result = result.filter(a => a.status === status);
  }

  // Фильтр по категории
  if (categoryId) {
    result = result.filter(a => a.categoryId === categoryId);
  }

  // Сортировка
  if (sort === "date-desc") {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sort === "date-asc") {
    result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else if (sort === "title-asc") {
    result.sort((a, b) => a.title.localeCompare(b.title));
  }

  renderArticles(result);
}




function fillCategoryFilter() {
  const select = document.getElementById("categoryFilter");

  categories
    .filter(c => c.isActive)
    .forEach(category => {
      const option = document.createElement("option");
      option.value = category.id;
      option.textContent = category.name;
      select.appendChild(option);
    });
}




document.getElementById("searchInput")
  .addEventListener("input", applyFilters);

document.getElementById("statusFilter")
  .addEventListener("change", applyFilters);

document.getElementById("categoryFilter")
  .addEventListener("change", applyFilters);

document.getElementById("sortSelect")
  .addEventListener("change", applyFilters);




fillCategoryFilter();
renderArticles(articles);
renderAuthors();
renderModeration();
renderStats();
renderCategories();
updatePendingCount();

console.log("CMS загружена");
console.log(`Статей: ${articles.length}`);
console.log(`Авторов: ${authors.length}`);
console.log(`Категорий: ${categories.length}`);