import React from 'react';
import { Text, type TextProps, type TextStyle } from 'react-native';
import { fontFamilies } from './fonts';
import { semantic, typography, type TextVariant } from './tokens';

export type KlubbrTextProps = TextProps & {
  variant?: TextVariant;
  color?: string;
  /** Use JetBrains Mono (QR / admin) */
  mono?: boolean;
};

function fontFamilyForVariant(variant: TextVariant, mono: boolean): string {
  if (mono) {
    return variant === 'caption' ? fontFamilies.mono.medium : fontFamilies.mono.regular;
  }
  const t = typography[variant];
  switch (t.fontWeight) {
    case '700':
      return fontFamilies.inter.bold;
    case '600':
      return fontFamilies.inter.semiBold;
    case '500':
      return fontFamilies.inter.medium;
    default:
      return fontFamilies.inter.regular;
  }
}

export function KlubbrText({
  variant = 'body',
  color = semantic.text.primary,
  mono = false,
  style,
  ...rest
}: KlubbrTextProps) {
  const t = typography[variant];
  const textStyle: TextStyle = {
    color,
    fontSize: t.fontSize,
    lineHeight: t.lineHeight,
    fontFamily: fontFamilyForVariant(variant, mono),
    letterSpacing: t.letterSpacing,
  };

  return <Text style={[textStyle, style]} {...rest} />;
}
