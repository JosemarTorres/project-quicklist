const shoppingCart = document.getElementById("shopping-cart");
const label = document.getElementById("label");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let updateCartIcon = () => {
  let icon = document.getElementById("cartQuantity");
  icon.innerHTML = cart.map((item) => item.quantity).reduce((x, y) => x + y, 0);
} 

updateCartIcon();

let generateCartItems = () => {
  if (cart.length != 0){
    shoppingCart.innerHTML = cart.map((item) => {
      let { id, quantity } = item;
      let product = storeProducts.find((product) => product.id === id) || [];
      let {img, preco, nome } = product;

      return `
      <div class="cart-item">
        <img width="100" src=${img} alt="" />
        <div class="details">
          <div class="title-price-x">
            <h4 class="title-price">
              <p>${nome}</p>
              <p class="cart-item-price">$ ${preco}</p>
            </h4>
            <i onclick="removeItem('${id}')" class="bi bi-x-lg"></i>
          </div>
          <div class="cart-buttons">
            <div class="buttons">
              <i onclick="decrease('${id}')" class="bi bi-dash-lg"></i>
              <div id=${id} class="quantity">${quantity}</div>
              <i onclick="increase('${id}')" class="bi bi-plus-lg"></i>
            </div>
          </div>
          <h3>$ ${quantity * preco}</h3>
        </div>
      </div>
      `;
    }).join("");
  } else {
    shoppingCart.innerHTML = "";
    label.innerHTML = `
    <h2>Empty Cart</h2>
    <a href="index.html">
      <button class="store-button">Return to Store</button>
    </a>
    `;
  }
}

generateCartItems();

let increase = (id) => {
  let itemInTheCart = cart.find(
    (item) => item.id === id
  );

  if (!itemInTheCart) cart.push({ id, quantity: 1});
  else itemInTheCart.quantity += 1;

  generateCartItems();

  updateCartItem(id);
  localStorage.setItem("cart", JSON.stringify(cart));
};

let decrease = (id) => {
  let itemInTheCart = cart.find((x) => x.id === id);
  if (!itemInTheCart || itemInTheCart.item === 0) return;
  itemInTheCart.quantity -= 1;
  cart = cart.filter((x) => x.quantity !== 0);
  generateCartItems();
  updateCartItem(id);
  localStorage.setItem("cart", JSON.stringify(cart));
};

let removeItem = (id) => {
  cart = cart.filter((x) => x.id !== id);
  updateCartIcon();
  generateCartItems();
  calculateTotal();
  localStorage.setItem("cart", JSON.stringify(cart));
};

let updateCartItem = (id) => {
  let item = cart.find((x) => x.id === id);

  if (!item) return; // Se não existir, sai da função

  document.getElementById(id).innerHTML = item.quantity;
  updateCartIcon();
  calculateTotal();
}

let calculateTotal = () => {
  if (cart.length !== 0) {
    let total = cart
      .map((x) => {
        let { id, quantity } = x;
        let product = storeProducts.find((p) => p.id === id);
        return product.preco * quantity;
      })
      .reduce((x, y) => x + y, 0);

    label.innerHTML = `
    <h2>Total: $ ${total}</h2>
    <button class="checkout">Complete purchase</button>
    <button onclick="clearCart()" class="removeAll">Clear cart</button>
    `;
  }
};

calculateTotal();

let clearCart = () => {
  cart = [];
  generateCartItems();
  updateCartIcon();
  localStorage.setItem("cart", JSON.stringify(cart));
};