
const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");

const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const message = document.getElementById("message");

const characterSets = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}?"
};


lengthInput.oninput = () => {
  lengthValue.textContent = lengthInput.value;
};


generateBtn.onclick = generatePassword;

function generatePassword() {
  let char = "";

  if (uppercase.checked) {
    char += characterSets.uppercase;
  }

  if (lowercase.checked) {
    char += characterSets.lowercase;
  }

  if (numbers.checked) {
    char += characterSets.numbers;
  }

  if (symbols.checked) {
    char += characterSets.symbols;
  }


  if (!char) {
    message.textContent = "Select at least one option!";
    passwordInput.value = "";
    return;
  }

  const length = Number(lengthInput.value);
  let password = "";

  const randomValues = new Uint8Array(length);
  crypto.getRandomValues(randomValues);

  for (let i = 0; i < length; i++) {
    const index = randomValues[i] % char.length;
    password += char[index];
  }

  passwordInput.value = password;
  message.textContent = "";
}


copyBtn.addEventListener("click", async () => {
  if (!passwordInput.value) {
    message.textContent = "Generate a password first!";
    return;
  }

  try {
    await navigator.clipboard.writeText(passwordInput.value);
    message.textContent = "Copied successfully!";
  } catch {
    message.textContent = "Unable to copy password.";
  }
});
