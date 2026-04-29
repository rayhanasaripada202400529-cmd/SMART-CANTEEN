const menuList = document.getElementById('menu-list');
const menuForm = document.getElementById('menu-form');
const ordersList = document.getElementById('orders-list');
const orderForm = document.getElementById('order-form');

async function fetchMenu() {
  const res = await fetch('/api/menu');
  const menu = await res.json();
  menuList.innerHTML = '';
  menu.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - $${item.price} (${item.status})`;
    menuList.appendChild(li);
  });
}

async function fetchOrders() {
  const res = await fetch('/api/orders');
  const orders = await res.json();
  ordersList.innerHTML = '';
  orders.forEach(order => {
    const li = document.createElement('li');
    li.textContent = `#${order.queueNumber} - ${order.foodName} x${order.quantity} (User: ${order.userId}) [${order.status}]`;
    ordersList.appendChild(li);
  });
}

menuForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('menu-name').value;
  const price = document.getElementById('menu-price').value;

  await fetch('/api/menu', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, price })
  });

  menuForm.reset();
  fetchMenu();
});

orderForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const userId = document.getElementById('user-id').value;
  const foodName = document.getElementById('food-name').value;
  const quantity = document.getElementById('quantity').value;

  await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, foodName, quantity })
  });

  orderForm.reset();
  fetchOrders();
});

// Initial fetch
fetchMenu();
fetchOrders();