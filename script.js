// Lesson 18: Mini Project – API-Based Product Dashboard
// 5. Step 4 – DOM Elements Select Karna
let searchInput = document.querySelector("#searchInput");

let categoryFilter = document.querySelector("#categoryFilter");

let sortFilter = document.querySelector("#sortFilter");

let availability = document.querySelector("#availability");

let productList = document.querySelector("#productList");

let loading = document.querySelector("#loading");

let error = document.querySelector("#error");

let empty = document.querySelector("#empty");

let retryBtn = document.querySelector("#retryBtn");

let prevBtn = document.querySelector("#prevBtn");

let nextBtn = document.querySelector("#nextBtn");

let pageInfo = document.querySelector("#pageInfo");

let total = document.querySelector("#total");

let productDetails = document.querySelector("#productDetails");

// 4. Step 3 – API aur Variables
const API = "https://dummyjson.com/products?limit=0";

let allProducts = [];
let currentPage = 1;
let productsPerPage = 8;
// let limit = 8;
// let skip = (currentPage - 1) * limit;

// 6. Step 5 – API se Products Fetch Karna
async function getProducts() {
  loading.hidden = false;
  error.textContent = ""; //Previous error clear kiya.
  retryBtn.hidden = true;
  productList.innerHTML = "";

  try {
    let response = await fetch(API);
    if (!response.ok) {
      throw new Error("Unable to load products");
    }
    let data = await response.json();
    allProducts = data.products;
    console.log(allProducts.length); //194
    console.log(allProducts);

    createCategories(allProducts);
    applyFilters();
    displayProducts(allProducts);
  } catch (err) {
    error.textContent = err.message;
    retryBtn.hidden = false;
  } finally {
    loading.hidden = true;
  }
}

// 9. Step 8 – Product Cards Display Karna
function displayProducts(products) {
  productList.innerHTML = "";
  empty.textContent = "";

  if (products.length === 0) {
    empty.textContent = "No products found";
    prevBtn.disabled = true;
    nextBtn = true;
    return;
  }

  let start = (currentPage - 1) * productsPerPage;
  let end = start + productsPerPage;
  let paginatedProducts = products.slice(start, end);

  paginatedProducts.forEach((p) => {
    let card = document.createElement("div");
    card.className = "product-card";

    let image = document.createElement("img");
    image.src = p.thumbnail;
    image.alt = p.title;

    let title = document.createElement("h3");
    title.textContent = p.title;

    let price = document.createElement("p");
    price.textContent = `$${p.price}`;

    let category = document.createElement("p");
    category.textContent = p.category;

    let detailsBtn = document.createElement("button");
    detailsBtn.textContent = "View Details";

    detailsBtn.addEventListener("click", () => {
      showProductDetails(p);
    });

    card.append(image, title, price, category, detailsBtn);
    productList.append(card);
  });

  updatePagination(products.length); // we have to send total no of products
}

// 8. Step 7 – Search + Category + Sorting
function applyFilters(resetPage = true) {
  let searchValue = searchInput.value.toLowerCase();
  let selectedCategory = categoryFilter.value;
  let selectedSort = sortFilter.value;
  let available = availability.value;

  let filteredProduct = allProducts.filter((product) => {
    let matchesSearch = product.title.toLowerCase().includes(searchValue);
    let matchesCategory =
      selectedCategory === "all" || selectedCategory === product.category;
    return matchesCategory && matchesSearch;
  });

  //filter() ek new array return karta hai, original array ko modify nahi karta
  if (available === "instock") {
    filteredProduct = filteredProduct.filter((p) => p.stock > 0);
  }
  if (available === "outofstock") {
    filteredProduct = filteredProduct.filter((p) => p.stock === 0);
  }

  if (selectedSort === "low") {
    filteredProduct.sort((a, b) => a.price - b.price);
  }
  if (selectedSort === "high") {
    filteredProduct.sort((a, b) => b.price - a.price);
  }

  if (resetPage) {
    currentPage = 1;
  }
  total.textContent = `Tota available product: ${filteredProduct.length}`;
  displayProducts(filteredProduct);
}

// 7. Step 6 – Dynamic Category Dropdown
function createCategories(products) {
  let categories = [
    ...new Set(
      products.map((product) => {
        return product.category;
      }),
    ),
  ];
  categories.forEach((category) => {
    let option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.append(option);
  });
}

// 10. Step 9 – Pagination
function updatePagination(totalproducts) {
  let totalPages = Math.ceil(totalproducts / productsPerPage);
  pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;
}
prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    applyFilters(false); // reset-false
  }
});

nextBtn.addEventListener("click", () => {
  currentPage++;
  applyFilters(false); //reset-false
});

function showProductDetails(product) {
  productDetails.innerHTML = "";
  let title = document.createElement("h2");
  title.textContent = product.title;

  let description = document.createElement("p");
  description.textContent = product.description;

  let price = document.createElement("p");
  price.textContent = `Price: $${product.price}`;

  let rating = document.createElement("p");
  rating.textContent = `Rating: ${product.rating}`;

  let stock = document.createElement("p");
  stock.textContent = `Stock: ${product.stock}`;

  let category = document.createElement("p");
  category.textContent = `Category: ${product.category}`;

  let closeBtn = document.createElement("button");

  closeBtn.textContent = "Close";

  closeBtn.addEventListener("click", () => {
    productDetails.innerHTML = "";
  });
  productDetails.append(
    title,
    description,
    price,
    rating,
    stock,
    category,
    closeBtn,
  );
}

// 11. Step 10 – Event Listeners
searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
sortFilter.addEventListener("change", applyFilters);
availability.addEventListener("change", applyFilters);
retryBtn.addEventListener("click", getProducts);
getProducts();
