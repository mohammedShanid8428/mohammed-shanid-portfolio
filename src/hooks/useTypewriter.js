import { useEffect, useState } from 'react'

export default function useTypewriter(words, speed = 80, pause = 1800) {
  const [text, setText] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIdx]
    const typed = !deleting && text === word
    const erased = deleting && text === ''
    const delay = typed ? pause : deleting ? speed / 2 : speed

    const timer = setTimeout(() => {
      if (typed) setDeleting(true)
      else if (erased) {
        setDeleting(false)
        setWordIdx((i) => (i + 1) % words.length)
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)))
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [text, deleting, wordIdx, words, speed, pause])

  return text
}