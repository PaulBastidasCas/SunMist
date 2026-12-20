import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Catalog from './pages/Catalog.jsx'
import ProductPage from './pages/ProductPage.jsx'
import { KitBuilder, KitsIndex } from './pages/Kits.jsx'
import Tracking from './pages/Tracking.jsx'
import Club from './pages/Club.jsx'
import Checkout, { OrderConfirmed } from './pages/Checkout.jsx'
import Shipping from './pages/Shipping.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalog />} />
        <Route path="/producto/:slug" element={<ProductPage />} />
        <Route path="/kits" element={<KitsIndex />} />
        <Route path="/kits/:id" element={<KitBuilder />} />
        <Route path="/seguimiento" element={<Tracking />} />
        <Route path="/club" element={<Club />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/pedido/:code" element={<OrderConfirmed />} />
        <Route path="/envios" element={<Shipping />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
