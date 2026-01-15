import React, { useState } from 'react';
import { ChefHat, ArrowLeft, ShoppingCart } from 'lucide-react';

type View = 'home' | 'subcategory' | 'menu' | 'cart';

type MenuItem = {
  name: string;
  price: number;
  image: string;
};

const RestaurantApp: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedCategory, setSelectedCategory] = useState<'veg' | 'nonveg' | null>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [cart, setCart] = useState<(MenuItem & { id: number })[]>([]);

  const menuData: Record<
    'veg' | 'nonveg',
    Record<string, MenuItem[]>
  > = {
    veg: {
      'Main Course': [
        { name: 'Poondu Kuzhambu', price: 165, image: '🥘' },
        { name: 'Pakoda Kuzhambu', price: 165, image: '🥘' },
        { name: 'Ennai Kathirikai Kuzhambu', price: 155, image: '🥘' },
        { name: 'Gobi Kaju Masala', price: 190, image: '🥘' },
        { name: 'Capsicum Paneer Curry', price: 180, image: '🥘' },
      ],
      'Egg Items': [
        { name: 'Boiled Egg', price: 60, image: '🥚' },
        { name: 'Egg Omelette', price: 75, image: '🍳' },
        { name: 'Egg Podimas', price: 75, image: '🍳' },
        { name: 'Egg Masala / Curry', price: 100, image: '🥘' },
      ],
    },
    nonveg: {
      Starters: [
        { name: 'Chicken Varuval', price: 200, image: '🍗' },
        { name: 'Chicken Roast', price: 230, image: '🍗' },
        { name: 'Chicken 65 (with Bone)', price: 200, image: '🍗' },
        { name: 'Chicken 65 (Boneless)', price: 200, image: '🍗' },
        { name: 'Chicken Lollipop', price: 230, image: '🍗' },
        { name: 'Mutton Chukka Fry', price: 240, image: '🍖' },
        { name: 'Mutton Pepper Fry', price: 240, image: '🍖' },
        { name: 'Mutton Brain Fry', price: 195, image: '🍖' },
        { name: 'Mutton Liver Fry', price: 195, image: '🍖' },
        { name: 'Mutton Kola Fry', price: 215, image: '🍖' },
        { name: 'Nattu Kozhi Fry', price: 240, image: '🍗' },
        { name: 'Kaada Masala Fry', price: 185, image: '🦆' },
        { name: 'Kaada 65', price: 185, image: '🦆' },
      ],
      Gravy: [
        { name: 'Chicken Curry (Home Style)', price: 220, image: '🍛' },
        { name: 'Chicken Pepper Masala', price: 225, image: '🍛' },
        { name: 'Nattu Kozhi Masala', price: 245, image: '🍛' },
        { name: 'Mutton Nalli Curry (2 pcs)', price: 240, image: '🍛' },
        { name: 'Mutton Curry', price: 250, image: '🍛' },
        { name: 'Seer Fish Curry', price: 240, image: '🐟' },
        { name: 'Shankar Fish Curry', price: 215, image: '🐟' },
        { name: 'Nethili Curry', price: 200, image: '🐟' },
        { name: 'Prawn Curry', price: 255, image: '🦐' },
        { name: 'Mutton Paya (Dinner only)', price: 230, image: '🍲' },
      ],
      Seafood: [
        { name: 'Seer Fish Fry', price: 235, image: '🐟' },
        { name: 'Shankara Fish Fry', price: 215, image: '🐟' },
        { name: 'Nethili Fry', price: 200, image: '🐟' },
        { name: 'Prawn Fry', price: 250, image: '🦐' },
        { name: 'Prawn 65', price: 250, image: '🦐' },
        { name: 'Fish Finger', price: 225, image: '🐟' },
        { name: 'Fish 65', price: 280, image: '🐟' },
        { name: 'Crab Masala', price: 210, image: '🦀' },
        { name: 'Sura Puttu', price: 0, image: '🦈' },
      ],
      Indian: [
        { name: 'Butter Chicken Masala', price: 230, image: '🍛' },
        { name: 'Kadai Chicken', price: 230, image: '🍛' },
        { name: 'Chicken Kalimirchi', price: 230, image: '🍛' },
        { name: 'Chicken Punjabi (Boneless)', price: 230, image: '🍛' },
        { name: 'Chicken Tikka Masala', price: 230, image: '🍛' },
      ],
    },
  };

  const addToCart = (item: MenuItem) => {
    setCart((prev) => [...prev, { ...item, id: Date.now() }]);
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const getTotalPrice = () =>
    cart.reduce((sum, item) => sum + item.price, 0);

  const resetNavigation = () => {
    setCurrentView('home');
    setSelectedCategory(null);
    setSelectedSubCategory(null);
  };

  /* ---- UI logic below is unchanged ---- */
  // (Your existing JSX rendering logic remains exactly the same)

  return null;
};

export default RestaurantApp;
