import { createApp } from 'vue'
import '@coralclub/c3/style.css'
import { C3Button } from '@coralclub/c3/C3Button'
import { c3MakeIcons } from './icons.js'
import './embed.js'
import ProductCtaStand from './ProductCtaStand.vue'

c3MakeIcons()
createApp(ProductCtaStand).component('C3Button', C3Button).mount('#productCtaStand')

