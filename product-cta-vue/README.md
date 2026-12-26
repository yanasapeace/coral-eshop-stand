# CTA Floating

[maket](https://www.figma.com/design/6CIsuOSQyqdOLRqkDG6Ohj/RFD---Product-Page---ES-2.0?node-id=11786-103732)

Стенд: `/coral-eshop-stand/product-cta.html` (самодостаточный HTML: JS и CSS внутри).

- `src/ProductCta.vue` + `src/styles/product-cta.scss` — адаптивный компонент CTA: `name`, `action="cart" | "register"`, `hidden`; событие `action`. Слот `action` передаёт подпись действия без переопределения стилей.
- `src/widget.js` — адаптер `<product-cta>` для готовых HTML-страниц. Его атрибуты `name`, `action`, `hidden` меняются без перемонтирования, наружу приходит событие `product-cta-action`. Корзину, checkout и тексты реализует принимающий сайт. В готовом Vue-приложении используйте компоненты из `src/embed.js` с его общим корнем дерева (не создавайте второй Vue-корень).
- `src/stand-entry.js` регистрирует `C3Button` в собственном Vue-корне стенда; источник кнопки размером 40 px — публичный placement Header `Add to cart`. Иконки и токены — из `@coralclub/c3`. CTA отвечает на ширину родителя: <768 px — колонка, 768–1023 — строка, ≥1024 — десктопная строка.
- `src/MobileAttachment.vue` — пример оформления компоновки `Device=Mobile` из источника (C3ActionSheet, кнопки C3, демо-пункты Share / Copy link / Favorite). Отдельная навигация в этом компоненте **needs review**: нужны утверждённые меню и действия от продукта. В примере она привязана к локальной карточке и обрезается по ширине её контейнера, не перекрывает страницу. Основной CTA стенда не требует этой настройки.

Сборка для стенда (требует уже установленные пакеты этого workspace, как и остальные Vue-исходники):

```bash
vite build --config vite.consumer.js --minify
node scripts/package-stand.mjs
```

Отдельные ресурсы для применения `<product-cta>` на внешней HTML-странице: `dist/assets/cta-productCta.js`, `cta-chunk-*.js` из корня вместе с ним, `dist/assets/cta-preview.js` и `dist/assets/product-cta-style.css`. У JS модулей должен быть MIME type JavaScript. Без подпроектной сборки локальный просмотр: открыть `preview.html` через корневой сервер стенда (`http://127.0.0.1:4220/product-cta-vue/preview.html`).

Превью: выбирайте ширины 1440 / 1024 / 768 / 375 / 360 / 320 — они меняют ширину карточки компонента независимо от окна. «Bar» показывает заданную ширину карточки, «Viewport» — окно. Кнопка локально показывает событие, корзину и заказ не изменяет. Общий `index.html` до публикации уже содержал правки пользователей; они не перезаписывались и в публикацию компонента не включались. Отдельную ссылку в общую навигацию добавьте после решения, на какой странице её показывать.
