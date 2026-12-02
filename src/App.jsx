import { useLayoutEffect } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ShopProvider } from "./context/ShopContext";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import NotFoundPage from "./pages/NotFoundPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function LegacyRedirect({ to }) {
  const { search } = useLocation();
  return <Navigate to={{ pathname: to, search }} replace />;
}

function LegacyProductRedirect() {
  const { search } = useLocation();
  const productId = new URLSearchParams(search).get("id");
  const destination = /^\d+$/.test(productId ?? "") ? `/catalog/${productId}` : "/catalog";
  return <Navigate to={destination} replace />;
}

function Layout() {
  const focusMainContent = () => document.getElementById("main-content")?.focus();

  return <><ScrollToTop /><button className="skip-link" type="button" onClick={focusMainContent}>К основному содержанию</button><Header /><main id="main-content" tabIndex="-1"><Outlet /></main><Footer /></>;
}

export default function App() {
  return (
    <ShopProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="catalog" element={<CatalogPage />} />
          <Route path="catalog/:productId" element={<ProductPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="order" element={<CheckoutPage />} />
          <Route path="order/success" element={<OrderSuccessPage />} />
          <Route path="index.html" element={<LegacyRedirect to="/" />} />
          <Route path="catalog.html" element={<LegacyRedirect to="/catalog" />} />
          <Route path="cart.html" element={<LegacyRedirect to="/cart" />} />
          <Route path="bag.html" element={<LegacyRedirect to="/cart" />} />
          <Route path="order.html" element={<LegacyRedirect to="/order" />} />
          <Route path="product.html" element={<LegacyProductRedirect />} />
          <Route path="saved.html" element={<LegacyRedirect to="/catalog" />} />
          <Route path="about.html" element={<LegacyRedirect to="/" />} />
          <Route path="contacts.html" element={<LegacyRedirect to="/" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </ShopProvider>
  );
}
