import { useState } from 'react';
import {
  CartItem,
  DrinkTemperature,
  FoodPrepOption,
  MenuItem,
  MilkOption,
} from './data/menuData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { StorySection } from './components/StorySection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { PreOrderDrawer } from './components/PreOrderDrawer';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToOrder = (menuItem: MenuItem) => {
    const defaultTemp: DrinkTemperature = menuItem.defaultTemp ?? 'Iced';
    const defaultMilk: MilkOption = 'Regular';
    const defaultFoodPrep: FoodPrepOption = 'As-Is';

    setCartItems((prev) => {
      // Match an existing cart entry with the same item & default configuration
      const existingIndex = prev.findIndex(
        (entry) =>
          entry.menuItem.id === menuItem.id &&
          entry.temperature === defaultTemp &&
          entry.milk === defaultMilk &&
          entry.foodPrep === defaultFoodPrep
      );

      if (existingIndex >= 0) {
        return prev.map((entry, idx) =>
          idx === existingIndex ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }

      const newEntry: CartItem = {
        cartItemId: `${menuItem.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        menuItem,
        quantity: 1,
        temperature: defaultTemp,
        milk: defaultMilk,
        foodPrep: defaultFoodPrep,
      };

      return [...prev, newEntry];
    });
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

  const handleUpdateTemperature = (cartItemId: string, temperature: DrinkTemperature) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, temperature } : item
      )
    );
  };

  const handleUpdateMilk = (cartItemId: string, milk: MilkOption) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, milk } : item
      )
    );
  };

  const handleUpdateFoodPrep = (cartItemId: string, foodPrep: FoodPrepOption) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, foodPrep } : item
      )
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2C1E16]">
      <Navbar totalItems={totalItems} onOpenCart={() => setIsDrawerOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <MenuSection onAddToOrder={handleAddToOrder} />
        <StorySection />
        <LocationSection />
      </main>

      <Footer />

      <PreOrderDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onUpdateTemperature={handleUpdateTemperature}
        onUpdateMilk={handleUpdateMilk}
        onUpdateFoodPrep={handleUpdateFoodPrep}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
