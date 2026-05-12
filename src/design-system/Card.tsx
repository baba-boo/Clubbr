import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { easingPremium, timingFast } from './motion';
import { gradients, radii, semantic, spacing, surfaceShadow } from './tokens';

export type KlubbrCardProps = {
  children: React.ReactNode;
  variant?: 'standard' | 'ticket';
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function KlubbrCard({
  children,
  variant = 'standard',
  onPress,
  style,
}: KlubbrCardProps) {
  const [pressed, setPressed] = useState(false);
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);
  /** True only after press-in started the lift (mirrors Button pressEngagedRef). */
  const pressEngagedRef = useRef(false);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { translateY: translateY.value }],
  }));

  useEffect(() => {
    if (onPress) return;
    pressEngagedRef.current = false;
    setPressed(false);
    scale.value = withTiming(1, {
      duration: timingFast.duration,
      easing: easingPremium,
    });
    translateY.value = withTiming(0, {
      duration: timingFast.duration,
      easing: easingPremium,
    });
  }, [onPress]);

  const handlePressIn = () => {
    if (!onPress) return;
    pressEngagedRef.current = true;
    setPressed(true);
    scale.value = withTiming(0.98, {
      duration: timingFast.duration,
      easing: easingPremium,
    });
    translateY.value = withTiming(-2, {
      duration: timingFast.duration,
      easing: easingPremium,
    });
  };

  const handlePressOut = () => {
    setPressed(false);
    if (!pressEngagedRef.current) return;
    pressEngagedRef.current = false;
    scale.value = withTiming(1, {
      duration: timingFast.duration,
      easing: easingPremium,
    });
    translateY.value = withTiming(0, {
      duration: timingFast.duration,
      easing: easingPremium,
    });
  };

  const radius = variant === 'ticket' ? radii.ticket : radii.card;

  const shellShadow =
    variant === 'ticket'
      ? surfaceShadow(3)
      : surfaceShadow(pressed && onPress ? 2 : 1);

  const inner = (
    <View
      style={[
        styles.inner,
        {
          borderRadius: variant === 'ticket' ? radius - 2 : radius,
          backgroundColor:
            variant === 'ticket' ? 'rgba(29, 29, 40, 0.92)' : semantic.surface.card,
        },
      ]}
    >
      {children}
    </View>
  );

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Animated.View style={[animatedStyle, style]}>
        <View style={[shellShadow, { borderRadius: radius }]}>
          {variant === 'ticket' ? (
            <LinearGradient
              colors={[...gradients.ticketPremium.colors]}
              start={gradients.ticketPremium.start}
              end={gradients.ticketPremium.end}
              style={[styles.ticketRing, { borderRadius: radius, padding: 2 }]}
            >
              {inner}
            </LinearGradient>
          ) : (
            <View style={{ borderRadius: radius, overflow: 'hidden' }}>{inner}</View>
          )}
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  inner: {
    padding: spacing.md,
  },
  ticketRing: {
    overflow: 'hidden',
  },
});
