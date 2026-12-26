import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { uiC3VitePlugin } from '@coralclub/c3/plugin'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Совместимость вывода с C3 0.100.5: этот плагин не удаляет CSS уже используемых
// элементов окна. Вся логика самого окна и списков остаётся из установленного пакета.
const stylesCompat = {
    name: 'language-styles-postcss-compat',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
      // Минификатор Vite режет :is(.ghost, .neutral) в !important-правиле и
      // оставляет вне вложенного fallback правил пакета. Та же семантика:
      // применяем к двум отдельным классам, чтобы не выпасть на этапе PostCSS.
      const selectors = ['.c3-button--ghost', '.c3-palette--neutral'].map(variant =>
        `.lang-window .c3-button${variant} .c3-button__label{color:rgb(var(--c3-st-content-foreground-color-neutral-primary))!important}`)
      // C3 style main 0.100.5 does not declare all opacity aliases that its own
      // component recipes consume (e.g. Image's default inherits neutral primary).
      // Keep the solid tokens opaque rather than inheriting the initial value of
      // the universal opacity reset. These are only explicit aliases from the same
      // package; no new palette values are introduced.
      const ink = '.c3-main,.c3-main *,.c3-main *::before,.c3-main *::after{--c3-st-content-foreground-color-neutral-primary-opacity:1;--c3-st-content-foreground-color-neutral-secondary-opacity:1;--c3-st-content-background-color-default-solid-normal-opacity:1;--c3-st-content-foreground-color-primary-primary-opacity:1}'
      for (const file of Object.values(bundle)) if (file.fileName.endsWith('.css')) {
        let css = String(file.source)
        css += ink
        const needle = '.lang-window .c3-button:is(.c3-button--ghost,.c3-palette--neutral) .c3-button__label'
        if (css.includes(needle)) css = css.replace(needle, selectors.join('}'))
        if (!css.includes(selectors[0])) css += selectors.join('')
        // C3 actionSheet задаёт inset и padding для .c3-window через var; не даём
        // UA-стилю нативного <dialog> применить эти правила к сверстанному компоненту.
        css += '.lang-window.lang-dialog{position:relative;overflow:hidden;inset:auto;block-size:auto;min-block-size:0;max-block-size:none;margin:0;padding:0;content-visibility:visible;transform:none;opacity:1}'
        file.source = css
      }
      },
    }
};
export default defineConfig(({ command }) => {
  if (command === 'serve') return {
    base: './',
    define: { windowStyles: JSON.stringify(readFileSync(new URL('.window-styles.css', import.meta.url), 'utf8')) },
    // Порядок обязателен: uiC3VitePlugin перехватывает SFC до компиляции vue().
    plugins: [uiC3VitePlugin(), vue(), stylesCompat],
  };
  // Общий HTML стенда имеет собственный Vue и устаревший слой C3. Монтируем
  // новый компонент в его собственный root отдельного iframe, не подменяя #app.
  return {
    base:'./',
    define: { windowStyles: JSON.stringify(readFileSync(new URL('.window-styles.css', import.meta.url), 'utf8')) },
    plugins:[uiC3VitePlugin(), vue(), stylesCompat],
    build: {
      outDir: 'dist',
      cssCodeSplit: false, assetsInlineLimit:102400,
      rollupOptions: {
        input: {
          regionLanguage: resolve(import.meta.dirname, 'index.html'),
          footerRegion: resolve(import.meta.dirname, 'src/footer-region.html')
        output: {
          entryFileNames: 'assets/region-language.js',
          inlineDynamicImports: true,
          assetFileNames: 'assets/region-language-[name][extname]',
        }
      }
    }
  };
});
