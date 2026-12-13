import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { CartDrawer } from './components/CartDrawer';
import { CommercialInfoSection } from './components/CommercialInfoSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LocationsSection } from './components/LocationsSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { STORE_UNITS } from './data/business';
import {
  CartItem,
  MenuItem,
  OrderCustomerDetails,
  SelectedAddon,
} from './types/order';
import { calculateCartSubtotal } from './utils/whatsapp';

const CART_STORAGE_KEY = 'ruckus_alfenas_cart_v1';
const CUSTOMER_STORAGE_KEY = 'ruckus_alfenas_customer_v1';

const DEFAULT_CUSTOMER_DETAILS: OrderCustomerDetails = {
  fulfillment: 'delivery',
  customerName: '',
  pickupUnitId: STORE_UNITS[0].id,
  streetAddress: '',
  neighborhood: '',
  reference: '',
  paymentMethod: 'pix',
  cashChangeFor: '',
  generalNotes: '',
};

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialCustomer(): OrderCustomerDetails {
  try {
    const raw = localStorage.getItem(CUSTOMER_STORAGE_KEY);
    if (!raw) return DEFAULT_CUSTOMER_DETAILS;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_CUSTOMER_DETAILS, ...parsed };
  } catch {
    return DEFAULT_CUSTOMER_DETAILS;
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [customerDetails, setCustomerDetails] = useState<OrderCustomerDetails>(
    loadInitialCustomer
  );
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(
        CUSTOMER_STORAGE_KEY,
        JSON.stringify(customerDetails)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [customerDetails]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => calculateCartSubtotal(cartItems),
    [cartItems]
  );

  const handleAddToCart = (
    item: MenuItem,
    quantity: number,
    selectedAddons: SelectedAddon[],
    itemNote: string
  ) => {
    const addonKey = selectedAddons
      .map((a) => a.id)
      .sort()
      .join('|');
    const normalizedNote = itemNote.trim().toLowerCase();
    const compositeId = `${item.id}::${addonKey}::${normalizedNote}`;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => entry.cartItemId === compositeId
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      return [
        ...prev,
        {
          cartItemId: compositeId,
          productId: item.id,
          name: item.name,
          unitPrice: item.price,
          quantity,
          selectedAddons,
          itemNote: itemNote.trim() || undefined,
          image: item.image,
        },
      ];
    });

    setToastMessage(`${item.name} adicionado ao pedido.`);
  };

  const handleQuickAdd = (item: MenuItem) => {
    handleAddToCart(item, 1, [], '');
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleUpdateDetails = (updates: Partial<OrderCustomerDetails>) => {
    setCustomerDetails((prev) => ({ ...prev, ...updates }));
  };

  const handleHeroOrderClick = () => {
    if (cartItems.length > 0) {
      setIsCartOpen(true);
      return;
    }
    const menuEl = document.getElementById('cardapio');
    menuEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOrderPickupAtUnit = (unitId: string) => {
    setCustomerDetails((prev) => ({
      ...prev,
      fulfillment: 'pickup',
      pickupUnitId: unitId,
    }));
    if (cartItems.length > 0) {
      setIsCartOpen(true);
    } else {
      const menuEl = document.getElementById('cardapio');
      menuEl?.scrollIntoView({ behavior: 'smooth' });
      setToastMessage('Unidade de retirada selecionada. Escolha seus itens no cardápio.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0C0B] text-[#F2EAE0] pb-14 md:pb-0">
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        <Hero onOrderClick={handleHeroOrderClick} />
        <MenuSection
          onSelectItem={(item) => setSelectedProduct(item)}
          onQuickAdd={handleQuickAdd}
        />
        <AboutSection />
        <LocationsSection onOrderPickupAtUnit={handleOrderPickupAtUnit} />
        <CommercialInfoSection />
      </main>

      <Footer />

      <FloatingActions
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <ProductModal
        item={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        customerDetails={customerDetails}
        onUpdateDetails={handleUpdateDetails}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Non-blocking Add-to-Cart Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-4 z-40 flex items-center gap-3 rounded-lg border border-[#D95D24]/45 bg-[#171513] px-4 py-3 text-sm text-[#F2EAE0] shadow-xl md:bottom-6 md:left-6"
        >
          <Check className="h-4 w-4 shrink-0 text-[#D95D24]" aria-hidden="true" />
          <span>{toastMessage}</span>
          {cartCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                setIsCartOpen(true);
              }}
              className="ml-2 whitespace-nowrap text-xs font-bold text-[#D95D24] underline underline-offset-4 hover:text-[#E86C31]"
            >
              Ver pedido
            </button>
          )}
        </div>
      )}
    </div>
  );
}
