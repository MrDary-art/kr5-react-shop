import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { products } from "../data/products";
import { extras } from "../data/extras";

const STORAGE_KEY = "flora-react-shop-v1";
const ShopContext = createContext(null);

const promoRules = {
  FLOWERS10: { percent: 10, label: "−10% на букеты" },
  FLORA15: { percent: 15, label: "−15% на заказ" }
};

const defaultState = { cart: [], extras: [], promoCode: "", lastOrder: null };

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { ...defaultState, ...stored };
  } catch {
    return defaultState;
  }
}

export function ShopProvider({ children }) {
  const [shop, setShop] = useState(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(shop));
  }, [shop]);

  const productLines = shop.cart.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return product ? [{ ...product, lineType: "product", quantity: item.quantity }] : [];
  });
  const extraLines = shop.extras.flatMap((item) => {
    const extra = extras.find((entry) => entry.id === item.id);
    return extra ? [{ ...extra, lineType: "extra", quantity: item.quantity }] : [];
  });
  const lines = [...productLines, ...extraLines];
  const subtotal = lines.reduce((total, line) => total + line.price * line.quantity, 0);
  const promo = promoRules[shop.promoCode] ?? null;
  const discount = promo ? Math.round(subtotal * promo.percent / 100) : 0;

  const value = useMemo(() => ({
    cart: shop.cart,
    lines,
    promoCode: shop.promoCode,
    promo,
    subtotal,
    discount,
    lastOrder: shop.lastOrder,
    cartCount: lines.reduce((total, line) => total + line.quantity, 0),
    addProduct(productId) {
      setShop((current) => ({
        ...current,
        cart: current.cart.some((item) => item.id === productId)
          ? current.cart.map((item) => item.id === productId ? { ...item, quantity: item.quantity + 1 } : item)
          : [...current.cart, { id: productId, quantity: 1 }]
      }));
    },
    changeProductQuantity(productId, delta) {
      setShop((current) => ({
        ...current,
        cart: current.cart
          .map((item) => item.id === productId ? { ...item, quantity: item.quantity + delta } : item)
          .filter((item) => item.quantity > 0)
      }));
    },
    addExtra(extraId) {
      setShop((current) => ({
        ...current,
        extras: current.extras.some((item) => item.id === extraId)
          ? current.extras.map((item) => item.id === extraId ? { ...item, quantity: item.quantity + 1 } : item)
          : [...current.extras, { id: extraId, quantity: 1 }]
      }));
    },
    changeExtraQuantity(extraId, delta) {
      setShop((current) => ({
        ...current,
        extras: current.extras
          .map((item) => item.id === extraId ? { ...item, quantity: item.quantity + delta } : item)
          .filter((item) => item.quantity > 0)
      }));
    },
    applyPromo(code) {
      const normalized = code.trim().toUpperCase();
      if (!promoRules[normalized]) return { ok: false, message: "Такого промокода нет. Попробуйте FLOWERS10 или FLORA15." };
      setShop((current) => ({ ...current, promoCode: normalized }));
      return { ok: true, message: promoRules[normalized].label };
    },
    clearPromo() {
      setShop((current) => ({ ...current, promoCode: "" }));
    },
    createOrder(formData) {
      const deliveryFee = formData.fulfillment === "delivery" && subtotal - discount < 5000 ? 490 : 0;
      const order = {
        id: `FL-${Date.now().toString().slice(-6)}`,
        createdAt: new Date().toISOString(),
        statusIndex: 0,
        formData,
        lines,
        subtotal,
        discount,
        deliveryFee,
        total: subtotal - discount + deliveryFee,
        promoCode: shop.promoCode,
        review: null
      };
      setShop((current) => ({ ...current, cart: [], extras: [], promoCode: "", lastOrder: order }));
      return order;
    },
    advanceOrderStatus() {
      setShop((current) => current.lastOrder && current.lastOrder.statusIndex < 3
        ? { ...current, lastOrder: { ...current.lastOrder, statusIndex: current.lastOrder.statusIndex + 1 } }
        : current);
    },
    addReview(review) {
      setShop((current) => current.lastOrder
        ? { ...current, lastOrder: { ...current.lastOrder, review } }
        : current);
    }
  }), [shop, lines, subtotal, discount, promo]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used inside ShopProvider");
  return context;
}
