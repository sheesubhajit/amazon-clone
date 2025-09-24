// ===== Product Data =====
const products = [
  { name: "Wireless Headphones", price: "₹1,999", img: "iamges/Wireless Headphones.jpg", category: "electronics" },
  { name: "Smart Watch",        price: "₹2,499", img: "iamges/watch.jpg", category: "electronics" },
  { name: "Bluetooth Speaker",  price: "₹1,299", img: "iamges/bluetooth-speaker.jpg", category: "electronics" },
  { name: "Gaming Mouse",       price: "₹899",  img: "iamges/mouse.jpg", category: "electronics" },
  { name: "Backpack",           price: "₹1,499", img: "iamges/backpack.jpg", category: "accessories" },
  { name: "iPhone",         price: "₹49,999", img: "iamges/iPhone.jpg", category: "electronics" },
  { name: "Wallet",             price: "₹699",  img: "iamges/wallet.jpg", category: "accessories" },
  { name: "Sunglasses",         price: "₹899",  img: "iamges/sunglasses.jpg", category: "accessories" }
];

const productList = document.getElementById("product-list");
const cartCountEl = document.getElementById("cart-count");
let cartCount = 0;

// ===== Display Products =====
function displayProducts(list) {
  productList.innerHTML = "";
  list.forEach(p => {
    const item = document.createElement("div");
    item.classList.add("product");
    item.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.price}</p>
      <button>Add to Cart</button>
    `;
    productList.appendChild(item);
  });
}
displayProducts(products);

// ===== Add to Cart =====
productList.addEventListener("click", e => {
  if (e.target.tagName === "BUTTON") {
    cartCount++;
    cartCountEl.textContent = cartCount;
    const name = e.target.previousElementSibling.previousElementSibling.textContent;
    alert(`${name} added to cart!`);
  }
});

// ===== Category Filter =====
document.getElementById("category").addEventListener("change", e => {
  const value = e.target.value;
  if (value === "all") {
    displayProducts(products);
  } else {
    displayProducts(products.filter(p => p.category === value));
  }
});

// ===== Search =====
document.getElementById("search-btn").addEventListener("click", () => {
  const query = document.getElementById("search-box").value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  displayProducts(filtered);
});

// ===== Dark Mode =====
document.getElementById("dark-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
