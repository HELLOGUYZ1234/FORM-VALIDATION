let formData = document.querySelector(".form");
let submitButton = document.querySelector(".button");
let errorMessages = document.querySelectorAll(".error-message");
let emptyfieldMessages = document.querySelectorAll(".empty-field");
let showPasswordBtn = document.querySelector(".toggle-btn"); // changed to match HTML

let firstName = "", lastName = "", email = "", password = "";
let fnTarget, lnTarget, emailTarget, pwdTarget;
let field;

// initialize flags
let fnFlag = false, lnFlag = false, eFlag = false, pwdFlag = false;

let nameRegex = /^[a-z]+$/i;
let emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
let passwordRegex = /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

// hide all error messages initially
errorMessages.forEach(msg => msg.classList.add("d-none"));
emptyfieldMessages.forEach(msg => msg.classList.add("d-none"));

// capture field values on typing
formData.addEventListener("keyup", (event) => {
  field = event.target.dataset.key;
  switch (field) {
    case "firstName":
      firstName = event.target.value.trim();
      fnTarget = event.target;
      break;
    case "lastName":
      lastName = event.target.value.trim();
      lnTarget = event.target;
      break;
    case "email":
      email = event.target.value.trim();
      emailTarget = event.target;
      break;
    case "password":
      password = event.target.value;
      pwdTarget = event.target;
      break;
  }
});

// reusable validation function
function validateField(value, regex, target, errorMsg, emptyMsgIndex) {
  if (value) {
    emptyfieldMessages[emptyMsgIndex].classList.add("d-none");
    if (!regex.test(value)) {
      target.classList.add("error");
      errorMsg.classList.remove("d-none");
      return false;
    } else {
      target.classList.remove("error");
      errorMsg.classList.add("d-none");
      return true;
    }
  } else {
    emptyfieldMessages[emptyMsgIndex].classList.remove("d-none");
    return false;
  }
}

// on submit
submitButton.addEventListener("click", (event) => {
  event.preventDefault();

  fnFlag  = validateField(firstName, nameRegex, fnTarget, errorMessages[0], 0);
  lnFlag  = validateField(lastName, nameRegex, lnTarget, errorMessages[1], 1);
  eFlag   = validateField(email, emailRegex, emailTarget, errorMessages[2], 2);
  pwdFlag = validateField(password, passwordRegex, pwdTarget, errorMessages[3], 3);

  if (fnFlag && lnFlag && eFlag && pwdFlag) {
    fnTarget.value = lnTarget.value = emailTarget.value = pwdTarget.value = "";
    window.location.href = "/success.html";
  }
});

// show/hide password
showPasswordBtn.addEventListener("click", (event) => {
  event.preventDefault();
  if (!pwdTarget) return; // avoid error before typing
  const icon = showPasswordBtn.querySelector("span");

  if (pwdTarget.type === "password") {
    pwdTarget.type = "text";
    icon.textContent = "visibility_off"; // toggle eye icon
  } else {
    pwdTarget.type = "password";
    icon.textContent = "visibility";
  }
});
