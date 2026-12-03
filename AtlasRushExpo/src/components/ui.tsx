import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, PressableProps, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Category, categoryInfo, colors } from '../theme';

/** Gradient backdrop that changes colour with the current card's category. */
export function CategoryBackground({ category }: { category?: Category }) {
  const c = category ? categoryInfo[category].colors : colors.home;
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.base }]} />
      <LinearGradient colors={c} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[StyleSheet.absoluteFill, { opacity: 0.92 }]} />
      <LinearGradient colors={['transparent', 'rgba(0,0,0,0.55)']} start={{ x: 0.5, y: 0.45 }} end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill} />
    </View>
  );
}

/** A frosted-glass style card used across the app. */
export function Glass({ style, children }: { style?: StyleProp<ViewStyle>; children?: React.ReactNode }) {
  return <View style={[styles.glass, style]}>{children}</View>;
}

/** A button that shrinks a little while pressed. */
export function Press({ style, children, ...rest }: PressableProps & { style?: StyleProp<ViewStyle>; children?: React.ReactNode }) {
  return (
    <Pressable {...rest} style={({ pressed }) => [style, { transform: [{ scale: pressed ? 0.97 : 1 }] }]}>
      {children}
    </Pressable>
  );
}

export function CategoryChip({ category }: { category: Category }) {
  const info = categoryInfo[category];
  return (
    <View style={[styles.chip, { borderColor: info.accent + '80' }]}>
      <Text style={[styles.chipText, { color: info.accent }]}>{info.emoji}  {info.title}</Text>
    </View>
  );
}

export function Pill({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.pill, style]}>{typeof children === 'string' ? <Text style={styles.pillText}>{children}</Text> : children}</View>;
}

export const styles = StyleSheet.create({
  glass: {
    backgroundColor: colors.glass,
    borderColor: colors.glassBorder,
    borderWidth: 1,
    borderRadius: 22,
  },
  chip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  chipText: { fontSize: 13, fontWeight: '700' },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.14)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  pillText: { color: '#fff', fontWeight: '800', fontSize: 15, fontVariant: ['tabular-nums'] },
  h1: { color: '#fff', fontSize: 34, fontWeight: '900' },
  h2: { color: '#fff', fontSize: 20, fontWeight: '800' },
  headline: { color: '#fff', fontSize: 17, fontWeight: '700' },
  body: { color: '#fff', fontSize: 15 },
  dim: { color: colors.dim, fontSize: 14 },
  caption: { color: colors.dim, fontSize: 12 },
});
