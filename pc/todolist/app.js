const loginForm = document.querySelector("#login-form");
const loginInput = document.querySelector("input");
const loginButton = document.querySelector("button");
const gretting = document.querySelector("#greeting");

const HIDDEN_CLASSNAME = "hidden";
const USERNAME_KEY = "username";

function onLoginSubmit(event) {
  event.preventDefault();
  const value = loginInput.value;
  loginForm.classList.add(HIDDEN_CLASSNAME);
  localStorage.setItem(USERNAME_KEY, value);
  gretting.textContent = `Hello ${value}`;
  gretting.classList.remove(HIDDEN_CLASSNAME);
  loginInput.value = "";
}

const saveUsername = localStorage.getItem(USERNAME_KEY);

if (saveUsername === null) {
  loginForm.classList.remove(HIDDEN_CLASSNAME);
  loginForm.addEventListener("submit", onLoginSubmit);
} else {
  gretting.innerText = `Hello ${saveUsername}`;
  gretting.classList.remove(HIDDEN_CLASSNAME);
}
