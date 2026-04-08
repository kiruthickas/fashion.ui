function getStoredList(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveStoredList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

function isLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}

function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function addToCart(name, price) {
  const cart = getStoredList("cart");
  cart.push({ name: name, price: price });
  saveStoredList("cart", cart);
  updateCartBadge();
  alert(name + " added to cart");
}

function addWishlist(name, price) {
  const wishlist = getStoredList("wishlist");
  const exists = wishlist.some(function (item) {
    return item.name === name;
  });

  if (!exists) {
    wishlist.push({ name: name, price: price });
    saveStoredList("wishlist", wishlist);
    alert(name + " added to wishlist");
    return;
  }

  alert(name + " is already in wishlist");
}

function applyFilters() {
  const searchInput = document.getElementById("search");
  const filterInput = document.getElementById("priceFilter");
  const cards = document.querySelectorAll(".card");
  const counter = document.getElementById("productCount");

  if (!searchInput || !filterInput || cards.length === 0) {
    return;
  }

  const searchTerm = searchInput.value.trim().toLowerCase();
  const filterType = filterInput.value;
  let visibleCount = 0;

  cards.forEach(function (card) {
    const name = (card.dataset.name || "").toLowerCase();
    const price = Number(card.dataset.price || 0);

    const matchesText = name.includes(searchTerm);
    const matchesPrice =
      filterType === "all" ||
      (filterType === "low" && price < 1000) ||
      (filterType === "high" && price >= 1000);

    const show = matchesText && matchesPrice;
    card.style.display = show ? "block" : "none";
    if (show) {
      visibleCount += 1;
    }
  });

  counter.textContent = "Showing " + visibleCount + " items";
}

function renderWishlist() {
  const list = document.getElementById("wishlistItems");
  if (!list) {
    return;
  }

  const wishlist = getStoredList("wishlist");
  list.innerHTML = "";

  if (wishlist.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "Your wishlist is empty.";
    list.appendChild(emptyItem);
    return;
  }

  wishlist.forEach(function (item, index) {
    const li = document.createElement("li");
    li.className = "wishlist-item";
    li.innerHTML =
      '<span>' +
      item.name +
      " - Rs." +
      item.price +
      '</span><button onclick="removeWishlistItem(' +
      index +
      ')">Remove</button>';
    list.appendChild(li);
  });
}

function removeWishlistItem(index) {
  const wishlist = getStoredList("wishlist");
  wishlist.splice(index, 1);
  saveStoredList("wishlist", wishlist);
  renderWishlist();
}

function renderAuthLink() {
  const authLink = document.getElementById("authLink");
  if (!authLink) {
    return;
  }

  if (isLoggedIn()) {
    authLink.textContent = "Logout";
    authLink.href = "#";
    authLink.addEventListener("click", function (event) {
      event.preventDefault();
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("username");
      window.location.href = "index.html";
    });
    return;
  }

  authLink.textContent = "Login";
  authLink.href = "login.html";
}

function updateCartBadge() {
  const cartBadge = document.getElementById("cartBadge");
  if (!cartBadge) {
    return;
  }

  const cart = getStoredList("cart");
  cartBadge.textContent = String(cart.length);
}

function setActiveNavLink() {
  const navMenu = document.getElementById("navMenu");
  if (!navMenu) {
    return;
  }

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const links = navMenu.querySelectorAll("a");

  links.forEach(function (link) {
    link.classList.remove("active");
    const href = link.getAttribute("href") || "";

    if (currentPage === "index.html" && href === "#products") {
      link.classList.add("active");
      return;
    }

    if (href.indexOf(currentPage) !== -1 && href !== "#") {
      link.classList.add("active");
    }
  });
}

function login() {
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const message = document.getElementById("loginMessage");

  if (!usernameInput || !passwordInput || !message) {
    return;
  }

  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username || !password) {
    message.textContent = "Please enter username and password.";
    return;
  }

  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("username", username);
  message.textContent = "Login successful. Redirecting...";

  const nextPage = getQueryParam("next") || "index.html";

  setTimeout(function () {
    window.location.href = nextPage;
  }, 500);
}

function renderCartSummary() {
  const list = document.getElementById("cartItems");
  const totalNode = document.getElementById("cartTotal");
  if (!list || !totalNode) {
    return;
  }

  const cart = getStoredList("cart");
  list.innerHTML = "";

  if (cart.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Your cart is empty.";
    list.appendChild(li);
    totalNode.textContent = "Rs.0";
    return;
  }

  let total = 0;
  cart.forEach(function (item, index) {
    total += Number(item.price);

    const li = document.createElement("li");
    li.className = "wishlist-item";
    li.innerHTML =
      '<span>' +
      item.name +
      " - Rs." +
      item.price +
      '</span><button onclick="removeCartItem(' +
      index +
      ')">Remove</button>';
    list.appendChild(li);
  });

  totalNode.textContent = "Rs." + total;
}

function removeCartItem(index) {
  const cart = getStoredList("cart");
  cart.splice(index, 1);
  saveStoredList("cart", cart);
  updateCartBadge();
  renderCartSummary();
}

function setupCheckout() {
  const form = document.getElementById("checkoutForm");
  const message = document.getElementById("checkoutMessage");
  if (!form || !message) {
    return;
  }

  if (!isLoggedIn()) {
    window.location.href = "login.html?next=checkout.html";
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const cart = getStoredList("cart");
    if (cart.length === 0) {
      message.textContent = "Add items to cart before placing order.";
      return;
    }

    const fullName = document.getElementById("fullName").value.trim();
    const address = document.getElementById("address").value.trim();
    const city = document.getElementById("city").value.trim();
    const pincode = document.getElementById("pincode").value.trim();
    const paymentMethod = document.getElementById("paymentMethod").value;

    if (!fullName || !address || !city || !pincode || !paymentMethod) {
      message.textContent = "Please fill all checkout details.";
      return;
    }

    const total = cart.reduce(function (sum, item) {
      return sum + Number(item.price);
    }, 0);

    const order = {
      id: "OD" + Date.now(),
      customer: fullName,
      address: address + ", " + city + " - " + pincode,
      paymentMethod: paymentMethod,
      total: total,
      items: cart,
      date: new Date().toLocaleString()
    };

    localStorage.setItem("lastOrder", JSON.stringify(order));
    const orders = getStoredList("orders");
    orders.push(order);
    saveStoredList("orders", orders);
    saveStoredList("cart", []);

    window.location.href = "order.html";
  });
}

function renderOrderSummary() {
  const meta = document.getElementById("orderMeta");
  const total = document.getElementById("orderTotal");
  if (!meta || !total) {
    return;
  }

  const order = JSON.parse(localStorage.getItem("lastOrder"));
  if (!order) {
    meta.textContent = "No recent order found.";
    total.textContent = "Place an order from checkout.";
    return;
  }

  meta.textContent =
    "Order " + order.id + " | " + order.date + " | " + order.paymentMethod;
  total.textContent = "Total: Rs." + order.total;
}

function setupNavbar() {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (!navToggle || !navMenu) {
    return;
  }

  navToggle.addEventListener("click", function () {
    const willOpen = !navMenu.classList.contains("open");
    navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(willOpen));
  });

  navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 820) {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("search");
  const filterInput = document.getElementById("priceFilter");
  const shopNowBtn = document.getElementById("shopNowBtn");

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  if (filterInput) {
    filterInput.addEventListener("change", applyFilters);
  }

  if (shopNowBtn) {
    shopNowBtn.addEventListener("click", function () {
      const productsSection = document.getElementById("products");
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  applyFilters();
  renderWishlist();
  renderAuthLink();
  setActiveNavLink();
  updateCartBadge();
  setupNavbar();
  renderCartSummary();
  setupCheckout();
  renderOrderSummary();
});