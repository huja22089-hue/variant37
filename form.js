// ЗАДАНИЕ 3. Обработка формы и вывод результата с сообщениями об ошибках.
// Числовые величины перенесены из предыдущей работы без изменения.
const unitValue = 400;
const extraValue = 100;

// Готовая функция расчёта: проверяет количество и возвращает итог или причину отказа.
function getResult(quantityText, unitAmount, extraAmount) {
  // Пустое значение или строка из пробелов.
  if (quantityText.trim() === "") {
    return "Ошибка: укажите количество";
  }

  // Преобразуем введённый текст в число.
  const quantity = Number(quantityText);

  if (!Number.isFinite(quantity)) {
    return "Ошибка: введите число";
  }
  if (quantity <= 0 || !Number.isInteger(quantity)) {
    return "Ошибка: нужно положительное целое количество";
  }

  const totalAmount = unitAmount * quantity + extraAmount;
  return "Итого: " + totalAmount + " усл. руб.";
}

// Находим форму и абзац, в который будем выводить результат.
const form = document.querySelector("form");
const result = document.querySelector("#result");

// Дополнительное задание: считаем количество отправок формы.
let submitCount = 0;

// Перехватываем отправку формы, чтобы браузер не перезагружал страницу.
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Увеличиваем счётчик каждой отправки, прошедшей встроенную проверку браузера.
  submitCount = submitCount + 1;

  // .value возвращает введённое количество как текст.
  const quantityText = document.querySelector("#quantity").value;

  // Получаем выбранный пункт списка и его видимое название, а не служебный value.
  const select = document.querySelector("#program");
  const itemName = select.options[select.selectedIndex].text;

  // Вызываем готовую функцию расчёта.
  const message = getResult(quantityText, unitValue, extraValue);

  // Выводим номер проверки, название позиции и результат/ошибку на страницу.
  result.textContent = "Проверка " + submitCount + ". " + itemName + ". " + message;
});
