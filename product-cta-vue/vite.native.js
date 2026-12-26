// One native Vue/C3Button asset for the real product subheader. C3 CSS stays
// separate so it can be attached to the same shadow root as the mount.
import {fileURLToPath} from 'node:url'
import vue from '../../coral-hero-vue/node_modules/@vitejs/plugin-vue/dist/index.mjs'
import {uiC3VitePlugin} from '../../coral-hero-vue/node_modules/@coralclub/c3/dist/library/plugin.js'

const hero=new URL('../../coral-hero-vue/',import.meta.url)
const local=(path)=>fileURLToPath(new URL('node_modules/'+path,hero))
const build=uiC3VitePlugin({style:false,component:true})
export default {
  root:fileURLToPath(new URL('.',import.meta.url)),base:'./',
  plugins:[build,vue()],
  css:{preprocessorOptions:{scss:{importers:[{findFileUrl(url){if(!url.startsWith('@coralclub/c3/'))return;return new URL(url.slice('@coralclub/c3/'.length),'file://'+local('@coralclub/c3')+'/')}}]}}},
  resolve:{alias:[
    {find:/^vue$/,replacement:local('vue/dist/vue.runtime.esm-bundler.js')},
    {find:'@coralclub/c3/C3Button',replacement:local('@coralclub/c3/dist/library/C3Button.js')},
    {find:'@coralclub/c3/style.css',replacement:local('@coralclub/c3/dist/styles/Ui/main.css')},
    {find:'@coralclub/c3',replacement:local('@coralclub/c3')},
    {find:'@dxtmisha/functional',replacement:local('@dxtmisha/functional')},
  ]},
  define:{'process.env.NODE_ENV':'"production"',__VUE_OPTIONS_API__:'true',__VUE_PROD_DEVTOOLS__:'false',__VUE_PROD_HYDRATION_MISMATCH_DETAILS__:'false'},
  build:{outDir:'dist-native',emptyOutDir:true,cssCodeSplit:true,assetsInlineLimit:500000,modulePreload:{polyfill:false},rollupOptions:{input:{native:fileURLToPath(new URL('./src/native-entry.js',import.meta.url))},output:{inlineDynamicImports:true,entryFileNames:'assets/[name].js',assetFileNames:'assets/[name][extname]'}}},
}
