const cards = [...document.querySelectorAll('article')]
const input = document.querySelector('#q')
const nav = document.querySelector('nav')
const groups = [...new Set(cards.map(card => card.dataset.group))]
let active = groups[0]

for (const group of groups) {
  const button = document.createElement('button')
  button.textContent = group
  button.onclick = () => {
    input.value = ''
    location.hash = encodeURIComponent(group)
    active = group
    render()
  }
  nav.append(button)
}

function render() {
  const term = input.value.trim().toLowerCase()
  let count = 0
  for (const button of nav.children) {
    button.setAttribute('aria-pressed', !term && button.textContent === active)
  }
  for (const card of cards) {
    for (const mark of card.querySelectorAll('mark[data-hit]')) {
      mark.replaceWith(mark.textContent)
    }
    card.normalize()
    card.hidden = term ? !card.textContent.toLowerCase().includes(term) : card.dataset.group !== active
    if (card.hidden) continue
    count++
    if (!term) continue
    const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT)
    const nodes = []
    while (walker.nextNode()) nodes.push(walker.currentNode)
    for (const node of nodes) {
      const text = node.data
      let start = 0
      const fragment = document.createDocumentFragment()
      for (const match of text.matchAll(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'))) {
        const mark = document.createElement('mark')
        mark.dataset.hit = ''
        mark.textContent = match[0]
        fragment.append(text.slice(start, match.index), mark)
        start = match.index + match[0].length
      }
      if (start) {
        fragment.append(text.slice(start))
        node.replaceWith(fragment)
      }
    }
  }
  document.querySelector('#count').textContent = (term ? '検索結果' : 'NOTES') + ' / ' + count
  document.querySelector('#empty').hidden = count > 0
  document.querySelector('#video').hidden = !!term || active !== 'Drums'
}

function openCategory() {
  active = groups.find(group => encodeURIComponent(group) === location.hash.slice(1)) || groups[0]
  input.value = ''
  render()
}
window.addEventListener('hashchange', openCategory)
input.addEventListener('input', render)
openCategory()
