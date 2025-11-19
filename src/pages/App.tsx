import { useEffect, useState, useEffectEvent } from "react"
import { Card } from "../components/card"

import './App.css'
import { CardsStorage } from "../cards"

function App() {
  const [draw, setDraw] = useState(true)
  const [sfw, setSfw] = useState(true)
  const [serial, setSerial] = useState(-1)
  const [text, setText] = useState('Pressione espaço para sortear')

  const keyboardListener = useEffectEvent(() => {
    const cards = [ ...CardsStorage.map((card, serial) => ({ ...card, serial })) ] as Array<(typeof CardsStorage)[number] & { serial: number}>;
    cards.sort(() => Math.random() - 0.5)

    window.addEventListener('keydown', (event) => {
      if (event.code === 'Space') {
        event.preventDefault()

        setDraw(false)

        setTimeout(() => {
          let card = cards.shift()

          if(!card) {
            card = { text: 'As cartas acabaram!\nIai, quem é o amigo de merda?', sfw: true, serial: -1 }
          }

          setText(card.text)
          setSfw(card.sfw)
          setSerial(card.serial)
          
          setTimeout(() => {
            setDraw(true)
          }, 200)
        }, 600)
      }
    })
  })
  
  useEffect(() => {
    keyboardListener()
  }, [])

  return (
    <main>
      <Card draw={draw} text={text} sfw={sfw} />
      <span className="serial">{serial}</span>
    </main>
  )
}

export default App
