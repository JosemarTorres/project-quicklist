let store = document.getElementById("store");

let cart = JSON.parse(localStorage.getItem("cart")) || [];  

let generateStore = () => {
  store.innerHTML = storeProducts.map((product) => {
    let {id, nome, preco, descricao, img} = product;

    let cartQuantity = cart.find((item) => item.id === id) || [];

    return `
     <div id="product-${id}" class="item">
      <img width="220" src="${img}" alt=""/>
      <div class="details">
        <h3>${nome}</h3>
        <p>${descricao}</p>
        <div class="price-quantity">
          <h2>${preco}</h2>
          <div class="buttons">
            <i onclick="decrease('${id}')" class="bi bi-dash-lg"></i>
            <div id="${id}" class="quantidade">
              ${cartQuantity.quantity === undefined ? 0 : cartQuantity.quantity}
            </div>
            <i onclick="increase('${id}')" class="bi bi-plus-lg"></i>
          </div>
        </div>
      </div>
     </div> 
    `;
  // método utilizado para juntar os elementos de um vetor
  }).join("")
}

generateStore();

// gerar o total de itens no carrinho
let increase = (id) => {
  let selectedItem = id;
  let itemInTheCart = cart.find(
    (item) => item.id === id
  );

  if (!itemInTheCart) cart.push({ id, quantity: 1 });
  else itemInTheCart.quantity += 1;

  updateQuantity(id);
  localStorage.setItem("cart", JSON.stringify(cart));
};

let decrease = (id) => {
  let selectedItem = id;
  let itemInTheCart = cart.find(
      (item) => item.id === id
    );

    if (!itemInTheCart || itemInTheCart.quantity === 0) return;
    itemInTheCart.quantity -= 1;

    updateQuantity(id);
    cart = cart.filter((item) => item.quantity !== 0);
    localStorage.setItem("cart", JSON.stringify(cart));
};

let updateQuantity = (id) => {
  let itemUpdated = cart.find((item) => item.id === id);
  document.getElementById(id).innerHTML = itemUpdated.quantity;
  updateCartIcon();
}

let updateCartIcon = () => {
  let icon = document.getElementById("cartQuantity");
  icon.innerHTML = cart.map((item) => item.quantity).reduce((x, y) => x + y, 0);
} 
