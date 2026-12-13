export type MenuCategoryId =
  | 'hamburgueres'
  | 'combos'
  | 'batatas'
  | 'churrasco'
  | 'bebidas'
  | 'sobremesas';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
}

export interface AddonOption {
  id: string;
  name: string;
  price: number;
  isDemo?: boolean;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  price: number;
  image?: string;
  imageAlt: string;
  visualType?: 'photo' | 'beverage-graphic';
  addons?: AddonOption[];
  tag?: string;
  isDemo: boolean;
}

export interface SelectedAddon {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  selectedAddons: SelectedAddon[];
  itemNote?: string;
  image?: string;
}

export type FulfillmentType = 'delivery' | 'pickup';

export type PaymentMethod = 'pix' | 'credit' | 'debit' | 'cash';

export interface OrderCustomerDetails {
  fulfillment: FulfillmentType;
  customerName: string;
  pickupUnitId: string;
  streetAddress: string;
  neighborhood: string;
  reference: string;
  paymentMethod: PaymentMethod;
  cashChangeFor: string;
  generalNotes: string;
}
