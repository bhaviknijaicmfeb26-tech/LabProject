import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    <h1>Login Form</h1>

    <form action="" method='POST'>
      <input type="email" placeholder='enter email' />
      <br />
      <br />
      <input type="password" placeholder='enter password'  />
      <br /><br />
      <p>Remeber Me</p>
      <input type="checkbox"/>
      <br /><br />
      <button>Login</button>
    </form>
    </>
  )
}

export default App
