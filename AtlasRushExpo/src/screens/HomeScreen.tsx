import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { OutlinePicker } from '../components/OutlinePicker';
import { DailyGrid } from '../components/SummaryCard';
import { Glass, Press, styles } from '../components/ui';
import { flagOf } from '../data';
import { DailyResult, accuracy, dailyScore, today, useProgress } from '../engine/progress';
import { GameMode, allCategories, categoryInfo, colors } from '../theme';

export function HomeScreen({ onPlay }: { onPlay: (m: GameMode) => void }) {
  const progress = useProgress();
  const done = progress.todaysResult;
  const weak = progress.weakCountries();
  const [pickOutline, setPickOutline] = useState(false);

  return (
    <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24, gap: 16 }} showsVerticalScrollIndicator={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingTop: 12 }}>
        <View style={{ flex: 1 }}>
          <Text style={styles.h1}>Atlas Rush</Text>
          <Text style={styles.dim}>How well do you know the world?</Text>
        </View>
        <Glass style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 }}>
          <Text style={styles.headline}>🔥 {progress.currentStreak}</Text>
        </Glass>
      </View>

      <Press disabled={!!done} onPress={() => onPlay({ kind: 'daily' })}>
        <DailyCard done={done} shareText={done ? progress.shareText(done) : ''} />
      </Press>

      <Press onPress={() => onPlay({ kind: 'endless' })}>
        <Row emoji="🃏" title="For You feed" detail="Endless mix. Swipe up for the next card." />
      </Press>

      <View style={{ flexDirection: 'row', gap: 12 }}>
        <SpeedCard title="60s Blitz" emoji="⚡️" subtitle="60 seconds. Go." colors={['#F59E0B', '#DC2626']}
          best={progress.data.bestBlitz} onPress={() => onPlay({ kind: 'blitz' })} />
        <SpeedCard title="Survival" emoji="❤️" subtitle="3 lives" colors={['#EC4899', '#7C3AED']}
          best={progress.data.bestSurvival} onPress={() => onPlay({ kind: 'survival' })} />
      </View>

      <Press disabled={!weak.length} onPress={() => onPlay({ kind: 'weakSpots' })} style={{ opacity: weak.length ? 1 : 0.6 }}>
        <Row emoji="🎯" title="Weak spots" detail={weak.length
          ? `${weak.length} to practise  ${weak.slice(0, 4).map(flagOf).join(' ')}`
          : 'Play a few rounds and your misses show up here'} />
      </Press>

      <Text style={[styles.h2, { marginTop: 6 }]}>Pick a topic</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {allCategories.map((c) => {
          const info = categoryInfo[c];
          const stat = progress.data.categories[c];
          return (
            <Press key={c} style={{ width: '47%', flexGrow: 1 }} onPress={() => (c === 'outline' ? setPickOutline(true) : onPlay({ kind: 'category', category: c }))}>
              <LinearGradient colors={info.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.tile}>
                <Text style={{ fontSize: 22 }}>{info.emoji}</Text>
                <Text style={styles.headline}>{info.title}</Text>
                <Text style={[styles.caption, { minHeight: 32 }]} numberOfLines={2}>{info.subtitle}</Text>
                {stat && stat.seen > 0 && (
                  <View style={s.barTrack}>
                    <View style={[s.barFill, { width: `${Math.round(accuracy(stat) * 100)}%`, backgroundColor: info.accent }]} />
                  </View>
                )}
              </LinearGradient>
            </Press>
          );
        })}
      </View>
      <OutlinePicker visible={pickOutline} progress={progress} onPick={onPlay} onClose={() => setPickOutline(false)} />
    </ScrollView>
  );
}

function DailyCard({ done, shareText }: { done?: DailyResult; shareText: string }) {
  return (
    <LinearGradient colors={['#6366F1', '#0EA5E9']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.daily}>
      <Text style={s.globe}>🌍</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={styles.headline}>📅 Daily Puzzle #{today() + 1}</Text>
        {done && <Text style={styles.headline}>✓ Done</Text>}
      </View>
      {done ? (
        <>
          <Text style={s.big}>{dailyScore(done)}/{done.marks.length} today</Text>
          <DailyGrid result={done} />
          <Press style={s.whitePill} onPress={() => Share.share({ message: shareText })}>
            <Text style={s.whitePillText}>Share</Text>
          </Press>
        </>
      ) : (
        <>
          <Text style={s.big}>10 cards. Same for everyone.</Text>
          <Text style={[styles.body, { opacity: 0.85 }]}>Outlines, flags, plates, wonders and more. Keep your streak alive.</Text>
          <View style={s.whitePill}><Text style={s.whitePillText}>▶  Play today's puzzle</Text></View>
        </>
      )}
    </LinearGradient>
  );
}

function Row({ emoji, title, detail }: { emoji: string; title: string; detail: string }) {
  return (
    <Glass style={{ padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
      <View style={s.rowIcon}><Text style={{ fontSize: 24 }}>{emoji}</Text></View>
      <View style={{ flex: 1 }}>
        <Text style={styles.headline}>{title}</Text>
        <Text style={styles.dim}>{detail}</Text>
      </View>
      <Text style={{ color: colors.dim, fontSize: 22 }}>›</Text>
    </Glass>
  );
}

function SpeedCard({ title, emoji, subtitle, colors: c, best, onPress }: {
  title: string; emoji: string; subtitle: string; colors: [string, string]; best: number; onPress: () => void;
}) {
  return (
    <Press style={{ flex: 1 }} onPress={onPress}>
      <LinearGradient colors={c} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[s.tile, { borderRadius: 22, padding: 16 }]}>
        <Text style={{ fontSize: 24 }}>{emoji}</Text>
        <Text style={styles.headline}>{title}</Text>
        <Text style={[styles.caption, { color: 'rgba(255,255,255,0.85)' }]}>{subtitle}</Text>
        <View style={s.bestPill}><Text style={{ color: '#fff', fontSize: 12, fontWeight: '800' }}>
          {best > 0 ? `Best ${best}` : 'No score yet'}</Text></View>
      </LinearGradient>
    </Press>
  );
}

const s = StyleSheet.create({
  daily: { borderRadius: 26, padding: 18, gap: 12, overflow: 'hidden' },
  globe: { position: 'absolute', right: -10, top: -14, fontSize: 90, opacity: 0.25 },
  big: { color: '#fff', fontSize: 26, fontWeight: '900' },
  whitePill: { alignSelf: 'flex-start', backgroundColor: '#fff', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999 },
  whitePillText: { color: '#000', fontWeight: '800', fontSize: 14 },
  rowIcon: { width: 52, height: 52, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  tile: { borderRadius: 20, padding: 14, gap: 6, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)' },
  barTrack: { height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.2)', overflow: 'hidden' },
  barFill: { height: 4, borderRadius: 2 },
  bestPill: { alignSelf: 'flex-start', backgroundColor: 'rgba(0,0,0,0.22)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
});
