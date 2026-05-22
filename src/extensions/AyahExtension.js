import { Node, mergeAttributes } from '@tiptap/core'
import { VueNodeViewRenderer } from '@tiptap/vue-3'
import AyahNode from '../components/AyahNode.vue'

const SINGLE_REGEX = /(\d+):(\d+)$/
const RANGE_REGEX = /(\d+):(\d+)-(\d+)$/
const SURAH_REGEX = /s:(\d+)$/

export const AyahExtension = Node.create({
  name: 'ayahNode',
  group: 'inline',
  inline: true,
  atom: true,

  addAttributes() {
    return {
      ayah: { default: null },
      surah: { default: null },
      text: { default: '' },
    }
  },

  parseHTML() {
    return [{ tag: 'span[data-ayah-node]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes, { 'data-ayah-node': '' })]
  },

  addNodeView() {
    return VueNodeViewRenderer(AyahNode)
  },

  addKeyboardShortcuts() {
    return {
      Enter: () => {
        const { state, dispatch } = this.editor.view
        const { $from } = state.selection
        const lineText = $from.parent.textContent

        const surahMatch = lineText.match(SURAH_REGEX)
        if (surahMatch) {
          const surahId = surahMatch[1]
          const matchStr = surahMatch[0]
          const matchStart = $from.start() + lineText.indexOf(matchStr)
          dispatch(state.tr.delete(matchStart, matchStart + matchStr.length))
          fetchSurah(surahId).then(ayat => {
            insertBlock(this.editor.view, ayat, surahId)
          })
          return true
        }

        console.log('lineText:', lineText)
        console.log('surahMatch:', lineText.match(SURAH_REGEX))
        console.log('SURAH_REGEX:', SURAH_REGEX)

        const rangeMatch = lineText.match(RANGE_REGEX)
        if (rangeMatch) {
          const [, surahId, start, end] = rangeMatch
          const matchStr = rangeMatch[0]
          const matchStart = $from.start() + lineText.indexOf(matchStr)
          dispatch(state.tr.delete(matchStart, matchStart + matchStr.length))
          fetchRange(surahId, parseInt(start), parseInt(end)).then(ayat => {
            insertBlock(this.editor.view, ayat, surahId)
          })
          return true
        }

        const singleMatch = lineText.match(SINGLE_REGEX)
        if (singleMatch) {
          const ayah = singleMatch[1]
          const surah = singleMatch[2]
          const matchStr = singleMatch[0]
          const matchStart = $from.start() + lineText.indexOf(matchStr)
          dispatch(state.tr.delete(matchStart, matchStart + matchStr.length))
          fetchSingle(surah, ayah).then(text => {
            insertSingleNode(this.editor.view, text, surah, ayah)
          })
          return true
        }

        return false
      }
    }
  }
})

function insertSingleNode(view, text, surah, ayah) {
  const node = view.state.schema.nodes.ayahNode.create({ text, surah, ayah })
  const pos = view.state.selection.from
  view.dispatch(view.state.tr.insert(pos, node))
}

function insertBlock(view, ayat, surahId) {
  if (!ayat.length) return

  const combined = ayat
    .map(a => {
      return `${a.text_uthmani} \u06DD`
    })
    .join('  ')

  const firstAyah = ayat[0].ayah_number
  const lastAyah = ayat[ayat.length - 1].ayah_number
  const ayahLabel = firstAyah === lastAyah
    ? String(firstAyah)
    : `${firstAyah}–${lastAyah}`

  const node = view.state.schema.nodes.ayahNode.create({
    text: combined,
    surah: surahId,
    ayah: ayahLabel,
  })
  const pos = view.state.selection.from
  view.dispatch(view.state.tr.insert(pos, node))
}

// function toAr(n) {
//   return n.toString().replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d])
// }

// ── API fetchers ──────────────────────────────
const BASE = () => window.__API_BASE__
const KEY = () => window.__API_KEY__

async function fetchSingle(surah, ayah) {
  try {
    const res = await fetch(`${BASE()}/ayah/${surah}/${ayah}`, { headers: { 'x-api-key': KEY() } })
    const data = await res.json()
    return data.text_uthmani || `[${ayah}:${surah}]`
  } catch { return `[${ayah}:${surah}]` }
}

async function fetchRange(surah, start, end) {
  try {
    const promises = []
    for (let i = start; i <= end; i++) {
      promises.push(
        fetch(`${BASE()}/ayah/${surah}/${i}`, { headers: { 'x-api-key': KEY() } })
          .then(r => r.json())
          .then(d => ({ text_uthmani: d.text_uthmani, ayah_number: i }))
      )
    }
    return await Promise.all(promises)
  } catch { return [] }
}

async function fetchSurah(surahId) {
  try {
    const res = await fetch(
      `${BASE()}/surah/${surahId}/ayat?limit=100`,
      { headers: { 'x-api-key': KEY() } }
    )
    const ayat = await res.json()
    console.log('first ayah text:', ayat[0]?.text_uthmani)
    return ayat.map(a => ({
      text_uthmani: a.text_uthmani,
      ayah_number: a.ayah_number,
      sajdah: a.sajdah
    }))
  } catch { return [] }
}

