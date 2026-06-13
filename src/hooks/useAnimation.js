import { useState, useCallback } from 'react';

const DANCE_MOVES = [
  { id: 'dancing', label: '댄스', emoji: '💃', speed: 'fast' },
  { id: 'wiggling', label: '흔들기', emoji: '🕺', speed: 'fast' },
  { id: 'bouncing', label: '점프', emoji: '⬆️', speed: 'medium' },
  { id: 'spinning', label: '스핀', emoji: '🌀', speed: 'slow' },
  { id: 'waving', label: '손흔들기', emoji: '👋', speed: 'medium' },
  { id: 'floating', label: '둥실둥실', emoji: '🎈', speed: 'slow' },
];

export function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentMove, setCurrentMove] = useState(DANCE_MOVES[0]);
  const [musicNote, setMusicNote] = useState(false);

  const toggle = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const selectMove = useCallback((move) => {
    setCurrentMove(move);
    setIsPlaying(true);
  }, []);

  const triggerNote = useCallback(() => {
    setMusicNote(true);
    setTimeout(() => setMusicNote(false), 1000);
  }, []);

  return {
    isPlaying,
    currentMove,
    musicNote,
    toggle,
    selectMove,
    triggerNote,
    moves: DANCE_MOVES,
  };
}
