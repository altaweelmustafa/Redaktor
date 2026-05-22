import { Extension } from '@tiptap/core'
import { InputRule } from '@tiptap/core'

export const AllahRule = Extension.create({
  name: 'allahRule',

  addInputRules() {
    return [
      new InputRule({
        find: /الله/g,
        handler: ({ state, range, match }) => {
          const { tr } = state
          tr.replaceWith(range.from, range.to, state.schema.text('اللَّه'))
        }
      })
    ]
  }
})
