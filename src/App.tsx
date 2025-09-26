import { Route, Routes } from 'react-router-dom'
import './App.css'
import NavBarComponent from './components/navbar'
import ProductosList from './pages/productos/list'

function App() {

  return (
    <>
      <NavBarComponent></NavBarComponent>
      <Routes>
        <Route path='/lista' element={<ProductosList />} />
      </Routes>
    </>
  )
}

export default App
