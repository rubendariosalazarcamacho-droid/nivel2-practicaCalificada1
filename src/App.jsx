import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import MainContainer from './componentes/MainContainer'
import Encabezado from './componentes/Encabezado'
import Footer from './componentes/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className=''>

      <Encabezado/>
      <MainContainer/>
      <Footer/>

    </div>
      
    </>
  )
}

export default App
