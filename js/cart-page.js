// Utility function to format numbers as currency
function formatCurrency(amount) {
  return parseFloat(amount).toFixed(2);
}

// Load cart items from backend
async function loadCart() {
  const token = localStorage.getItem('token');
  if (!token) {
    alert('Please log in to view your cart.');
    return;
  }

  try {
    const response = await fetch('http://localhost:3000/api/cart', {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    const cartItems = await response.json();

    const container = document.getElementById('cartItems');
    container.innerHTML = '';

    if (cartItems.length === 0) {
      container.innerHTML = '<p>Your cart is empty.</p>';
      updateSummary(0);
      return;
    }

    let subtotal = 0;

    cartItems.forEach(item => {
      subtotal += parseFloat(item.total || 0);

      container.innerHTML += `
        <div class="d-flex justify-content-between align-items-center mb-3">
          <div class="d-flex align-items-center">
            <img src="${item.photo || 'https://via.placeholder.com/80'}" alt="${item.name}" class="me-3" style="width: 80px; height: 80px; object-fit: cover;">
            <div>
              <h6 class="mb-1">${item.name}</h6>
              <p class="mb-0 text-muted">Price: $${item.price}</p>
              <p class="mb-0 text-muted">Quantity: ${item.quantity}</p>
              <p class="mb-0 fw-bold">Total: $${formatCurrency(item.total)}</p>
            </div>
          </div>
          <button class="btn btn-sm btn-danger" onclick="removeFromCart(${item.id})">
            <i class="fas fa-trash"></i>
          </button>
        </div>
        <hr>
      `;
    });

    updateSummary(subtotal);

  } catch (err) {
    console.error('Error loading cart:', err);
  }
}

// Update order summary
function updateSummary(subtotal) {
  const shipping = subtotal > 0 ? 5.00 : 0; // Flat shipping rate
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + shipping + tax;

  document.getElementById('subtotal').innerText = `$${formatCurrency(subtotal)}`;
  document.getElementById('shipping').innerText = `$${formatCurrency(shipping)}`;
  document.getElementById('tax').innerText = `$${formatCurrency(tax)}`;
  document.getElementById('total').innerText = `$${formatCurrency(total)}`;
      localStorage.setItem('subtotal', subtotal);
          localStorage.setItem('shipping', shipping);
              localStorage.setItem('tax', tax);
                  localStorage.setItem('total', total);
}

// Remove single item from cart
async function removeFromCart(cartId) {
  const token = localStorage.getItem('token');
  if (!token) return;

  try {
    const response = await fetch(`http://localhost:3000/api/cart/remove/${cartId}`, {
      method: 'DELETE',
      headers: { 'Authorization': 'Bearer ' + token }
    });

    const data = await response.json();
    if (response.ok) {
      alert(data.message);
      loadCart(); // refresh cart after removal
    } else {
      alert(`Error: ${data.message}`);
    }
  } catch (err) {
    console.error(err);
  }
}

// Clear the whole cart
document.getElementById('clearCart').addEventListener('click', async () => {
  const token = localStorage.getItem('token');
  if (!token) return;

  try {
    const response = await fetch('http://localhost:3000/api/cart/clear', {
      method: 'DELETE',
      headers: { 'Authorization': 'Bearer ' + token }
    });

    const data = await response.json();
    if (response.ok) {
      alert(data.message);
      loadCart();
    }
  } catch (err) {
    console.error(err);
  }
});

// Load cart when page is ready
document.addEventListener('DOMContentLoaded', loadCart);
