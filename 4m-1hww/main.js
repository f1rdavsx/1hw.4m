function login() {
  const user = {
    email: "firdavs@email.com",
    password: "Firdavs123"
  };

  const email = prompt("Введите вашу почту:").trim();

  // Проверка валидности email с помощью регулярного выражения
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("Неверный формат почты.");
    return;
  }

  if (email !== user.email) {
    alert("Неправильная почта.");
    return;
  }

  const password = prompt("Введите пароль:");

  if (password !== user.password) {
    alert("Неверный пароль.");
    return;
  }

  alert("Добро пожаловать!");
}

login();
