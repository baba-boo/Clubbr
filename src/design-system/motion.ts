import { Easing } from 'react-native-reanimated';
import { motion } from './tokens';

export const easingPremium = Easing.bezier(
  motion.easingBezier[0],
  motion.easingBezier[1],
  motion.easingBezier[2],
  motion.easingBezier[3],
);

export const timingFast = {
  duration: motion.durationFast,
  easing: easingPremium,
} as const;

export const timingStandard = {
  duration: motion.durationStandard,
  easing: easingPremium,
} as const;

export const timingSlow = {
  duration: motion.durationSlow,
  easing: easingPremium,
} as const;
