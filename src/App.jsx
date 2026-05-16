import { useState } from 'react'
import Header from './components/Header/Header'
import ImageSlider from './components/Slider/Slider'
import Sidebar from './components/Sidebar/Sidebar'
import Product from './pages/Product'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <div style={{ display: "flex"}}>
        <Sidebar />
        <div>
          <ImageSlider />
          <Product />
        </div>
      </div>
    </>
  )
}

export default App
