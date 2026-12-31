import React from 'react'
import {
  Activity,
  Briefcase,
  Coins,
  Compass,
  GraduationCap,
  Heart,
  Home,
  Moon,
  Plane,
  Rocket,
  Sun,
  Users,
} from 'lucide-react'
import type { CategoryIconName } from '../types/tarot'

export const CategoryIcon: React.FC<{
  name: CategoryIconName
  size?: number
}> = ({ name, size = 19 }) => {
  switch (name) {
    case 'sun':
      return <Sun size={size} />
    case 'heart':
      return <Heart size={size} />
    case 'home':
      return <Home size={size} />
    case 'users':
      return <Users size={size} />
    case 'coins':
      return <Coins size={size} />
    case 'briefcase':
      return <Briefcase size={size} />
    case 'rocket':
      return <Rocket size={size} />
    case 'graduation':
      return <GraduationCap size={size} />
    case 'compass':
      return <Compass size={size} />
    case 'plane':
      return <Plane size={size} />
    case 'activity':
      return <Activity size={size} />
    case 'moon':
      return <Moon size={size} />
  }
}
