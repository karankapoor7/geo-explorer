import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { CategoryBackground } from './src/components/ui';
import { ProgressProvider } from './src/engine/progress';
import { FeedScreen } from './src/screens/FeedScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { GameMode, colors } from './src/theme';

export default function App() {
  return (
    <SafeAreaProvider>
      <ProgressProvider>
        <Root />
      </ProgressProvider>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}

function Root() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<'play' | 'you'>('play');
  const [playing, setPlaying] = useState<GameMode | null>(null);

  if (playing) return <FeedScreen mode={playing} onClose={() => setPlaying(null)} />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.base }}>
      <CategoryBackground />
      <View style={{ flex: 1, paddingTop: insets.top }}>
        {tab === 'play' ? <HomeScreen onPlay={setPlaying} /> : <ProfileScreen />}
      </View>
      <View style={[s.tabBar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
        <TabButton label="Play" icon="▶" active={tab === 'play'} onPress={() => setTab('play')} />
        <TabButton label="You" icon="🌍" active={tab === 'you'} onPress={() => setTab('you')} />
      </View>
    </View>
  );
}

function TabButton({ label, icon, active, onPress }: { label: string; icon: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={s.tab} accessibilityRole="tab" accessibilityState={{ selected: active }}>
      <Text style={{ fontSize: 20, color: '#fff', opacity: active ? 1 : 0.5 }}>{icon}</Text>
      <Text style={{ color: '#fff', fontSize: 11, fontWeight: '700', opacity: active ? 1 : 0.5 }}>{label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  tabBar: {
    flexDirection: 'row', paddingTop: 8, backgroundColor: 'rgba(7,7,12,0.92)',
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(255,255,255,0.15)',
  },
  tab: { flex: 1, alignItems: 'center', gap: 2 },
});
