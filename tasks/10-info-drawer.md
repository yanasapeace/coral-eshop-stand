## Что сделать
**Info drawer** — панель справа на десктопе: тот же Action Sheet в режиме `actionSheetRight`.

## Макет
Figma: RFD — Catalog — E-shop 2.0, «Main - 1440+» (`10169:42796`), узел `_⚙️ drawer base` — 400×900, паддинг 24, заголовок 20, крестик на строке заголовка.

## Прототип (личный репозиторий)
- код: `sort-vue/src/SortMenu.vue` (режим info + `sortSheet--wide`), сборка `assets/sort-vue.*`
- стенд: https://yanasapeace.github.io/coral-eshop-stand/#action-sheet

## Поведение
- Открывается по «Read more» (инфо-шторка).
- На десктопе — **drawer справа 400×900** (режим `actionSheetRight`).
- На мобиле — bottom sheet (режим `actionSheetBottom`).
- Выезжает и уезжает справа; анимация 0.3s.
- Тянется до низа экрана.

## Готово, когда
- [ ] на десктопе — drawer справа 400×900
- [ ] выезжает и уезжает
- [ ] доходит до низа
- [ ] на мобиле — bottom sheet
