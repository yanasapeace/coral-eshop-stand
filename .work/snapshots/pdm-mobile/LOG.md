# Product page · Product Description, Device=Mobile — зафиксированная версия

Дата фиксации: 2026-12-28
База: `c22709e` (Region & Language: mobile overlay at the 16 px page gutter…)
Снимок файлов: `.work/snapshots/pdm-mobile/pdm-mobile-2026-12-28.tar.gz`

> В репозитории эта версия НЕ закоммичена — она лежит в рабочем дереве поверх `c22709e`.
> Снимок выше — точная копия файлов на момент фиксации; в рабочем дереве параллельно
> есть независимые правки `assets/footer-region-modal.html` (Region & Language), они в
> снимок не входят.

## Что эти файлы дают

Мобильная версия блока Product Description по макету RFD `11793:117231` (instance
Device=Mobile) — ниже 960 px; от 960 px страница живёт ровно как до этой работы
(двухколоночный блок, свои отступы и типографика не менялись).

## Состав версии

| Файл | Роль |
|---|---|
| `assets/product-description-mobile.js` | `ProductDescriptionMobile.render()` — собственный рендер (`pdm__*`): баннер Product Features + Paragraph-блоки. Ни одного `.pd`-класса. |
| `assets/product-description-mobile.css` | Вся мобильная регуляция: баннер, копия, сертификаты, секции карточек, переключение блоков по ширине. |
| `assets/product-top/product-features-{375,750,1125}.{avif,webp}` | Фото баннера, экспорт из макета (375×480, 0.781:1). |
| `pages/product-page.html` | Подключение модуля, данные `PD_DESKTOP_DATA` / `PD_MOBILE_DATA`, класс `certificates-host`, ритм `.pdm-mount + .mp-sec`, page-level сетка карточек в 2 колонки для ≤767. |

Десктопные файлы (`assets/product-description.js`, `assets/product-description.css`,
`assets/product-description-mount.css`) к этой версии не относятся — их правки откачены
до `HEAD`.

## Параметры версии

- **Переключение**: `body.is-pdm` (ставится JS при `innerWidth <= 959`), CSS — `< 960` мобильный блок,
  `>= 960` — родной десктопный.
- **Баннер**: без полей по бокам, ширина во весь экран, `aspect-ratio: 375/480`, скрим
  `linear-gradient(to top, #000 100%, rgb(0 0 0 / .4))`.
- **Копия описания**: по бокам 16 px на телефоне, на планшете — шаг `responsive`
  (16 на 360+, 32 на 768+).
- **Сертификаты** (≤959): гуттер секции снят, одна колонка во всю ширину; на ≤767
  дополнительно высота от контента, радиус 0.
- **Секции карточек** (≤959): слайдер — вылет за гуттер (−16) + padding 10, `overflow: visible`,
  `touch-action: pan-x`; статичные — 2 колонки через page-level правило.
- **Заголовки секций**: `--title-gap: 8px` (шаг компонента на планшете; на этой странице
  контейнер секции 358 px, поэтому базовая ветка с 0), заголовок и шеврон по гуттеру.
- **Гап между описанием и сертификатами**: 128 px (`.pdm-mount + .mp-sec`).

## Проверено на этой версии

- 390 / 768 / 959: баннер `x=0`, копия с 16 / 32, 2 колонки карточек, слайдер без маски,
  сертификаты во всю ширину, заголовки на линии, горизонтального переполнения нет,
  консоль чистая.
- 1440: двухколоночный блок, сетки 292 px, слайдер 292, отступ заголовка 32 — без изменений.

## Контрольные суммы (sha256)

```
bf4236317bb119b45b0754015154ce819223889564779657f381cabd0dda6761  assets/product-description-mobile.css
00773de65373ac0658715ff65534d54b851f40e5d40336e0c6b67b506841b5c5  assets/product-description-mobile.js
0f8e1ad987a3e6e99a821bbd3f44fda3235d86cf32c47bc0c1b509c5293a30f3  assets/product-top/product-features-mobile-375.avif
fd457e1c730fc47c6812d8bfade3c5148253c0541b437effd44716a1ac805832  assets/product-top/product-features-mobile-375.webp
856916f6e6059c7cd6c12c8c630a9ff7e759ed83122af74524885b7069fc9fef  assets/product-top/product-features-mobile-750.avif
386a0f8a3259c36616e49892e1365d510b94c3f0d1ef69fe4628475f83e1d789  assets/product-top/product-features-mobile-750.webp
41969bbb7200576d0543e01e2334048a2b23fea13ebc06052e5df4a7e1b9cb5b  assets/product-top/product-features-mobile-1125.avif
b5ece38ec6365d698f79222a6f8aaea4cafc37d29c9bbd0defd453596e02e633  assets/product-top/product-features-mobile-1125.webp
302613e4a2a91c4fd7a264bf80f4be6c403f74e08a6233103aa43b3f11c83118  pages/product-page.html
```

## Как восстановить

```bash
cd coral-eshop-stand
tar -xzf .work/snapshots/pdm-mobile/pdm-mobile-2026-12-28.tar.gz -C .
```
