const GLYPHS = '!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

// Morphs an element's text into `text` through random glyphs. Returns a cancel function.
export function scrambleTo(el, text) {
  const from = el.textContent
  const length = Math.max(from.length, text.length)
  const queue = Array.from({ length }, (_, i) => {
    const start = Math.floor(Math.random() * 16)
    return { from: from[i] || '', to: text[i] || '', start, end: start + 10 + Math.floor(Math.random() * 18) }
  })

  let frame = 0
  let raf = 0
  const update = () => {
    let out = ''
    let done = 0
    for (const q of queue) {
      if (frame >= q.end) {
        done++
        out += q.to
      } else if (frame >= q.start) {
        out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      } else {
        out += q.from
      }
    }
    el.textContent = out
    if (done < queue.length) {
      frame++
      raf = requestAnimationFrame(update)
    }
  }
  update()
  return () => cancelAnimationFrame(raf)
}
