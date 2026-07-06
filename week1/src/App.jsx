import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Sep Project Learning React</h1>
    <button>Click</button>
    <ShowText name={'Nasa'} age={25}></ShowText>
    <ShowText name={'ALD'} age={34}></ShowText>
    </>
  )

  function ShowText({name,age}){
    return (
  <>
  <h3>This is for components</h3>
  <p>{name}</p>

  <h3>{age}</h3>
  </>
    )
  }
}

export default App
