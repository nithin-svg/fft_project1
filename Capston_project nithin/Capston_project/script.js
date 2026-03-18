const AUTH_KEY = 'saffronLoggedIn';

const menuBtn = document.getElementById('menuBtn');
const menuList = document.getElementById('menuList');
const logoutBtn = document.getElementById('logoutBtn');
const buttons = document.querySelectorAll('.fbtn');
const cards = document.querySelectorAll('.menu-card');
const form = document.getElementById('bookForm');
const msg = document.getElementById('msg');

if (localStorage.getItem(AUTH_KEY) !== 'true') {
  window.location.href = 'login.html';
}

logoutBtn.onclick = function () {
  localStorage.setItem(AUTH_KEY, 'false');
  menuList.classList.remove('open');
  window.location.href = 'login.html';
};

menuBtn.onclick = function () {
  menuList.classList.toggle('open');
};

for (const btn of buttons) {
  btn.onclick = function () {
    const type = btn.dataset.filter;

    for (const b of buttons) b.classList.remove('active');
    btn.classList.add('active');

    for (const card of cards) {
      card.style.display = type === 'all' || card.dataset.category === type ? 'grid' : 'none';
    }
  };
}

form.onsubmit = function (e) {
  e.preventDefault();

  const name = form.name.value.trim();
  if (!name) {
    msg.textContent = 'Please enter your name.';
    msg.classList.add('error');
    return;
  }

  msg.textContent = 'Thank you, ' + name + '. Reservation sent.';
  msg.classList.remove('error');
  form.reset();
};
