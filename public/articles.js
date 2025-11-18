async function loadArticles(categoryId = null, searchQuery = null, sortByCreatedAt = false) {
  try {
    let url;
    if (categoryId && categoryId !== "all") {
      url = `/articles/get_articles_by_category?category_id=${categoryId}`;
    }else if(searchQuery){
      url = `/articles/search?query=${encodeURIComponent(searchQuery)}`;
    }else if(sortByCreatedAt){
      url = `/articles/sort`;
    } else {
      url = "/articles";
    }
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch articles");
    const articles = await response.json();
    console.log("Articles:", articles);
    const articlesList = document.getElementById("articles-list");
    articlesList.innerHTML = "";
    articles.forEach((article) => {
      const li = document.createElement("li");
      li.textContent = article.title;

      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.style.marginLeft = "10px";
      editBtn.onclick = function () {
        document.getElementById("article-modal").style.display = "block";
        document.getElementById("article-title").value = article.title;
        document.getElementById("article-content").value = article.content;
        console.log("Article :", article);
        // Load categories and set selected value after options are loaded
        let firstCategoryId =
          article.categories && article.categories.length > 0
            ? article.categories[0].id
            : "";
        loadCategories().then((categories) => {
          const select = document.getElementById("article-category");
          select.innerHTML = "";
          categories.forEach((category) => {
            const option = document.createElement("option");
            option.value = category.id;
            option.textContent = category.name;
            if (category.id === firstCategoryId) {
              option.selected = true;
            }
            select.appendChild(option);
          });
        });
        const form = document.getElementById("article-form");
        form.onsubmit = async function (e) {
          e.preventDefault();
          const newTitle = document.getElementById("article-title").value;
          const newContent = document.getElementById("article-content").value;
          const newCategoryId =
            document.getElementById("article-category").value;
          try {
            await updateArticles(
              article.id,
              newTitle,
              newContent,
              newCategoryId
            );
            document.getElementById("article-modal").style.display = "none";
            loadArticles();
          } catch (error) {
            console.error(error);
          }
        };
      };
      li.appendChild(editBtn);

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.style.marginLeft = "5px";
      deleteBtn.onclick = function () {
        document.getElementById("delete-dialog").style.display = 'block';
        document.getElementById("confirm-delete-btn").onclick = async function () {
          try {
            await deleteArticles(article.id);
            document.getElementById("delete-dialog").style.display = 'none';
          } catch (error) {
            console.error(error);
          }
        };
        document.getElementById("cancel-delete-btn").onclick = function () {
          document.getElementById("delete-dialog").style.display = 'none';
        };
      };
      li.appendChild(deleteBtn);

      articlesList.appendChild(li);
    });
  } catch (error) {
    console.error(error);
  }
}

document.getElementById("close-delete-dialog").onclick = function () {
  document.getElementById("delete-dialog").style.display = 'none';
};

async function createArticles(title, content, categoryId) {
  const response = await fetch("/articles", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, content, category_ids: [categoryId] }),
  });
  if (!response.ok) throw new Error("Failed to create article");
  return await response.json();
}

async function updateArticles(id, title, content, categoryId) {
  const response = await fetch(`/articles/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, content, category_ids: [categoryId] }),
  });
  if (!response.ok) throw new Error("Failed to update article");
  return await response.json();
}

async function deleteArticles(id) {
  const response = await fetch(`/articles/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete article");
  loadArticles();
}

document.getElementById("add-article-btn").onclick = function () {
  const modal = document.getElementById("article-modal");
  modal.style.display = "block";
  document.getElementById("article-title").value = "";
  document.getElementById("article-content").value = "";
  document.getElementById("article-category").value = "";
  // Load categories into the select dropdown
  loadCategories().then((categories) => {
    const select = document.getElementById("article-category");
    select.innerHTML = "";
    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category.id;
      option.textContent = category.name;
      select.appendChild(option);
    });
  });
  const form = document.getElementById("article-form");
  form.onsubmit = async function (e) {
    e.preventDefault();
    const title = document.getElementById("article-title").value;
    const content = document.getElementById("article-content").value;
    const categoryId = document.getElementById("article-category").value;
    try {
      await createArticles(title, content, categoryId);
      document.getElementById("article-modal").style.display = "none";
      loadArticles();
    } catch (error) {
      console.error(error);
    }
  };
};

document.getElementById("close-modal").onclick = function () {
  document.getElementById("article-modal").style.display = "none";
};

async function loadCategories() {
  try {
    const response = await fetch("/categories");
    if (!response.ok) throw new Error("Failed to fetch categories");
    const categories = await response.json();
    return categories;
  } catch (error) {
    console.error(error);
  }
}
async function filterArticles() {
  const query = document.getElementById("search-bar").value.toLowerCase();
  try {
    const response = await fetch(`/articles/search?query=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error("Failed to fetch articles");
    const articles = await response.json();
    return articles;
  } catch (error) {
    console.error(error);
  }
}
async function sortArticles () {
  try {
    const response = await fetch("/articles/sort");
    if (!response.ok) throw new Error("Failed to fetch sorted articles");
    const articles = await response.json();
    return articles;
  } catch (error) {
    console.error(error);
  }
};

document.getElementById("sort-article").onclick = function () { 
  sortArticles();
  loadArticles(null, null, true);
}

document.getElementById("search-bar").onkeyup = function () {
  filterArticles();
  loadArticles(null, document.getElementById("search-bar").value);
};

window.onload = function () {
  loadCategories();
  loadArticles();
};
