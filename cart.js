let cart = JSON.parse(localStorage.getItem('cart')) || [];

function renderCart() {
  const container = document.getElementById('cart-items');
  container.innerHTML = '';
  let total = 0;

  if (!cart.length) {
    container.innerHTML = '<p style="text-align:center;color:#888;padding:40px 0;">Your cart is empty. <a href="shop.html" style="color:rgb(228,190,22);font-weight:600;">Shop Now →</a></p>';
    document.getElementById('total').textContent = '₦0';
    return;
  }

  cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    container.innerHTML += `
      <div class="cart-item">
        <div class="cart-item-name">
          <strong>${item.name}</strong><br>
          <span style="color:#888;font-size:13px;">₦${item.price}</span>
        </div>
        <div class="cart-item-controls">
          <button onclick="changeQty(${index}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${index}, 1)">+</button>
        </div>
        <div class="cart-item-total">₦${subtotal}</div>
        <button class="cart-item-remove" onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  document.getElementById('total').textContent = '₦' + total;
  localStorage.setItem('cart', JSON.stringify(cart));
}

function changeQty(i, change) {
  cart[i].qty += change;
  if (cart[i].qty < 1) cart[i].qty = 1;
  renderCart();
}

function removeItem(i) {
  cart.splice(i, 1);
  renderCart();
}

function goCheckout() {
  window.location.href = 'checkout.html';
}

renderCart();
