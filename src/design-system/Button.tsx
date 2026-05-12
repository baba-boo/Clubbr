import React, { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { KlubbrText } from './KlubbrText';
import { easingPremium, timingFast } from './motion';
import { colors, radii, semantic, surfaceShadow } from './tokens';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const SIZE_MAP: Record<
  ButtonSize,
  { minHeight: number; paddingHorizontal: number; labelVariant: 'small' | 'body' | 'bodyLarge' }
> = {
  sm: { minHeight: 36, paddingHorizontal: 12, labelVariant: 'small' },
  md: { minHeight: 44, paddingHorizontal: 16, labelVariant: 'body' },
  lg: { minHeight: 52, paddingHorizontal: 20, labelVariant: 'bodyLarge' },
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type KlubbrButtonProps = {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function KlubbrButton({
  title,
  variant = 'primary',
  size = 'md',
  onPress,
  disabled = false,
  style,
}: KlubbrButtonProps) {
  const s = SIZE_MAP[size];
  const scale = useSharedValue(1);
  /** True only after press-in applied the shrink (avoids press-out animating when disabled / no shrink). */
  const pressEngagedRef = useRef(false);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  useEffect(() => {
    if (!disabled) return;
    pressEngagedRef.current = false;
    scale.value = withTiming(1, { duration: timingFast.duration, easing: easingPremium });
  }, [disabled]);

  const handlePressIn = () => {
    if (disabled) return;
    pressEngagedRef.current = true;
    scale.value = withTiming(0.98, { duration: timingFast.duration, easing: easingPremium });
  };

  const handlePressOut = () => {
    if (!pressEngagedRef.current) return;
    pressEngagedRef.current = false;
    scale.value = withTiming(1, { duration: timingFast.duration, easing: easingPremium });
  };

  const labelColor =
    variant === 'primary'
      ? semantic.text.primary
      : variant === 'secondary'
        ? semantic.text.primary
        : semantic.text.secondary;

  const label = (
    <KlubbrText
      variant={s.labelVariant}
      color={disabled ? semantic.text.disabled : labelColor}
    >
      {title}
    </KlubbrText>
  );

  return (
    <AnimatedPressable
      onPress={disabled ? undefined : onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[animatedStyle, styles.wrapper, style]}
    >
      {({ pressed }) => {
        const outerShadow =
          variant === 'primary' && !disabled
            ? surfaceShadow(pressed ? 3 : 2)
            : variant === 'secondary'
              ? surfaceShadow(pressed && !disabled ? 2 : 1)
              : variant === 'ghost' && !disabled && pressed
                ? surfaceShadow(2)
                : {};

        if (variant === 'primary') {
          return (
            <View
              style={[
                outerShadow,
                {
                  borderRadius: radii.button,
                  overflow: 'hidden',
                  backgroundColor: colors.brand.electricViolet,
                  minHeight: s.minHeight,
                  paddingHorizontal: s.paddingHorizontal,
                  justifyContent: 'center',
                  alignItems: 'center',
                  opacity: disabled ? 0.45 : 1,
                },
              ]}
            >
              {label}
            </View>
          );
        }

        if (variant === 'secondary') {
          return (
            <View
              style={[
                outerShadow,
                {
                  borderRadius: radii.button,
                  overflow: 'hidden',
                  borderWidth: 1,
                  borderColor: semantic.border.subtle,
                  backgroundColor: 'rgba(20, 20, 28, 0.65)',
                  minHeight: s.minHeight,
                  paddingHorizontal: s.paddingHorizontal,
                  justifyContent: 'center',
                  alignItems: 'center',
                  opacity: disabled ? 0.5 : 1,
                },
              ]}
            >
              {label}
            </View>
          );
        }

        return (
          <View
            style={[
              {
                borderRadius: radii.button,
                minHeight: s.minHeight,
                paddingHorizontal: s.paddingHorizontal,
                justifyContent: 'center',
                alignItems: 'center',
              },
              outerShadow,
            ]}
          >
            {label}
          </View>
        );
      }}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignSelf: 'stretch' },
});
