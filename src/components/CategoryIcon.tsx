import React from 'react'
import {
  Briefcase,
  Coins,
  Compass,
  Heart,
  Moon,
  Sun,
  Users,
} from 'lucide-react'
import type { Category } from '../types/tarot'

export const CategoryIcon: React.FC<{
  name: Category['iconName']
  size?: number
}> = ({ name, size = 19 }) => {
  switch (name) {
    case 'sun':
      return <Sun size={size} />
    case 'heart':
      return <Heart size={size} />
    case 'users':
      return <Users size={size} />
    case 'coins':
      return <Coins size={size} />
    case 'briefcase':
      return <Briefcase size={size} />
    case 'compass':
      return <Compass size={size} />
    case 'moon':
      return <Moon size={size} />
  }
}
