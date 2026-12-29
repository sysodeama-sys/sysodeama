import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { useState } from 'react';
import ScrollToTop from './components/ScrollToTop';
import Layout from './components/Layout';
import Home from './components/Home';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import ProjectDetail from './components/ProjectDetail';
// import Pricing from './components/Pricing';
import Contact from './components/Contact';
import OurProducts from './components/OurProducts';
import ProductDetail from './components/ProductDetail';
import FAQ from './components/FAQ';
import NotFound from './components/NotFound';

function App() {
  // const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:slug" element={<ProjectDetail />} />
          <Route path="/products" element={<OurProducts />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/ourproducts" element={<Navigate to="/products" replace />} />
          {/* <Route path="/pricing" element={<Pricing setSelectedPlan={setSelectedPlan} />} /> */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
