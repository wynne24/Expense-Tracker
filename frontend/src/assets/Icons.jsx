import { 
  Wallet, 
  CreditCard, 
  Banknote, 
  Landmark, 
  CircleDollarSign, 
  Coins, 
  Bitcoin, 
  PiggyBank
} from 'lucide-react'

export const accountIcons = [
  {id: "wallet", svg: Wallet},
  {id: "credit-card", svg: CreditCard},
  {id: "banknote", svg: Banknote},
  {id: "landmark", svg: Landmark},
  {id: "circle-dollar-sign", svg: CircleDollarSign},
  {id: "coins", svg: Coins},
  {id: "bitcoin", svg: Bitcoin},
];


export const getIcon = (selectedIconId, icons) => {
  const selectedIcon = icons.find(icon => icon.id === selectedIconId);
  const Icon = selectedIcon?.svg ?? PiggyBank;
  return <Icon />;
}