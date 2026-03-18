const loginForm = document.getElementById('loginForm');
const username = document.getElementById('username');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const confirmWrap = document.getElementById('confirmWrap');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const signInTab = document.getElementById('signInTab');
const signUpTab = document.getElementById('signUpTab');
const forgotBtn = document.getElementById('forgotBtn');
const loginMsg = document.getElementById('loginMsg');
const loginNote = document.getElementById('loginNote');

const AUTH_KEY = 'saffronLoggedIn';
const USER_KEY = 'saffronUser';
const PASS_KEY = 'saffronPass';

let isSignUpMode = false;

function showMessage(text, isSuccess) {
  loginMsg.textContent = text;
  loginMsg.classList.toggle('success', Boolean(isSuccess));
}

function setAuthMode(signUpMode) {
  isSignUpMode = signUpMode;
  signInTab.classList.toggle('active', !signUpMode);
  signUpTab.classList.toggle('active', signUpMode);
  signInTab.setAttribute('aria-selected', String(!signUpMode));
  signUpTab.setAttribute('aria-selected', String(signUpMode));
  confirmWrap.classList.toggle('hidden', !signUpMode);
  confirmPassword.required = signUpMode;
  forgotBtn.classList.toggle('hidden', signUpMode);

  if (signUpMode) {
    formTitle.textContent = 'Sign Up';
    submitBtn.textContent = 'Create Account';
    loginNote.textContent = 'Create a new account with username and password.';
  } else {
    formTitle.textContent = 'Sign In';
    submitBtn.textContent = 'Sign In';
    loginNote.textContent = 'Enter your username and password to sign in.';
  }

  showMessage('', false);
}

if (localStorage.getItem(AUTH_KEY) === 'true') {
  window.location.href = 'index.html';
}

if (localStorage.getItem(USER_KEY)) {
  setAuthMode(false);
  loginNote.textContent = 'Enter your saved username and password.';
} else {
  setAuthMode(true);
}

signInTab.onclick = function () {
  setAuthMode(false);
};

signUpTab.onclick = function () {
  setAuthMode(true);
};

forgotBtn.onclick = function () {
  const savedUser = localStorage.getItem(USER_KEY);

  if (!savedUser) {
    showMessage('No account found. Create account first.', false);
    return;
  }

  const enteredUser = prompt('Enter your username');
  if (!enteredUser) return;

  if (enteredUser.trim() !== savedUser) {
    showMessage('Username does not match.', false);
    return;
  }

  const newPass = prompt('Enter your new password');
  if (!newPass || !newPass.trim()) {
    showMessage('Password reset cancelled.', false);
    return;
  }

  localStorage.setItem(PASS_KEY, newPass.trim());
  showMessage('Password changed. Please sign in.', true);
};

loginForm.onsubmit = function (e) {
  e.preventDefault();

  const u = username.value.trim();
  const p = password.value.trim();
  const cp = confirmPassword.value.trim();
  const savedUser = localStorage.getItem(USER_KEY);
  const savedPass = localStorage.getItem(PASS_KEY);

  if (!u || !p) {
    showMessage('Enter username and password.', false);
    return;
  }

  if (isSignUpMode) {
    if (savedUser || savedPass) {
      showMessage('Account already exists. Please sign in.', false);
      return;
    }

    if (!cp) {
      showMessage('Confirm your password.', false);
      return;
    }

    if (p !== cp) {
      showMessage('Passwords do not match.', false);
      return;
    }

    localStorage.setItem(USER_KEY, u);
    localStorage.setItem(PASS_KEY, p);
    localStorage.setItem(AUTH_KEY, 'true');
    window.location.href = 'index.html';
    return;
  }

  localStorage.setItem(USER_KEY, u);
  localStorage.setItem(PASS_KEY, p);
  localStorage.setItem(AUTH_KEY, 'true');
  window.location.href = 'index.html';
};
