# Region & Language — переключатель региона и языка Coral Club

Vue 3 + `@coralclub/c3@0.100.5`, один адаптивный компонент `SwitchLanguage` для двух макетов:

| Состояние | Figma Rich components |
| --- | --- |
| Десктоп: окно со странами в три колонки | [7209:156878](https://www.figma.com/design/V3SQr95zVacd3GSCGmwfFG/Rich-components?node-id=7209-156878) |
| Мобилка: country list, две вкладки и выделенные языки | [7209:156918](https://www.figma.com/design/V3SQr95zVacd3GSCGmwfFG/Rich-components?node-id=7209-156918) (состояние German: [7209:156938](https://www.figma.com/design/V3SQr95zVacd3GSCGmwfFG/Rich-components?node-id=7209-156938)) |
| Спецификация `Region and Language`: язык по умолчанию — язык страны | [7209:156877](https://www.figma.com/design/V3SQr95zVacd3GSCGmwfFG/Rich-components?node-id=7209-156877) |

В спецификации показаны примеры масштаба: desktop, Germany с английским выбором и русский интерфейс для Deutschland. В демо-каталоге страны и остальные подписи — примеры, их нужно заменить на реальные данные приложения. Компонент не содержит жёстко заданных переводов страны, названий регионов или названий языков.

## Локальный стенд

Вкладка находится в `Shop → Region & Language`: адрес `http://localhost:4220/#region-language` (или `http://127.0.0.1:4220/#region-language`) рядом с файлом `index.html` в этом репозитории. Автономная сборка лежит рядом с ним как `region-language.html`; это iframe внутри стенда. Витрина не зависит от внешнего подпроекта или отдельного dev-сервера.

Юнит компонента: `src/SwitchLanguage.vue` (вместе с `LanguageOptions.vue`) и пример данных `src/regions.js`. Его контракт: `open` / `update:open` (открытие контролирует родитель), `modelValue` / `update:modelValue` с `{ country, language, region, direction }`, `change` (выбор), `regions`, `title`, `closeLabel`, `initialRegion`, `presentation` (`auto` — 768 px, `desktop`, `mobile`), `brand` и `formatLanguage`. При изменении `country` первоначальный язык берётся из первой опции страны; отдельный выбор языка в выбранной строке не меняет страну. Закрытие окна не сбрасывает выбор. На телефоне C3 Tabs — горизонтальный скролл. Компонент не переводит страницы приложения сам, каталог стран в `regions.js` — пример.

Стенд использует C3 0.100.5. В этой версии внутренний Vite-плагин регистрирует глобальные C3-компоненты, а собранный UI-слой C3 содержит отдельные правила Window, ListItem, Tabs и иконок. Поэтому для локального стенда готовая сборка `region-language.html` содержит их пакетные стили и Vue runtime и изолирована в iframe; для production-приложения подключайте Source SFC через его собственный C3 plugin и полные стили пакета. Старый слой `c3-tokens.css` в общей витрине не переписывался.

## Витрина

```sh
cd coral-eshop-stand
python3 -m http.server 4220 # уже запущенный сервер можно не перезапускать
# → http://localhost:4220/#region-language
```

Параметры витрины: `?presentation=mobile` / `desktop`, `?open=0` — закрытое состояние с кнопкой открытия, `?country=de` — Germany/German для просмотра. Витрина показывает выбранные страну и язык; реальные переводы контента сайта — ответственность вашего приложения, не виджета.

При обновлении C3 сверяйте событийный контракт `TabItem` и DOM-emit `ListItem`: в 0.100.5 `onClick` вкладки приходит нативным событием без id; в `ListItem` также приходит событие, и идентификатор строки извлекается из `composedPath`, без подмены свойств C3. Координаты клика — только fallback для программного вызова без элемента в `composedPath`. Активный язык в строке живёт в отдельном нативном контроле и не проходит через выбор строки.
