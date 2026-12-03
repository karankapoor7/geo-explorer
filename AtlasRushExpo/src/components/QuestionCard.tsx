import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { GameSession } from '../engine/session';
import { AnswerOption, Question } from '../engine/questions';
import { categoryInfo, colors } from '../theme';
import { CountryShape } from './CountryShape';
import { PlateView } from './PlateView';
import { CategoryChip, Glass } from './ui';

type Look = 'idle' | 'correct' | 'wrong' | 'faded';

/** One full-screen question in the feed: prompt, picture, four answers, then a fun fact. */
export function QuestionCard({ question, session, width, height, onAnswer }: {
  question: Question; session: GameSession; width: number; height: number; onAnswer: (correct: boolean) => void;
}) {
  const chosen = session.answers[question.id];
  const answered = chosen !== undefined;
  const accent = categoryInfo[question.category].accent;
  const isGrid = question.options.some((o) => o.emoji);
  const autoAdvance = session.mode.kind === 'blitz';

  const look = (i: number): Look => {
    if (!answered) return 'idle';
    if (i === question.correctIndex) return 'correct';
    if (i === chosen) return 'wrong';
    return 'faded';
  };

  const tap = (i: number) => {
    if (answered || session.isOver) return;
    session.answer(question, i);
    onAnswer(i === question.correctIndex);
  };

  // Shrink the picture once the fact panel appears, so everything fits.
  const visualSize = Math.min(width - 40, height * (answered ? 0.22 : 0.34));

  return (
    <View style={{ width, height, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 14, gap: 12 }}>
      <CategoryChip category={question.category} />
      <Text style={s.prompt}>{question.prompt}</Text>

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Visual question={question} size={visualSize} width={width - 48} accent={accent} />
      </View>

      {answered && <FactPanel question={question} correct={chosen === question.correctIndex} />}

      <View style={isGrid ? s.grid : { gap: 10 }}>
        {question.options.map((o, i) => (
          <OptionButton key={i} option={o} look={look(i)} grid={isGrid} onPress={() => tap(i)}
            disabled={answered || session.isOver} />
        ))}
      </View>

      <SwipeHint visible={answered && !autoAdvance}
        text={session.isOver && session.mode.kind === 'daily' ? 'Swipe up for your results' : 'Swipe up'} />
    </View>
  );
}

function Visual({ question, size, width, accent }: { question: Question; size: number; width: number; accent: string }) {
  const v = question.visual;
  switch (v.kind) {
    case 'outline':
      return <CountryShape countryID={v.countryID} size={size} accent={accent} />;
    case 'bigEmoji':
      return <Text style={{ fontSize: size * 0.62, lineHeight: size * 0.8 }}>{v.emoji}</Text>;
    case 'plate':
      return <PlateView plate={v.plate} width={Math.min(width, size * 2.4)} />;
    case 'clue': {
      const bubble = Math.min(150, size * 0.55);
      return (
        <View style={{ alignItems: 'center', gap: 10, paddingHorizontal: 8 }}>
          <View style={{ width: bubble, height: bubble, borderRadius: bubble / 2, backgroundColor: accent + '2E',
            borderWidth: 1, borderColor: accent + '66', alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: bubble * 0.55, lineHeight: bubble * 0.7 }}>{v.emoji}</Text>
          </View>
          <Text numberOfLines={2} adjustsFontSizeToFit style={s.clueTitle}>{v.title}</Text>
          {v.subtitle ? <Text numberOfLines={3} style={s.clueSub}>{v.subtitle}</Text> : null}
        </View>
      );
    }
  }
}

function OptionButton({ option, look, grid, onPress, disabled }: {
  option: AnswerOption; look: Look; grid: boolean; onPress: () => void; disabled: boolean;
}) {
  const bg = look === 'correct' ? 'rgba(16,185,129,0.88)' : look === 'wrong' ? 'rgba(239,68,68,0.88)' : 'rgba(255,255,255,0.12)';
  const border = look === 'correct' ? '#6EE7B7' : look === 'wrong' ? '#FCA5A5' : look === 'idle' ? 'rgba(255,255,255,0.16)' : 'transparent';
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={option.label}
      style={({ pressed }) => [s.option, grid && s.optionGrid, {
        backgroundColor: bg, borderColor: border, borderWidth: look === 'idle' ? 1 : 2,
        opacity: look === 'faded' ? 0.45 : 1, transform: [{ scale: pressed ? 0.97 : 1 }],
      }]}>
      {option.emoji
        ? <Text style={{ fontSize: 54, lineHeight: 66, flex: 1, textAlign: 'center' }}>{option.emoji}</Text>
        : <Text numberOfLines={2} adjustsFontSizeToFit style={s.optionText}>{option.label}</Text>}
      {(look === 'correct' || look === 'wrong') && <Text style={s.mark}>{look === 'correct' ? '✓' : '✕'}</Text>}
    </Pressable>
  );
}

function FactPanel({ question, correct }: { question: Question; correct: boolean }) {
  const label = question.options[question.correctIndex].label;
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 280, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [anim]);
  return (
    <Animated.View style={{ opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
      <Glass style={{ padding: 14, flexDirection: 'row', gap: 12, borderRadius: 18 }}>
        <Text style={{ fontSize: 22 }}>{correct ? '✅' : '💡'}</Text>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={s.factTitle}>{correct ? `Nice! ${label}` : `It's ${label}`}</Text>
          <Text style={s.factBody}>{question.fact}</Text>
        </View>
      </Glass>
    </Animated.View>
  );
}

function SwipeHint({ visible, text }: { visible: boolean; text: string }) {
  const bounce = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(bounce, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(bounce, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [bounce]);
  return (
    <Animated.View style={{ height: 18, alignItems: 'center', opacity: visible ? 1 : 0,
      transform: [{ translateY: bounce.interpolate({ inputRange: [0, 1], outputRange: [2, -4] }) }] }}>
      <Text style={s.hint}>⌃  {text}</Text>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  prompt: { color: '#fff', fontSize: 28, fontWeight: '800' },
  clueTitle: { color: '#fff', fontSize: 32, fontWeight: '900', textAlign: 'center' },
  clueSub: { color: 'rgba(255,255,255,0.78)', fontSize: 18, textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  option: {
    minHeight: 56, borderRadius: 18, paddingHorizontal: 18, paddingVertical: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  optionGrid: { width: '48%', flexGrow: 1, paddingVertical: 6 },
  optionText: { flex: 1, color: '#fff', fontSize: 19, fontWeight: '700' },
  mark: { color: '#fff', fontSize: 22, fontWeight: '900' },
  factTitle: { color: '#fff', fontSize: 16, fontWeight: '800' },
  factBody: { color: 'rgba(255,255,255,0.86)', fontSize: 14, lineHeight: 19 },
  hint: { color: colors.dim, fontSize: 13, fontWeight: '700' },
});
