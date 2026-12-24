// @coralclub/c3/style.css экспортирует токены и общие классы, но не подключает
// styleToken.css внутренней оболочки Window и пунктов списка. Это обход
// состояния пакета 0.100.5 на диске, никаких новых/скопированных правил C3 нет:
// используем CSS, установленный в самом пакете. При обновлении проверить импорт.
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const project = join(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)
const pkg = join(dirname(require.resolve('@coralclub/c3/style.css')), '..', '..')
for (const name of ['Window', 'ListItem', 'TabItem', 'TabsNavigation', 'HorizontalScroll', 'Button']) {
  const src = join(pkg, 'components', 'Ui', name, 'styleToken.css')
  const css = readFileSync(src, 'utf8')
  // Неймспейсим только компоненты из пакета, чтобы scoped .lang-* не попадал под
  // правила размещения всплывающего c3-window, и чтобы не задеть чужие окна страницы.
  const scoped = css.replace(/\.c3-window(?![-\w])/g, '.c3-window.lang-window')
  // scoped CSS к отрисованным кнопкам C3 не применяется, когда Button не HTML
  // напрямую в шаблоне. Ниже — только цвета базовых лейблов кнопок в нашем окне.
  if (name === 'Button') {
    process.stdout.write(`\n${css}\n.lang-window .c3-button:is(.c3-button--ghost,.c3-palette--neutral) .c3-button__label { color: rgb(var(--c3-st-content-foreground-color-neutral-primary)) !important; }\n`)
    continue
  }
  if (name === 'Window') {
    // Токен из actionSheet содержит их собственный отступ и не должен
    // унаследоваться нативным <dialog> (его UA-стиль — position:absolute).
    process.stdout.write(`\n/* @coralclub/c3: ${src.split('/node_modules/').pop()} */\n${scoped}\n.lang-window.lang-dialog{position:relative;overflow:hidden;inset:auto;block-size:auto;min-block-size:0;max-block-size:none;margin:0;padding:0;content-visibility:visible;transform:none;opacity:1}\n`)
    continue
  }
  process.stdout.write(`\n/* @coralclub/c3: ${src.split('/node_modules/').pop()} */\n${scoped}`)
}
