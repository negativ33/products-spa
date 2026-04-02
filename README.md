# Products SPA

SPA-приложение со списком товаров на React + TypeScript + Redux Toolkit.

## Что реализовано

- страница `/products` со списком карточек
- лайк/анлайк товара
- удаление товара
- фильтр `Все карточки / Избранное`
- переход в детали по клику на карточку
- страница деталей `/products/:id`
- страница создания `/create-product`
- валидация формы создания
- хранение данных в Redux Store

## Стек

- React
- TypeScript
- Redux Toolkit
- React Router
- CSS Modules
- Vite

## Структура

```text
src/
  components/
    ProductCard/
    ProductForm/
  pages/
    ProductsPage/
    ProductDetailsPage/
    CreateProductPage/
    NotFoundPage/
  store/
  utils/
```

## Запуск локально

1. Установить зависимости:

```bash
npm install
```

2. Запустить dev-сервер:

```bash
npm run dev
```

3. Проверка линта:

```bash
npm run lint
```

4. Production build:

```bash
npm run build
```

## Переменные окружения

Файл `.env`:

```env
VITE_PRODUCT_API_URL=https://fakestoreapi.com
```
