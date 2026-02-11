export enum LoginTexts {
  Title = "Добро пожаловать!",
  Subtitle = "Пожалуйста, авторизируйтесь",
  UsernameLabel = "Почта",
  UsernamePlaceholder = "test@mail.com",
  PasswordLabel = "Пароль",
  PasswordPlaceholder = "Введите пароль",
  RememberMe = "Запомнить данные",
  NoAccount = "Нет аккаунта?",
  Register = "Создать",
  SubmitButton = "Войти",
  SubmitButtonLoading = "Вход...",
  ShowPassword = "Показать пароль",
  HidePassword = "Скрыть пароль",
  UsernameRequired = "Имя пользователя обязательно",
  PasswordRequired = "Пароль обязателен",
  LoginError = "Ошибка входа. Проверьте данные.",
}

export const LOGIN_ERROR_TRANSLATIONS: Record<string, string> = {
  "Invalid credentials": "Неверный логин или пароль",
  "Username and password required": "Введите имя пользователя и пароль",
};

export enum ProductsTexts {
  Title = "Товары",
  Logout = "Выйти",
  SearchPlaceholder = "Найти",
  AddButton = "Добавить",
  AllPositions = "Все позиции",
  PaginationShowing = "Показано",
  PaginationOf = "из",
  SaveButton = "Сохранить",
  CancelButton = "Отмена",

  ImageColumn = "Изображение",
  NameColumn = "Наименование",
  VendorColumn = "Вендор",
  PriceColumn = "Цена, ₽",
  SkuColumn = "Артикул",
  RatingColumn = "Оценка",
  MultiplicityColumn = "Количество",
  ActionsColumn = "Действия",
  ContextMenuEdit = "Редактировать",
  DetailModalClose = "Закрыть",

  NamePlaceholder = "Наименование",
  VendorPlaceholder = "Вендор",
  PricePlaceholder = "Цена",
  SkuPlaceholder = "Артикул",

  ProductAddedSuccess = "Товар успешно добавлен!",
  ProductAddError = "Ошибка при добавлении товара",
  RequiredFieldsError = "Заполните обязательные поля: Наименование и Цена",
  SaveError = "Ошибка сохранения:",

  ProductModalTitleEdit = "Редактировать товар",
  ProductModalTitleAdd = "Добавить товар",
  ProductModalOk = "Сохранить",
  ProductModalOkLoading = "Сохранение...",
  ProductModalCancel = "Отмена",
  NameRequired = "Наименование обязательно",
  PriceRequired = "Цена обязательна",
  PriceMin = "Цена должна быть больше 0",
}

export enum StorageKeys {
  AuthToken = "AuthToken",
  ColumnWidths = "ColumnWidths",
  SortColumn = "SortColumn",
  SortDirection = "SortDirection",
  PaginationPageSize = "PaginationPageSize",
  PaginationCurrentPage = "PaginationCurrentPage",
}
