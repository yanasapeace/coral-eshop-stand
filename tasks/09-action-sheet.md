## Что сделать
Компонент **Action Sheet** — нижняя шторка каталога: сортировка и информация.

## Макет
Figma: RFD — Catalog — E-shop 2.0, «Catalog - Info Sheet - 360+» (`10169:42990`) и «Catalog - Sorting - 360+» (`10169:43045`).

## Прототип (личный репозиторий)
- код: `assets/action-sheet.js` / `.css` + сборка `assets/sort-vue.*` (источник — `sort-vue/`)
- стенд: https://yanasapeace.github.io/coral-eshop-stand/#action-sheet

## Состав
- Грабер (48×4) сверху
- Шапка: заголовок, крестик (16/16)
- Строки: C3Cell (56px), разделители
- Кнопка «Apply»

## Состояния
- **Сортировка** — список из 5: New, Highly rated, Popular, Lowest price, Highest price
- **Инфо** — текст «Read more» (infoText)

## Готово, когда
- [ ] грабер, заголовок 18, крестик 16/16
- [ ] сортировка: 5 строк + Apply
- [ ] info-режим: текст без кнопки
- [ ] проверено на 390
