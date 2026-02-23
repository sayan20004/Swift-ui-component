import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage';
import ComponentsPage from './pages/ComponentsPage';
import ComponentDetailPage from './pages/ComponentDetailPage';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import './index.css';

export default function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<HomePage />} />
                    <Route path="components" element={<ComponentsPage />} />
                    <Route path="components/:id" element={<ComponentDetailPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
