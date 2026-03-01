 
let allProducts = [];
let cart = [];

//FETCH PRODUCTS 

fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(products => {
    allProducts = products;
    renderProducts(allProducts);
  })
  .catch(error => {
    console.error("Error fetching data:", error);
  });

//  RENDER PRODUCTS  

function renderProducts(productsArray) {

  const container = document.getElementById("productList");
  container.innerHTML = "";

  productsArray.forEach(product => {

    const card = document.createElement("div");
    card.className = "product";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.title;

    const title = document.createElement("h4");
    title.textContent = product.title;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = `₹ ${product.price}`;

    const category = document.createElement("p");
    category.textContent = `Category: ${product.category}`;

    const rating = document.createElement("p");
    rating.textContent = `Rating: ${product.rating.rate} ⭐`;

    const button = document.createElement("button");
    button.textContent = "Add to Cart";

    button.addEventListener("click", () => {
      addToCart(product);
    });

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(category);
    card.appendChild(rating);
    card.appendChild(button);

    container.appendChild(card);
  });
}

// ADD TO CART 

function addToCart(product) {

  const existingProduct = cart.find(item => item.id === product.id);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartCount();
  alert("Product Added Successfully");
}

//  UPDATE CART COUNT  

function updateCartCount() {
  const cartCount = document.getElementById("cartCount");
  cartCount.textContent = cart.length;
}

//SEARCH FUNCTION 

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {

  const searchText = this.value.toLowerCase();

  const filteredProducts = allProducts.filter(product =>
    product.title.toLowerCase().includes(searchText)
  );

  renderProducts(filteredProducts);
});

//CATEGORY FILTER 

const categorySelect = document.getElementById("categoryFilter");

categorySelect.addEventListener("change", function () {

  const selectedCategory = this.value;

  if (selectedCategory === "all") {
    renderProducts(allProducts);
  } else {
    const filteredProducts = allProducts.filter(product =>
      product.category === selectedCategory
    );

    renderProducts(filteredProducts);
  }
});
