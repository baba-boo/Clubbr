import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { JetBrainsMono_400Regular } from '@expo-google-fonts/jetbrains-mono';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  ActivityIndicator,
  ScrollView,
  View,
  useWindowDimensions,
} from 'react-native';
import { KlubbrButton } from './src/design-system/Button';
import { KlubbrCard } from './src/design-system/Card';
import { KlubbrText } from './src/design-system/KlubbrText';
import { ThemeProvider } from './src/design-system/ThemeProvider';
import { KlubbrTextField } from './src/design-system/TextField';
import { layout, semantic } from './src/design-system/tokens';
import { useBreakpoint } from './src/design-system/useBreakpoint';

export default function App() {
  const [loaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    JetBrainsMono_400Regular,
  });

  if (!loaded) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: semantic.surface.background,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator color={semantic.brand.primary} />
      </View>
    );
  }

  return (
    <ThemeProvider>
      <StatusBar style="light" />
      <DesignSystemPreview />
    </ThemeProvider>
  );
}

function DesignSystemPreview() {
  const { width } = useWindowDimensions();
  const bp = useBreakpoint();
  const contentWidth = Math.min(width - layout.mobileOuterPadding * 2, layout.maxContentWidthMobile);

  return (
    <View style={{ flex: 1, backgroundColor: semantic.surface.background }}>
      <ScrollView
        contentContainerStyle={{
          paddingVertical: layout.mobileOuterPadding,
          paddingHorizontal: layout.mobileOuterPadding,
          alignItems: 'center',
          paddingBottom: 48,
        }}
      >
        <View style={{ width: contentWidth }}>
          <KlubbrText variant="h2">Klúbbr</KlubbrText>
          <KlubbrText variant="body" color={semantic.text.secondary} style={{ marginTop: 8 }}>
            Design system preview — typography, buttons, fields, cards, motion.
          </KlubbrText>
          <KlubbrText variant="caption" color={semantic.text.disabled} style={{ marginTop: 12 }}>
            Breakpoint: {bp} · width {Math.round(width)}px
          </KlubbrText>

          <KlubbrText variant="h4" style={{ marginTop: 28 }}>
            Buttons
          </KlubbrText>
          <View style={{ gap: 12, marginTop: 12 }}>
            <KlubbrButton title="Primary" variant="primary" onPress={() => {}} />
            <KlubbrButton title="Secondary" variant="secondary" onPress={() => {}} />
            <KlubbrButton title="Ghost" variant="ghost" onPress={() => {}} />
            <KlubbrButton title="Disabled" variant="primary" disabled />
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <View style={{ flex: 1 }}>
                <KlubbrButton title="Small" size="sm" variant="primary" onPress={() => {}} />
              </View>
              <View style={{ flex: 1 }}>
                <KlubbrButton title="Large" size="lg" variant="secondary" onPress={() => {}} />
              </View>
            </View>
          </View>

          <KlubbrText variant="h4" style={{ marginTop: 28 }}>
            Text field
          </KlubbrText>
          <View style={{ marginTop: 12, gap: 12 }}>
            <KlubbrTextField label="Email" placeholder="you@klubbr.app" autoCapitalize="none" />
            <KlubbrTextField label="With error" placeholder="Invalid" error value="wrong" />
            <KlubbrTextField label="Disabled" placeholder="—" disabled />
          </View>

          <KlubbrText variant="h4" style={{ marginTop: 28 }}>
            Cards
          </KlubbrText>
          <View style={{ marginTop: 12, gap: 16 }}>
            <KlubbrCard variant="standard" onPress={() => {}}>
              <KlubbrText variant="h4">Standard card</KlubbrText>
              <KlubbrText variant="small" color={semantic.text.secondary} style={{ marginTop: 4 }}>
                Press for lift — Reanimated scale / translate + shadow level 2.
              </KlubbrText>
            </KlubbrCard>
            <KlubbrCard variant="ticket" onPress={() => {}}>
              <KlubbrText variant="h4">Ticket card</KlubbrText>
              <KlubbrText variant="small" color={semantic.text.secondary} style={{ marginTop: 4 }}>
                Premium gradient ring + level 3 glow.
              </KlubbrText>
            </KlubbrCard>
            <KlubbrCard variant="standard">
              <KlubbrText variant="body">Static card (no onPress — no lift).</KlubbrText>
            </KlubbrCard>
          </View>

          <KlubbrText variant="caption" mono style={{ marginTop: 24 }}>
            QR_META_KLUBBR_01
          </KlubbrText>
        </View>
      </ScrollView>
    </View>
  );
}
