// Данные каталога варианта 37.
const catalog = [
  {
    "position": 1,
    "name": "Луна рядом",
    "specs": "Спутник Земли · 40 минут",
    "description": "Кратеры, фазы и первые исследования"
  },
  {
    "position": 2,
    "name": "Планеты",
    "specs": "Солнечная система · 50 минут",
    "description": "Миры вокруг Солнца и их особенности"
  },
  {
    "position": 3,
    "name": "Звёздный вечер",
    "specs": "Созвездия · 60 минут",
    "description": "Ориентиры на небе и истории созвездий"
  }
];

// Расчёт из предыдущей работы (пара 20), сохранён в catalog.js.
const unitValue = 400;
const extraValue = 100;

function getResult(quantityText, unitAmount, extraAmount) {
  if (quantityText.trim() === "") return "Ошибка: укажите количество";
  const quantity = Number(quantityText);
  if (!Number.isFinite(quantity)) return "Ошибка: введите число";
  if (quantity <= 0 || !Number.isInteger(quantity)) {
    return "Ошибка: нужно положительное целое количество";
  }
  return "Итого: " + (unitAmount * quantity + extraAmount) + " усл. руб.";
}

console.log("Проверка getResult:", getResult("2", unitValue, extraValue));
console.log("Проверка ошибки getResult:", getResult("0", unitValue, extraValue));

// Поиск по тексту: filter возвращает все подходящие записи.
function filterByText(items, query) {
  const normalizedQuery = String(query).trim().toLowerCase();
  return items.filter(item =>
    item.name.toLowerCase().includes(normalizedQuery) ||
    item.specs.toLowerCase().includes(normalizedQuery) ||
    item.description.toLowerCase().includes(normalizedQuery)
  );
}

// Поиск одной записи по номеру position.
function findByPosition(items, position) {
  return items.find(item => item.position === Number(position));
}

// Наглядная демонстрация методов массива в консоли.
console.group("ЗАДАНИЕ 1 — МАССИВ catalog");

function showTable(title, rows) {
  console.log(title);
  console.table(rows);
  // Дублируем данные обычным текстом: их удобно читать,
  // даже если браузер не отображает console.table как таблицу.
  console.log(JSON.stringify(rows, null, 2));
}

// 1. Исходный массив и console.table.
showTable("1) TABLE — исходная таблица catalog:", catalog);

// 2. map — новый массив названий.
const names = catalog.map(item => item.name);
showTable("2) MAP — названия всех записей:", names.map((name, index) => ({
  number: index + 1,
  name: name
})));

// 3. filter — несколько результатов по запросу.
const filtered = filterByText(catalog, "Луна");
showTable('3) FILTER — поиск по запросу "Луна":', filtered);

const filteredCase = filterByText(catalog, "  ЛУНА  ");
showTable("FILTER — проверка пробелов и регистра:", filteredCase);

const filteredEmpty = filterByText(catalog, "такой записи нет");
showTable("FILTER — запрос без совпадений (пустой результат):", filteredEmpty);

// 4. find — одна запись по точному названию.
const found = catalog.find(item => item.name === "Луна рядом");
showTable('4) FIND — найденная запись "Луна рядом":', found ? [found] : []);
console.log("Результат find (один объект):", found);

// 5. findByPosition — поиск по номеру позиции.
const foundByPosition = findByPosition(catalog, 2);
showTable("5) FINDBYPOSITION — запись с position = 2:", foundByPosition ? [foundByPosition] : []);
console.log("Проверка отсутствующей позиции 99:", findByPosition(catalog, 99));

console.groupEnd();

// ЗАДАНИЕ 2. DOM и события на главной странице.
const status = document.querySelector("#status");
const namesList = document.querySelector("#names");
const showButton = document.querySelector("#show-names");

function updateStatus(prefix = "") {
  if (!status) return;
  const message = "Записей в каталоге: " + catalog.length +
    ". Первая запись: " + catalog[0].name;
  status.textContent = prefix ? prefix + " " + message : message;
}

// Находим элементы страницы и выводим количество записей и первую запись.
updateStatus();

// Создаём пункты списка из массива catalog.
function renderNames() {
  if (!namesList) return;
  namesList.replaceChildren();
  for (const item of catalog) {
    const line = document.createElement("li");
    line.textContent = item.name;
    namesList.append(line);
  }
}

// Обработчик клика передаётся без скобок: функция выполнится при нажатии.
if (showButton && namesList) {
  showButton.addEventListener("click", function () {
    renderNames();
    updateStatus("Список показан.");
  });
}
