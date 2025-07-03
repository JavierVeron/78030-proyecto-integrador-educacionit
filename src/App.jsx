import Alta from "./components/Alta"
import Banner from "./components/Banner"
import CarritoDeCompras from "./components/CarritoDeCompras"
import Catalogo from "./components/Catalogo"
import Header from "./components/Header"
import { BrowserRouter, Routes, Route } from "react-router-dom"

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Banner />
        <Header />
        <Routes>
          <Route path="/" element={<Catalogo />} />
          <Route path="/productos" element={<Catalogo />} />
          <Route path="/productos/:id" element={<Catalogo />} />
          <Route path="/alta" element={<Alta />} />
          <Route path="/carrito" element={<CarritoDeCompras />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App