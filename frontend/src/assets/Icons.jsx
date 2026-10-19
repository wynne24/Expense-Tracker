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

export const icons = [
  // Account Icons
  {id: "wallet", svg: Wallet},
  {id: "credit-card", svg: CreditCard},
  {id: "banknote", svg: Banknote},
  {id: "landmark", svg: Landmark},
  {id: "circle-dollar-sign", svg: CircleDollarSign},
  {id: "coins", svg: Coins},
  {id: "bitcoin", svg: Bitcoin},
  {id: "piggy-bank", svg: PiggyBank},

  // Transaction Icons
];


export const getIcon = (accountIcon) => {
  const selectedIcon = icons.find(icon => icon.id === accountIcon);
  const Icon = selectedIcon?.svg ?? PiggyBank;
  return <Icon />;
}