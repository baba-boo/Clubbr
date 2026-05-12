import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { fontFamilies } from './fonts';
import { KlubbrText } from './KlubbrText';
import { radii, semantic, spacing, surfaceShadow } from './tokens';

export type KlubbrTextFieldProps = TextInputProps & {
  label?: string;
  error?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  disabled?: boolean;
};

export function KlubbrTextField({
  label,
  error,
  containerStyle,
  disabled = false,
  style,
  onFocus,
  onBlur,
  ...rest
}: KlubbrTextFieldProps) {
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? semantic.border.error
    : focused
      ? semantic.border.focus
      : semantic.border.subtle;

  return (
    <View style={containerStyle}>
      {label ? (
        <KlubbrText variant="caption" color={semantic.text.secondary} style={styles.label}>
          {label}
        </KlubbrText>
      ) : null}
      <View
        style={[
          styles.field,
          {
            backgroundColor: disabled ? semantic.surface.elevated : semantic.surface.card,
            borderColor,
          },
          surfaceShadow(1),
        ]}
      >
        <TextInput
          placeholderTextColor={semantic.text.disabled}
          editable={!disabled}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={[
            styles.input,
            {
              color: disabled ? semantic.text.disabled : semantic.text.primary,
              fontFamily: fontFamilies.inter.regular,
            },
            style,
          ]}
          {...rest}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { marginBottom: spacing.xs },
  field: {
    borderRadius: radii.small,
    borderWidth: 1,
    minHeight: 52,
    justifyContent: 'center',
  },
  input: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 16,
    lineHeight: 24,
  },
});
