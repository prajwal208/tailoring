import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Jigjog from './pages/Jigjog'
import Picofall from './pages/Picofall'
import Alteration from './pages/Alteration'
import Contact from './pages/Contact'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="jigjog" element={<Jigjog />} />
          <Route path="picofall" element={<Picofall />} />
          <Route path="alteration" element={<Alteration />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
