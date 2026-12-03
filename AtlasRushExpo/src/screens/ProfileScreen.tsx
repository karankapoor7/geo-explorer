import React, { useState } from 'react';
import { Alert, LayoutChangeEvent, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MAP_ASPECT, MapLegend, MasteryMap, masteryColor } from '../components/MasteryMap';
import { Glass, Press, styles } from '../components/ui';
import { countries, country, flagOf } from '../data';
import { accuracy, useProgress } from '../engine/progress';
import { allCategories, categoryInfo, colors, continents } from '../theme';
import { continentPool } from '../engine/questions';

/** "You" tab: streaks, bests, the mastery map and accuracy per topic. */
export function ProfileScreen() {
  const progress = useProgress();
  const d = progress.data;
  const [selected, setSelected] = useState<string | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [mapWidth, setMapWidth] = useState(0);
  const acc = progress.totalAnswered === 0 ? '–' : `${Math.round((progress.totalCorrect * 100) / progress.totalAnswered)}%`;
  const sel = selected ? country(selected) : undefined;
  const selStat = selected ? d.countries[selected] : undefined;

  const reset = () => Alert.alert('Reset all progress?', 'Streaks, bests and your mastery map will be cleared.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Reset everything', style: 'destructive', onPress: () => progress.resetAll() },
  ]);

  return (
    <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24, gap: 16 }} showsVerticalScrollIndicator={false}>
      <Text style={[styles.h1, { paddingTop: 12 }]}>You</Text>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        <Tile emoji="🔥" value={progress.currentStreak} title="Day streak" />
        <Tile emoji="🏆" value={d.bestDailyStreak} title="Best streak" />
        <Tile emoji="⚡️" value={d.bestBlitz} title="Best blitz" />
        <Tile emoji="❤️" value={d.bestSurvival} title="Best survival" />
        <Tile emoji="🎯" value={acc} title="Accuracy" />
        <Tile emoji="🔗" value={d.bestCombo} title="Best combo" />
      </View>

      <Glass style={{ padding: 16, gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ flex: 1 }}>
            <Text style={styles.headline}>Mastery map</Text>
            <Text style={styles.caption}>{progress.masteredCount} of {countries.length} countries mastered</Text>
          </View>
          <Press style={s.zoom} onPress={() => setZoomed((z) => !z)} accessibilityLabel={zoomed ? 'Zoom out' : 'Zoom in'}>
            <Text style={{ color: '#fff', fontSize: 18, fontWeight: '800' }}>{zoomed ? '−' : '+'}</Text>
          </Press>
        </View>
        <View onLayout={(e: LayoutChangeEvent) => setMapWidth(e.nativeEvent.layout.width)} style={s.mapBox}>
          {mapWidth > 0 && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ height: (mapWidth * (zoomed ? 2.2 : 1)) / MAP_ASPECT }}>
              <MasteryMap width={mapWidth * (zoomed ? 2.2 : 1)} stats={d.countries} version={progress.totalAnswered}
                selected={selected} onSelect={setSelected} />
            </ScrollView>
          )}
        </View>
        <MapLegend />
        {sel && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Text style={{ fontSize: 30 }}>{flagOf(sel.id)}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.headline}>{sel.name}</Text>
              <Text style={styles.caption}>Capital {sel.capital} · {sel.continent}</Text>
            </View>
            <Text style={[styles.headline, { color: selStat && selStat.seen ? masteryColor(accuracy(selStat)) : colors.dim }]}>
              {selStat && selStat.seen ? `${selStat.correct}/${selStat.seen}` : 'Not seen'}
            </Text>
          </View>
        )}
      </Glass>

      <Glass style={{ padding: 16, gap: 12 }}>
        <Text style={styles.headline}>Continent outline runs</Text>
        {continents.map((c) => {
          const total = continentPool(c.name).length;
          const best = d.continentBest?.[c.name] ?? 0;
          return (
            <View key={c.name} style={{ gap: 6 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={styles.body}>{c.emoji}  {c.name}</Text>
                <Text style={styles.dim}>{best ? `Best ${best}/${total}` : '–'}</Text>
              </View>
              <View style={s.track}><View style={[s.fill, { width: `${Math.round((best / total) * 100)}%`,
                backgroundColor: categoryInfo.outline.accent }]} /></View>
            </View>
          );
        })}
      </Glass>

      <Glass style={{ padding: 16, gap: 12 }}>
        <Text style={styles.headline}>By topic</Text>
        {allCategories.map((c) => {
          const info = categoryInfo[c];
          const st = d.categories[c];
          const pct = Math.round(accuracy(st) * 100);
          return (
            <View key={c} style={{ gap: 6 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={styles.body}>{info.emoji}  {info.title}</Text>
                <Text style={styles.dim}>{st && st.seen ? `${pct}% of ${st.seen}` : '–'}</Text>
              </View>
              <View style={s.track}><View style={[s.fill, { width: `${pct}%`, backgroundColor: info.accent }]} /></View>
            </View>
          );
        })}
      </Glass>

      <Press onPress={reset} style={{ alignItems: 'center', paddingVertical: 8 }}>
        <Text style={{ color: colors.heart, fontSize: 13 }}>Reset progress</Text>
      </Press>
    </ScrollView>
  );
}

function Tile({ emoji, value, title }: { emoji: string; value: string | number; title: string }) {
  return (
    <Glass style={{ width: '47%', flexGrow: 1, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 18 }}>
      <Text style={{ fontSize: 24 }}>{emoji}</Text>
      <View>
        <Text style={[styles.h2, { fontSize: 19 }]}>{value}</Text>
        <Text style={styles.caption}>{title}</Text>
      </View>
    </Glass>
  );
}

const s = StyleSheet.create({
  zoom: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  mapBox: { borderRadius: 14, overflow: 'hidden', backgroundColor: 'rgba(11,18,32,0.6)' },
  track: { height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.15)', overflow: 'hidden' },
  fill: { height: 6, borderRadius: 3 },
});
