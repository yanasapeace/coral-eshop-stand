// Catalog glyphs used by the isolated preview, including the demo attachment.
// Register before mounting the standalone HTML entry; use the package c3MakeIcons()
// when integrating the Vue SFC into a complete C3 application.
import { Icons } from '@dxtmisha/functional'
import cart from '@coralclub/c3/dist/media/icons/cart-01.svg.js'
import edit from '@coralclub/c3/dist/media/icons/edit-01.svg.js'
import close from '@coralclub/c3/dist/media/icons/x-md.svg.js'
import menu from '@coralclub/c3/dist/media/icons/maximize.svg.js'
import share from '@coralclub/c3/dist/media/icons/share-01.svg.js'
import copy from '@coralclub/c3/dist/media/icons/copy.svg.js'
import heart from '@coralclub/c3/dist/media/icons/heart.svg.js'

export function c3MakeIcons() {
  for (const [name, path] of Object.entries({ 'cart-01': cart, 'edit-01': edit, 'x-md': close, maximize: menu, 'share-01': share, copy, heart })) {
    Icons.add(name, async () => path)
  }
}
