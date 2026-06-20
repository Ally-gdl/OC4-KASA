import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage';

import PropertyPage from '../pages/PropertyPage/PropertyPage';

function Router() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/property/:id" element={<PropertyPage />} />

        <Route path="/404" element={<NotFoundPage />} />

        <Route path="*" element={<NotFoundPage />} />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default Router;
