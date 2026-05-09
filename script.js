const screens = [
  { title: "Главная", file: "assets/screens/screen-01.png" },
  { title: "Каталог", file: "assets/screens/screen-02.png" },
  { title: "Карточка товара", file: "assets/screens/screen-03.png" },
  { title: "Подбор игрушки", file: "assets/screens/screen-04.png" },
  { title: "Корзина", file: "assets/screens/screen-05.png" },
  { title: "Избранное", file: "assets/screens/screen-06.png" },
  { title: "Профиль пользователя", file: "assets/screens/screen-07.png" },
  { title: "Бонусы / уровни", file: "assets/screens/screen-08.png" },
  { title: "Кабинет продавца", file: "assets/screens/screen-09.png" },
  { title: "Страница продавца", file: "assets/screens/screen-10.png" },
  { title: "Оформление заказа", file: "assets/screens/screen-11.png" },
  { title: "Страница оплаты", file: "assets/screens/screen-12.png" },
  { title: "Отзывы", file: "assets/screens/screen-13.png" },
  { title: "Блог для родителей", file: "assets/screens/screen-14.png" },
  { title: "Акции", file: "assets/screens/screen-15.png" },
  { title: "Админ-панель", file: "assets/screens/screen-16.png" }
];

const menu = document.getElementById("menu");
const screenTitle = document.getElementById("screen-title");
const screenImage = document.getElementById("screen-image");

let activeIndex = 0;

function renderMenu() {
  menu.innerHTML = "";

  screens.forEach((screen, index) => {
    const button = document.createElement("button");
    button.className = `menu-item${index === activeIndex ? " active" : ""}`;
    button.textContent = `${index + 1}. ${screen.title}`;
    button.addEventListener("click", () => selectScreen(index));
    menu.appendChild(button);
  });
}

function selectScreen(index) {
  activeIndex = index;
  const screen = screens[index];

  screenTitle.textContent = screen.title;
  screenImage.src = screen.file;
  screenImage.alt = `Макет: ${screen.title}`;

  renderMenu();
}

renderMenu();
