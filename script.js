const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');
 
let totalPrice = 0;
 
// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}


addProductButton.addEventListener("click", function(){
  const name = productNameInput.value.trim();
  const price = Number(productPriceInput.value);

  if (name === "" || !Number.isFinite(price) || price <= 0) {
    alert("Enter a valid product name and price.");
    return;
  }

  //create list item
  const li = document.createElement("li");
  li.classList.add("cart-item");

  li.dataset.price = String(price);
  li.dataset.quantity = "1";
  
  //Product name
  const nameSpan = document.createElement("span"); 
  nameSpan.textContent = name;

  //Product price
  const priceSpan = document.createElement("span"); 
  priceSpan.textContent = `$${price.toFixed(2)}`;

   // quantity Input
  const quantityInput = document.createElement("input") 
  quantityInput.type = "number";
  quantityInput.value = "1";
  quantityInput.min = "1";

  // Remove Button
  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";

  // Add Item price
  updateTotalPrice(price);

// quantity change
quantityInput.addEventListener("change", function () {
  const oldQuantity = Number(li.dataset.quantity);
  const newQuantity = Number(quantityInput.value);

  if(!Number.isFinite(newQuantity) || newQuantity < 1) {
    quantityInput.value = String(oldQuantity);
    return;
  }

  const itemPrice = Number(li.dataset.price);
  const difference = (newQuantity - oldQuantity) * price;
  updateTotalPrice(difference);
  li.dataset.quantity = String(newQuantity);
});
 
// Function to remove an item
  removeButton.addEventListener("click", function() {
    const quantity = Number(li.dataset.quantity);
    const itemPrice = Number(li.dataset.price);
    updateTotalPrice(-itemPrice * quantity);
    li.remove();
  });

  
li.appendChild(nameSpan);
li.appendChild(priceSpan);
li.appendChild(quantityInput);
li.appendChild(removeButton);
cart.appendChild(li);

productNameInput.value = "";
productPriceInput.value = "";
});
