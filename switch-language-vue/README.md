# Region & Language — переключатель региона и языка Coral Club

Vue 3 + `@coralclub/c3@0.100.5`, один адаптивный компонент `SwitchLanguage` для двух макетов:

| Состояние | Figma Rich components |
| --- | --- |
| Десктоп: окно со странами в три колонки | [7209:156878](https://www.figma.com/design/V3SQr95zVacd3GSCGmwfFG/Rich-components?node-id=7209-156878) |
| Мобилка: country list, две вкладки и выделенные языки | [7209:156918](https://www.figma.com/design/V3SQr95zVacd3GSCGmwfFG/Rich-components?node-id=7209-156918) (состояние German: [7209:156938](https://www.figma.com/design/V3SQr95zVacd3GSCGmwfFG/Rich-components?node-id=7209-156938)) |
| Спецификация `Region and Language`: язык по умолчанию — язык страны | [7209:156877](https://www.figma.com/design/V3SQr95zVacd3GSCGmwfFG/Rich-components?node-id=7209-156877) |

В спецификации показаны примеры масштаба: desktop, Germany с английским выбором и русский интерфейс для Deutschland. В демо-каталоге страны и остальные подписи — примеры, их нужно заменить на реальные данные приложения. Компонент не содержит жёстко заданных переводов страны, названий регионов или названий языков.

## Подключение

Зависимости: Vue 3.5+ и `@coralclub/c3@0.100.5`. Надёжный способ установки именно 0.100.5 — исходники `src/SwitchLanguage.vue`, `src/LanguageOptions.vue`, `src/regions.js`: `uiC3VitePlugin({ component: true, style: true })` в конфиге приложения подключается **до** Vue и разрешает глобальные `C3Button`, `C3TabsNavigation` и `C3ListItem` из публичных подпутей пакета. Перед монтированием: `import '@coralclub/c3/style.css'; import { c3MakeIcons } from '@coralclub/c3/media'; c3MakeIcons()` (синхронный вызов). Затем подключите собранные стили оболочки из `dist/assets/switch-language-style.css` вашей раздачей ресурсов. В `dist/assets/switch-language.js` витрина самодостаточна для браузера.

```js
import '@coralclub/c3/style.css'
import { c3MakeIcons } from '@coralclub/c3/media'
import '/assets/switch-language-style.css'
```

`SwitchLanguage.vue` использует глобальные `C3TabsNavigation` и `C3ListItem`; отдельные импорты C3-компонентов в SFC не нужны. Вспомогательный `LanguageOptions.vue` — это часть переключателя.

Компонент собран внутри проекта как ESM-библиотека: `import SwitchLanguage from './component/SwitchLanguage.js'; import './component/SwitchLanguage.css'` (или `@coralclub/c3-lang-switch` после установки пакета в приложение). Оба варианта требуют зарегистрированных глобальных C3-компонентов, которые подключает штатный плагин C3. В установленном `@coralclub/c3@0.100.5` JS корневого экспорта является declaration-only; если контракт другого релиза отличается, проверьте импорт или собирайте переключатель из исходников SFC.

```vue
<script setup>
import { ref } from 'vue'
import SwitchLanguage from './src/SwitchLanguage.vue'

const regions = ref([
  {
    id: 'europe',
    label: 'Europe',
    countries: [
      {
        code: 'de',
        label: 'Deutschland',
        translations: [
          { value: 'de', short: 'Deu', label: 'Deutsch' },
          { value: 'en', short: 'Eng', label: 'English' },
        ],
      },
    ],
  },
])

const locale = ref({ country: 'de', language: 'de' })
const open = ref(false)

function onLocaleChange(next) {
  // Отправьте событие приложению/сохраните выбор. В компоненте перевода страницы нет.
  // next = { country, region, language, direction }
}
</script>

<SwitchLanguage
  v-model:open="open"
  v-model="locale"
  :regions="regions"
  initial-region="europe"
  title="Region & Language"
  close-label="Close"
  :format-language="(item, lang) => item.label"
  @change="onLocaleChange"
/>
```

- `open` контролируется родителем; крестик только эмитит `update:open` с `false`. Состояние выбранного региона и раскрытая геометрия окна — внутреннее. Закрытие окна не сбрасывает выбранную страну/язык.
- `modelValue` — `{ country, language }`; в `update:modelValue` и `change` приходит новый объект, не изменённый на месте. Для языков с направлением RTL в `direction` приходит `rtl` по таблице `TEXT_DIRECTIONS`; `lang` по умолчанию используется для подсказок интерфейса, а у названий стран/опций свои языковые атрибуты. В приложении можно расширять её, направление в модели задаётся хостом.
- Клик по стране из другой страны выбирает её язык по умолчанию. Клик по языку **внутри уже выбранной строки** меняет только язык. Языковые опции в выбранной строке — отдельные нативные чекбоксы (визуально как подписанные варианты), клики не выбирают строку заново. На телефоне это нативные radio с тем же визуальным результатом.
- Название исходного региона `initialRegion` действует только при первом показе/повторном монтировании; для устойчивого показа вкладки надо сохранить в состоянии хоста. После выбора страны эмитится `region`. Закрытие/повторное открытие не меняет вкладку, если компонент остаётся смонтированным.
- `presentation`: `auto` (по умолчанию) переключает 3-колоночный desktop и 1-колоночную ленту на ширине 768 px; `desktop` / `mobile` — принудительные варианты для превью и документации.
- `presentation="mobile"` показывает две вкладки последних регионов (по макету «Европа», «Америка» при четырёх регионах) в горизонтальном скролле C3. В `auto` у существующей страницы с четырьмя направлениями это происходит при переходе на телефон. Если направлений ≤ 3 — они остаются все; скрытые общим условием категории намеренно не предлагаются для выбора. При переключении вкладки горизонтальная лента сбрасывается к началу.
- `title`, `close-label`, подписи стран/регионов/языков — снаружи, чтобы не менять вёрстку при локализации.
- `brand` — необязательный SVG-логотип в шапке desktop (например `import logo from './assets/coralclub.svg?raw'`). Марка в примере экспортирована из Figma и перекрашивается в цвет DS. Это бренд, а не заголовок; недоверенную строку очистите в хосте. У названий стран включается направление текста по выбранному языку. Ссылки/заголовок остаются в вашей локали.

## Витрина

```sh
cd switch-language-vue
npm install
npm run dev        # интерактивная витрина
npm run build      # dist/index.html + assets/switch-language*.css/.js
npm run preview
```

Параметры витрины: `?presentation=mobile` / `desktop`, `?open=0` — закрытое состояние с кнопкой открытия, `?country=de` — Germany/German для просмотра. Витрина показывает выбранные страну и язык; реальные переводы контента сайта — ответственность вашего приложения, не виджета.

При обновлении C3 сверяйте событийный контракт `TabItem` и DOM-emit `ListItem`: в 0.100.5 `onClick` вкладки приходит нативным событием без id; в `ListItem` также приходит событие, и идентификатор строки извлекается из `composedPath`, без подмены свойств C3. Координаты клика — только fallback для программного вызова без элемента в `composedPath`. Активный язык в строке живёт в отдельном нативном контроле и не проходит через выбор строки.
