import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useRef,
  useState,
  useCallback,
} from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

const StoreContext = createContext(null);

const CART_STORAGE_KEY = 'monodesk_cart_v1';
const WISHLIST_STORAGE_KEY = 'monodesk_wishlist_v1';
export const FREE_SHIPPING_THRESHOLD = 150;
const FLAT_SHIPPING_RATE = 12;

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, variantName, quantity = 1 } = action.payload;
      const key = `${product.id}__${variantName}`;
      const existing = state.find((item) => item.key === key);

      if (existing) {
        return state.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
            : item
        );
      }

      return [
        ...state,
        {
          key,
          productId: product.id,
          sku: product.sku,
          name: product.name,
          category: product.category,
          variantName,
          price: product.price,
          image: product.images[0],
          quantity: Math.min(99, Math.max(1, quantity)),
        },
      ];
    }

    case 'UPDATE_QTY': {
      const { key, quantity } = action.payload;
      if (quantity <= 0) {
        return state.filter((item) => item.key !== key);
      }
      return state.map((item) =>
        item.key === key
          ? { ...item, quantity: Math.min(99, quantity) }
          : item
      );
    }

    case 'REMOVE_ITEM': {
      return state.filter((item) => item.key !== action.payload.key);
    }

    case 'CLEAR_CART': {
      return [];
    }

    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], loadInitialCart);
  const [wishlist, setWishlist] = useState(loadInitialWishlist);
  const [toast, setToast] = useState({ message: '', visible: false });
  const toastTimerRef = useRef(null);
  const { user } = useAuth();

  useEffect(() => {
  if (!user) return; // stay on localStorage if logged out

  const loadWishlist = async () => {
    const { data, error } = await supabase
      .from('wishlist_items')
      .select('product_id')
      .eq('user_id', user.id);

    if (!error && data) {
      setWishlist(data.map((row) => row.product_id));
    }
  };

  loadWishlist();
}, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [wishlist]);

  const showToast = useCallback((message) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ message, visible: true });
    toastTimerRef.current = setTimeout(() => {
      setToast({ message: '', visible: false });
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const addToCart = useCallback(
    (product, variantName, quantity = 1) => {
      const chosenVariant =
        variantName || product.variants?.[0]?.name || 'Standard';
      dispatch({
        type: 'ADD_ITEM',
        payload: { product, variantName: chosenVariant, quantity },
      });
      showToast(`Added ${product.name} (${chosenVariant}) to cart`);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((key, quantity) => {
    dispatch({ type: 'UPDATE_QTY', payload: { key, quantity } });
  }, []);

  const removeFromCart = useCallback(
    (key, name) => {
      dispatch({ type: 'REMOVE_ITEM', payload: { key } });
      if (name) {
        showToast(`Removed ${name} from cart`);
      }
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  // Wishlist Helpers
  const toggleWishlist = async (productId) => {
  const exists = wishlist.includes(productId);

  // Update UI immediately
  setWishlist((prev) =>
    exists ? prev.filter((id) => id !== productId) : [...prev, productId]
  );

  // Sync with Supabase if logged in
  if (user) {
    if (exists) {
      await supabase
        .from('wishlist_items')
        .delete()
        .eq('user_id', user.id)
        .eq('product_id', productId);
    } else {
      await supabase.from('wishlist_items').insert({
        user_id: user.id,
        product_id: productId,
      });
    }
  }
};

  const isWishlisted = useCallback(
    (productId) => wishlist.includes(productId),
    [wishlist]
  );

  const clearWishlist = useCallback(() => {
    setWishlist([]);
    showToast('Cleared wishlist');
  }, [showToast]);

  // Derived Totals
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : FLAT_SHIPPING_RATE;
  const total = subtotal + shipping;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        subtotal,
        shipping,
        total,
        amountToFreeShipping,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        wishlist,
        wishlistCount,
        toggleWishlist,
        isWishlisted,
        clearWishlist,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside a <StoreProvider>');
  }
  return ctx;
}