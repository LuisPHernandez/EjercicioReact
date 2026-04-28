import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import ItemDetail from "./pages/ItemDetail"
import Items from "./pages/Items"
import NotFound from "./pages/NotFound"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/items" element={<Items />} />
        <Route path="/items/:id" element={<ItemDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App