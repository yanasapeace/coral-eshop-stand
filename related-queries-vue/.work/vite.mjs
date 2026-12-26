import { build } from '../../../coral-hero-vue/node_modules/vite/dist/node/index.js'
import vue from '../../../coral-hero-vue/node_modules/@vitejs/plugin-vue/dist/index.mjs'
import { resolve } from 'node:path'

// Build the Related queries block from actual C3 Chip components and their published styles.
export default {
  configFile:false,
  root: resolve(import.meta.dirname,'..'),
  plugins:[vue()],
  resolve:{alias:[
    { find:'@coralclub/c3', replacement:resolve(import.meta.dirname,'../../../coral-hero-vue/node_modules/@coralclub/c3') },
    { find:/^vue$/, replacement:resolve(import.meta.dirname,'../../../coral-hero-vue/node_modules/vue/dist/vue.esm-bundler.js') }
  ]},
  build:{
    outDir:resolve(import.meta.dirname,'../dist'),
    emptyOutDir:true, cssCodeSplit:false, modulePreload:{polyfill:false},
    rollupOptions:{
      input:resolve(import.meta.dirname,'src/main.js'),
      output:{entryFileNames:'related-queries.js',assetFileNames:'[name][extname]',inlineDynamicImports:true}
    }
  }
}
