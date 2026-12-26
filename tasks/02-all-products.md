## Что сделать
Страница «Каталог — все продукты» (All products): заголовок «All products», крошки `Catalog › Products`, **слайдер категорий**, синопсиса нет, секции с карточками.

## Макет
Figma: RFD — Catalog — E-shop 2.0, фрейм **Catalog - All Poducts - 360+** (`10169:42963`).

## Прототип (личный репозиторий)
https://github.com/yanasapeace/coral-eshop-stand/blob/main/pages/catalog-all-products.html
Живой стенд: https://yanasapeace.github.io/coral-eshop-stand/pages/catalog-all-products.html

## Что на странице
- **Category Head**: крошки `Catalog › Products`, заголовок **All products**, счётчик `205 items`, **Category Slider** (6 категорий), фильтр-чипы, сортировка.
- **Секции** (6): Energy & Hydration · Bestsellers · Digestion & Detox · Vitamins · Vitamins · Health — каждая 4 карточки в ряд, заголовок + «Show all (12)».
- Между секциями на десктопе **48px**, на мобиле 0.
- Синопсис **убран** (по заданию заказчика).

## Данные
Карточки берут бейдж, заголовок, картинку и цену со сторфронта (`assets/catalog-real.js`):
https://us-storefront.dev.neo.coralclub.online/catalog/energy/ и /digestion/
На сайте видимый бейдж — «Not in stock». Где бейджа нет — не выводим.

## Готово, когда
- [ ] заголовок «All products», крошки `Catalog › Products`
- [ ] слайдер категорий работает
- [ ] 6 секций по 4 карточки
- [ ] 48px между секциями на десктопе
- [ ] проверено на 1440 и 390
