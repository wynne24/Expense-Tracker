import { 
  Wallet, CreditCard, Banknote, Landmark, CircleDollarSign, Coins, Bitcoin, PiggyBank, 
  Pizza, CarFront, ShoppingCart, Martini, TrendingUp, HeartPulse, GraduationCap, Plane, Dumbbell, Gift, Hammer, Shirt, Globe, HandCoins, BanknoteCheck, Layers2, Target, ClockArrowUp, UserRoundArrowLeft, Laptop, LayersPlus,
  Shield,
  Swords,
  Wand
} from 'lucide-react'

export const getIcon = (selectedIconId, icons, color) => {
  const selectedIcon = icons.find(icon => icon.id === selectedIconId);
  const Icon = selectedIcon?.svg ?? PiggyBank;
  return <Icon style={{backgroundColor: `${color}`}} />;
}

export const accountIcons = [
  {id: "wallet", svg: Wallet},
  {id: "credit-card", svg: CreditCard},
  {id: "banknote", svg: Banknote},
  {id: "landmark", svg: Landmark},
  {id: "circle-dollar-sign", svg: CircleDollarSign},
  {id: "coins", svg: Coins},
  {id: "bitcoin", svg: Bitcoin},
];

export const categoryIcons = [
  // Expense
  {id: "food-&-drink", svg: Pizza},
  {id: "transportation", svg: CarFront},
  {id: "entertainment", svg: Martini},
  {id: "shopping", svg: ShoppingCart},
  {id: "investment", svg: TrendingUp},
  {id: "health-fitness", svg: Dumbbell},
  {id: "education", svg: GraduationCap},
  {id: "travel", svg: Plane},
  {id: "personal-care", svg: HeartPulse},
  {id: "gifts-donations", svg: Gift},
  {id: "utilities", svg: Hammer},
  {id: "clothes", svg: Shirt},
  {id: "other", svg: Globe},
  // Income
  {id: "salary", svg: BanknoteCheck},
  {id: "daily-payment", svg: HandCoins},
  {id: "bonus", svg: Layers2},
  {id: "commission", svg: Target},
  {id: "overtime", svg: ClockArrowUp},
  {id: "side-hustle", svg: UserRoundArrowLeft},
  {id: "business", svg: Laptop},
  {id: "interest", svg: LayersPlus},
  {id: "investment", svg: TrendingUp},
  {id: "gifts-donations", svg: Gift},
  {id: "tips", svg: HandCoins},
  {id: "found", svg: Coins},
  {id: "other", svg: Globe},
];

export const classIcons = [
  {id: "saver", svg: Shield},
  {id: "earner", svg: Swords},
  {id: "planner", svg: Wand}
]