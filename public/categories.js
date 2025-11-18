window.onload = function () {
  loadCategories();
};

async function loadCategories(searchQuery = null) {
  try {
    let url = "/categories";
    if (searchQuery) {
      url = `/categories/search?query=${encodeURIComponent(searchQuery)}`;
    }else{
      url = `/categories`;
    }
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch categories");
    const categories = await response.json();
    console.log(categories);
    const categoriesList = document.getElementById("categories-list");
    if (categoriesList) {
      categoriesList.innerHTML = "";
      categories.forEach((category) => {
        // List view
        const li = document.createElement("li");
        li.textContent = category.name;
        editbtn = document.createElement("button");
        editbtn.textContent = "Edit";
        editbtn.style.marginLeft = "10px";
        editbtn.onclick = function () {
          modal = document.getElementById("category-modal");
          modal.style.display = "block";
          document.getElementById("category-name").value = category.name;
          const form = document.getElementById("category-form");
          form.onsubmit = async function (e) {
            e.preventDefault();
            const newName = document.getElementById("category-name").value;
            try {
              const res = await fetch(`/categories/${category.id}`, {
                method: "PUT",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ name: newName }),
              });
              if (!res.ok) throw new Error("Failed to update category");
              document.getElementById("category-modal").style.display = "none";
              loadCategories();
            } catch (error) {
              console.error(error);
            }
          };
        };
        li.appendChild(editbtn);
        deletebtn = document.createElement("button");
        deletebtn.textContent = "Delete";
        deletebtn.style.marginLeft = "5px";
        deletebtn.onclick = function () {
          const deleteDialog = document.getElementById("delete-dialog");
          deleteDialog.style.display = "block";

          document.getElementById("confirm-delete-btn").onclick =
            async function () {
              try {
                const res = await fetch(`/categories/${category.id}`, {
                  method: "DELETE",
                });
                if (!res.ok) throw new Error("Failed to delete category");
                document.getElementById("delete-dialog").style.display = "none";
                loadCategories();
              } catch (error) {
                console.error(error);
              }
            };
        };
        li.appendChild(deletebtn);
        categoriesList.appendChild(li);
      });
    }
    return categories;
  } catch (error) {
    console.error(error);
  }
}
document.getElementById("add-category-btn").onclick = function () {
  const modal = document.getElementById("category-modal");
  modal.style.display = modal.style.display === "none" ? "block" : "none";
};

document.getElementById("category-form").onsubmit = async function (e) {
  e.preventDefault();
  const categoryName = document.getElementById("category-name").value;
  try {
    const response = await fetch("/categories", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: categoryName }),
    });
    if (!response.ok) throw new Error("Failed to add category");
    document.getElementById("category-name").value = "";
    document.getElementById("category-modal").style.display = "none";
    loadCategories();
  } catch (error) {
    console.error(error);
  }
};

document.getElementById("close-modal").onclick = function () {
  document.getElementById("category-modal").style.display = "none";
};

document.getElementById("cancel-delete-btn").onclick = function () {
  document.getElementById("delete-dialog").style.display = "none";
};

document.getElementById("close-delete-dialog").onclick = function () {
  document.getElementById("delete-dialog").style.display = "none";
};

async function searchCategories() {
  const query = document.getElementById("search-bar").value;
  try {
    const response = await fetch(
      `/categories/search?query=${encodeURIComponent(query)}`
    );
    if (!response.ok) throw new Error("Failed to search categories");
    const categories = await response.json();
    return categories;
  } catch (error) {
    console.error(error);
  }
}

document.getElementById("search-bar").onkeyup = function () {
  searchCategories();
  loadCategories(document.getElementById("search-bar").value);
};
