/**
 * App.jsx
 * Root component. Sets up global context providers (SavedContext, PipelineContext),
 * the persistent Navbar, and all client-side routes. Also renders a shared footer
 * with the customs disclaimer shown on every page.
 */
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SavedProvider } from './context/SavedContext';
import { PipelineProvider } from './context/PipelineContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import ProductDetailPage from './pages/ProductDetailPage';
import SuppliersPage from './pages/SuppliersPage';
import SupplierDetailPage from './pages/SupplierDetailPage';
import CalculatorPage from './pages/CalculatorPage';
import SavedPage from './pages/SavedPage';
import PipelinePage from './pages/PipelinePage';

function App() {
  return (
    <BrowserRouter>
      <SavedProvider>
        <PipelineProvider>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/browse" element={<BrowsePage />} />
              <Route path="/products/:id" element={<ProductDetailPage />} />
              <Route path="/suppliers" element={<SuppliersPage />} />
              <Route path="/suppliers/:id" element={<SupplierDetailPage />} />
              <Route path="/calculator" element={<CalculatorPage />} />
              <Route path="/saved" element={<SavedPage />} />
              <Route path="/pipeline" element={<PipelinePage />} />
              <Route path="*" element={
                <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
                  <h1>404 — Page not found</h1>
                  <a href="/" style={{ color: 'var(--primary)', marginTop: '1rem', display: 'inline-block' }}>Go Home</a>
                </div>
              } />
            </Routes>
          </main>
          <footer style={{ background: 'white', borderTop: '1px solid var(--border)', padding: '1.5rem', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <p>🇬🇭 GhanaSource — Product Sourcing Platform for Ghana Entrepreneurs</p>
            <p style={{ marginTop: '0.25rem' }}>Duty rates are estimates. Always verify with a licensed Ghana Customs broker (CEPS).</p>
          </footer>
        </PipelineProvider>
      </SavedProvider>
    </BrowserRouter>
  );
}

export default App;
