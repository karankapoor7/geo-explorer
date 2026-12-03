import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ProgressStore } from '../engine/progress';
import { allOutlinePool, continentPool, microPool } from '../engine/questions';
import { GameMode, OutlineScope, categoryInfo, colors, continents } from '../theme';
import { Glass, Press, styles } from './ui';

/** Bottom sheet for choosing how to play Outlines. */
export function OutlinePicker({ visible, progress, onPick, onClose }: {
  visible: boolean; progress: ProgressStore; onPick: (m: GameMode) => void; onClose: () => void;
}) {
  const insets = useSafeAreaInsets();
  const accent = categoryInfo.outline.accent;
  const pick = (scope: OutlineScope) => { onClose(); onPick({ kind: 'outlines', scope }); };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose} accessibilityLabel="Close" />
      <View style={[s.sheet, { paddingBottom: insets.bottom + 16 }]}>
        <View style={s.grabber} />
        <ScrollView contentContainerStyle={{ gap: 12 }} showsVerticalScrollIndicator={false}>
          <Text style={styles.h2}>🗺️  Outlines</Text>
          <Text style={styles.dim}>Name the country from its shape. Pick how you want to play.</Text>

          <Option title="All countries" detail={`Every outline, ${allOutlinePool.length} countries, endless. The hardest mix.`}
            emoji="🌍" accent={accent} onPress={() => pick('all')} />
          <Option title="Microstates" detail={`${microPool.length} tiny nations, from Monaco to Tuvalu`}
            emoji="🔍" accent={accent} onPress={() => pick('micro')} />

          <Text style={[styles.headline, { marginTop: 6 }]}>Continent runs</Text>
          <Text style={styles.caption}>Every country of a continent once. Wrong answers come from the same continent.</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {continents.map((c) => {
              const total = continentPool(c.name).length;
              const best = progress.data.continentBest?.[c.name];
              return (
                <Press key={c.name} style={{ width: '47%', flexGrow: 1 }} onPress={() => pick(c.name)}>
                  <Glass style={{ padding: 14, gap: 4, borderRadius: 18 }}>
                    <Text style={{ fontSize: 24 }}>{c.emoji}</Text>
                    <Text style={styles.headline}>{c.name}</Text>
                    <Text style={styles.caption}>{best ? `Best ${best}/${total}` : `${total} countries`}</Text>
                  </Glass>
                </Press>
              );
            })}
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

function Option({ title, detail, emoji, accent, onPress }: {
  title: string; detail: string; emoji: string; accent: string; onPress: () => void;
}) {
  return (
    <Press onPress={onPress}>
      <Glass style={{ padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, borderColor: accent + '55' }}>
        <Text style={{ fontSize: 26 }}>{emoji}</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.headline}>{title}</Text>
          <Text style={styles.dim}>{detail}</Text>
        </View>
        <Text style={{ color: colors.dim, fontSize: 22 }}>›</Text>
      </Glass>
    </Press>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)' },
  sheet: {
    maxHeight: '85%', backgroundColor: '#17153A', borderTopLeftRadius: 28, borderTopRightRadius: 28,
    paddingHorizontal: 18, paddingTop: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
  },
  grabber: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.3)', marginBottom: 12 },
});
