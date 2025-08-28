'use client';

import { Wifi, Car, UtensilsCrossed, Tv, Wind, Refrigerator, Dumbbell, PawPrint, LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';

const iconMap: Record<string, LucideIcon> = {
  Wifi,
  Car,
  UtensilsCrossed,
  Tv,
  Wind,
  Refrigerator,
  Dumbbell,
  PawPrint,
};

type AmenityIconProps = ComponentProps<'svg'> & {
  iconName: string;
};

export function AmenityIcon({ iconName, ...props }: AmenityIconProps) {
  const Icon = iconMap[iconName];
  if (!Icon) return null;
  return <Icon {...props} />;
}
