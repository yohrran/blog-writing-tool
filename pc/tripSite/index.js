const emailForm = document.querySelector(".email_button");
const isemail = document.querySelector(".third_form_input");
const emailCkeckForm = document.querySelector(".third_form");

const div = document.createElement("div");

function checkEmail(value) {
  const naver = "@naver.com";
  const gmail = "@gmail.com";
  if (value.includes(naver) || value.includes(gmail)) {
    div.textContent = "위 이메일로 보냈습니다.";
    emailForm.textContent = "Submit...";
    return;
  } else {
    div.textContent = "Please enter a vaild email address.";
    emailCkeckForm.append(div);
  }
}

function handleEmailPart(event) {
  event.preventDefault();
  const value = isemail.value;
  checkEmail(value);
}

emailForm.addEventListener("click", handleEmailPart);
