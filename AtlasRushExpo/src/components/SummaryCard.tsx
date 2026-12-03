import React from 'react';
import { Share, StyleSheet, Text, View } from 'react-native';
import { DailyResult, ProgressStore } from '../engine/progress';
import { GameSession } from '../engine/session';
import { DAILY_COUNT, categoryInfo, colors, modeEmoji, modeTitle } from '../theme';
import { Glass, Press, styles } from './ui';

/** The last card of a finished round: score, bests, and (for the daily) a shareable result. */
export function SummaryCard({ session, progress, width, height, onPlayAgain, onDone }: {
  session: GameSession; progress: ProgressStore; width: number; height: number; onPlayAgain: () => void; onDone: () => void;
}) {
  const daily = session.mode.kind === 'daily';
  const headline = daily ? 'Daily done!' : session.mode.kind === 'blitz' ? "Time's up!"
    : session.mode.kind === 'survival' ? 'Out of lives'
    : session.runTotal > 0 ? `${modeTitle(session.mode)} done!` : 'Round over';
  const best = progress.best(session.mode);
  const result = daily ? progress.todaysResult : undefined;

  return (
    <View style={{ width, height, padding: 24, justifyContent: 'center', gap: 18, alignItems: 'center' }}>
      <View style={s.icon}><Text style={{ fontSize: 42 }}>{modeEmoji(session.mode)}</Text></View>
      <Text style={s.headline}>{headline}</Text>
      <Text style={s.score}>{daily ? `${session.score}/${DAILY_COUNT}`
        : session.runTotal > 0 ? `${session.score}/${session.runTotal}` : session.score}</Text>

      {session.isNewBest
        ? <View style={s.best}><Text style={styles.headline}>🏆 New personal best</Text></View>
        : best !== null ? <Text style={[styles.headline, { color: colors.dim }]}>Best: {best}</Text> : null}

      <View style={{ flexDirection: 'row', gap: 12, alignSelf: 'stretch' }}>
        <Stat title="Answered" value={String(session.answeredCount)} />
        <Stat title="Best combo" value={String(session.bestCombo)} />
        {daily && <Stat title="Streak" value={`🔥 ${progress.currentStreak}`} />}
      </View>

      {result && (
        <View style={{ alignSelf: 'stretch', gap: 12 }}>
          <DailyGrid result={result} />
          <Press style={s.primary} onPress={() => Share.share({ message: progress.shareText(result) })}>
            <Text style={s.primaryText}>Share result</Text>
          </Press>
          <Text style={[styles.caption, { textAlign: 'center' }]}>A new puzzle drops at midnight</Text>
        </View>
      )}

      <View style={{ alignSelf: 'stretch', gap: 10, marginTop: 12 }}>
        {!daily && (
          <Press style={s.primary} onPress={onPlayAgain}><Text style={s.primaryText}>↻  Play again</Text></Press>
        )}
        <Press onPress={onDone}>
          <Glass style={s.secondary}><Text style={styles.headline}>Done</Text></Glass>
        </Press>
      </View>
    </View>
  );
}

function Stat({ title, value }: { title: string; value: string }) {
  return (
    <Glass style={{ flex: 1, alignItems: 'center', paddingVertical: 12, borderRadius: 16 }}>
      <Text style={[styles.h2, { fontSize: 19 }]}>{value}</Text>
      <Text style={styles.caption}>{title}</Text>
    </Glass>
  );
}

/** Coloured squares for each daily answer, with the category icon underneath. */
export function DailyGrid({ result }: { result: DailyResult }) {
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {result.marks.map((ok, i) => (
        <View key={i} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
          <View style={{ height: 26, alignSelf: 'stretch', borderRadius: 6, backgroundColor: ok ? colors.green : colors.red }} />
          {result.categories[i] && <Text style={{ fontSize: 11 }}>{categoryInfo[result.categories[i]].emoji}</Text>}
        </View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  icon: { width: 92, height: 92, borderRadius: 46, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  headline: { color: '#fff', fontSize: 32, fontWeight: '900', textAlign: 'center' },
  score: { color: '#fff', fontSize: 64, fontWeight: '900', fontVariant: ['tabular-nums'] },
  best: { backgroundColor: colors.amber, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999 },
  primary: { backgroundColor: '#fff', minHeight: 54, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  primaryText: { color: '#000', fontSize: 17, fontWeight: '800' },
  secondary: { minHeight: 54, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
});
