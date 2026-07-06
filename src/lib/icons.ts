import {
  Building2,
  Car,
  CreditCard,
  Goal,
  Landmark,
  ReceiptText,
  ShoppingBag,
  Sparkles,
  Utensils,
  WalletCards,
  type LucideIcon,
} from "lucide-react";

import type { IconName } from "@/types/finance";

export const iconMap: Record<IconName, LucideIcon> = {
  building: Building2,
  utensils: Utensils,
  shopping: ShoppingBag,
  sparkles: Sparkles,
  "credit-card": CreditCard,
  landmark: Landmark,
  wallet: WalletCards,
  car: Car,
  receipt: ReceiptText,
  goal: Goal,
};
