import * as Haptics from 'expo-haptics';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { QuestionCard } from '../components/QuestionCard';
import { SummaryCard } from '../components/SummaryCard';
import { CategoryBackground, Pill, Press, styles } from '../components/ui';
import { useProgress } from '../engine/progress';
import { FeedItem, GameSession, useGameSession } from '../engine/session';
import { BLITZ_SECONDS, DAILY_COUNT, GameMode, SURVIVAL_LIVES, colors, modeTitle } from '../theme';

/**
 * The vertical, swipe-up feed of question cards (Reels / TikTok style).
 * Tap an answer, read the fun fact, swipe up for the next card.
 */
export function FeedScreen({ mode, onClose }: { mode: GameMode; onClose: () => void }) {
  const progress = useProgress();
  const { session, reset } = useGameSession(mode, progress);
  const insets = useSafeAreaInsets();
  const list = useRef<FlatList<FeedItem>>(null);
  const [page, setPage] = useState({ width: 0, height: 0 });
  const [index, setIndex] = useState(0);

  const current = session.items[Math.min(index, session.items.length - 1)];
  const canSwipe = !current || session.isAnswered(current) || session.isOver;

  useEffect(() => { session.start(); }, [session]);
  useEffect(() => { session.prepare(index); }, [session, index]);

  // Blitz timer ran out or survival lives are gone: jump to the results.
  useEffect(() => {
    if (!session.isOver || mode.kind === 'daily') return;
    const t = setTimeout(() => {
      list.current?.scrollToIndex({ index: session.items.length - 1, animated: true });
    }, 900);
    return () => clearTimeout(t);
  }, [session, session.isOver, mode.kind]);

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width !== page.width || height !== page.height) setPage({ width, height });
  };

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!page.height) return;
    setIndex(Math.round(e.nativeEvent.contentOffset.y / page.height));
  };

  const answered = useCallback((item: FeedItem, correct: boolean) => {
    Haptics.notificationAsync(correct ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error)
      .catch(() => {});
    if (mode.kind !== 'blitz') return;
    setTimeout(() => {
      const i = session.items.findIndex((it) => it.id === item.id);
      if (session.isOver || i < 0 || i + 1 >= session.items.length) return;
      list.current?.scrollToIndex({ index: i + 1, animated: true });
      setIndex(i + 1);
    }, 650);
  }, [mode.kind, session]);

  const playAgain = () => {
    reset().start();
    setIndex(0);
    list.current?.scrollToOffset({ offset: 0, animated: false });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.base }}>
      <CategoryBackground category={current?.question?.category ?? (mode.kind === 'outlines' ? 'outline' : undefined)} />
      <View style={{ paddingTop: insets.top }}>
        <HUD session={session} onClose={onClose} />
      </View>
      {/* Measure the list's own box (no padding inside it), so each card is exactly one page tall. */}
      <View style={{ flex: 1, marginBottom: insets.bottom }} onLayout={onLayout}>
        {page.height > 0 && (
          <FlatList
            ref={list}
            data={session.items}
            keyExtractor={(it) => it.id}
            extraData={session.answeredCount + (session.isOver ? 1000 : 0)}
            pagingEnabled
            snapToInterval={page.height}
            snapToAlignment="start"
            decelerationRate="fast"
            disableIntervalMomentum
            style={{ height: page.height }}
            scrollEnabled={canSwipe}
            showsVerticalScrollIndicator={false}
            onMomentumScrollEnd={onScrollEnd}
            onScroll={onScrollEnd}
            scrollEventThrottle={32}
            getItemLayout={(_, i) => ({ length: page.height, offset: page.height * i, index: i })}
            windowSize={3}
            initialNumToRender={2}
            renderItem={({ item }) => item.question
              ? <QuestionCard question={item.question} session={session} width={page.width} height={page.height}
                  onAnswer={(c) => answered(item, c)} />
              : <SummaryCard session={session} progress={progress} width={page.width} height={page.height}
                  onPlayAgain={playAgain} onDone={onClose} />}
          />
        )}
      </View>
    </View>
  );
}

/** Top bar: close button, mode name and the live score, timer or lives. */
function HUD({ session, onClose }: { session: GameSession; onClose: () => void }) {
  const m = session.mode;
  let trailing: React.ReactNode;
  if (m.kind === 'daily') {
    trailing = <Pill>{`📅 ${Math.min(session.answeredCount + 1, DAILY_COUNT)}/${DAILY_COUNT}`}</Pill>;
  } else if (m.kind === 'blitz') {
    trailing = <><BlitzTimer endTime={session.endTime} /><Pill>{`✓ ${session.score}`}</Pill></>;
  } else if (m.kind === 'survival') {
    const hearts = Array.from({ length: SURVIVAL_LIVES }, (_, i) => (i < session.lives ? '❤️' : '🤍')).join('');
    trailing = <><Pill>{hearts}</Pill><Pill>{`✓ ${session.score}`}</Pill></>;
  } else if (session.runTotal > 0) {
    trailing = <Pill>{`✓ ${session.score} · ${Math.min(session.answeredCount + 1, session.runTotal)}/${session.runTotal}`}</Pill>;
  } else {
    trailing = <Pill>{`✓ ${session.score}/${session.answeredCount}`}</Pill>;
  }
  return (
    <View style={hud.row}>
      <Press onPress={onClose} style={hud.close} accessibilityLabel="Close">
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '900' }}>✕</Text>
      </Press>
      <View style={{ flex: 1 }}>
        <Text style={styles.headline}>{modeTitle(m)}</Text>
        {session.combo >= 3 && <Text style={hud.combo}>🔥 {session.combo} in a row</Text>}
      </View>
      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>{trailing}</View>
    </View>
  );
}

/** Countdown ring for the 60-second blitz. */
function BlitzTimer({ endTime }: { endTime: number | null }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(t);
  }, []);
  const remaining = Math.max(0, endTime === null ? BLITZ_SECONDS : (endTime - now) / 1000);
  const r = 16, c = 2 * Math.PI * r;
  const color = remaining < 10 ? colors.heart : '#fff';
  return (
    <View style={{ width: 38, height: 38, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={38} height={38} style={StyleSheet.absoluteFill}>
        <Circle cx={19} cy={19} r={r} stroke="rgba(255,255,255,0.2)" strokeWidth={4} fill="none" />
        <Circle cx={19} cy={19} r={r} stroke={color} strokeWidth={4} fill="none" strokeLinecap="round"
          strokeDasharray={`${c} ${c}`} strokeDashoffset={c * (1 - remaining / BLITZ_SECONDS)}
          transform="rotate(-90 19 19)" />
      </Svg>
      <Text style={{ color: '#fff', fontSize: 13, fontWeight: '800' }}>{Math.ceil(remaining)}</Text>
    </View>
  );
}

const hud = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 8 },
  close: { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.16)', alignItems: 'center', justifyContent: 'center' },
  combo: { color: '#FDBA74', fontSize: 12, fontWeight: '800' },
});
