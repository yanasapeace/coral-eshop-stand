## Что сделать
Компонент **Category Head** — заголовочный блок каталога: крошки, заголовок страницы, синопсис, фильтр-чипы, сортировка, слайдер категорий.

## Макет
Figma: RFD — Catalog — E-shop 2.0, «Category Head» (`10169:43222`).

## Прототип (личный репозиторий)
- код: https://github.com/yanasapeace/coral-eshop-stand/blob/main/assets/category-head.js и `.css`
- стенд: https://yanasapeace.github.io/coral-eshop-stand/#category-head

## Состав
- Крошки (C3 Breadcrumbs)
- Заголовок + счётчик (`Shop by need`, `205 items`)
- **Category Slider** — слайдер категорий (включается только на «Все продукты»)
- Synopsis — свёрнутый текст + «Read more» → открывает info sheet
- Filter Category — C3ChipGroup (мульти-выбор) + сортировка (C3Menu / Action Sheet)
- Закрепление строки чипов при скролле (sticky)

## Готово, когда
- [ ] все части компонента на `@coralclub/c3`
- [ ] слайдер включается только там, где нужен
- [ ] «Read more» открывает info sheet
- [ ] проверено на 1440 и 390
