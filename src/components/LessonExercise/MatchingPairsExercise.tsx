import React, { useState, useEffect } from 'react';
import { MatchingQuestion } from '../../types/istqb';
import { soundService } from '../../services/soundService';

interface Props {
  question: MatchingQuestion;
  disabled: boolean;
  onAnswer: (isCorrect: boolean, answerText: string) => void;
}

export const MatchingPairsExercise: React.FC<Props> = ({ question, disabled, onAnswer }) => {
  const [leftSelected, setLeftSelected] = useState<string | null>(null);
  const [rightSelected, setRightSelected] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<boolean>(false);
  const [mistakes, setMistakes] = useState<number>(0);

  // Mezclamos la columna derecha una vez al montar
  const [shuffledRight, setShuffledRight] = useState<{ id: string; text: string }[]>([]);

  useEffect(() => {
    const rights = question.pairs.map(p => ({ id: p.id, text: p.right }));
    // Barajar
    const shuffled = [...rights].sort(() => Math.random() - 0.5);
    setShuffledRight(shuffled);
    setMatchedIds([]);
    setLeftSelected(null);
    setRightSelected(null);
  }, [question]);

  const handleLeftClick = (id: string) => {
    if (disabled || matchedIds.includes(id)) return;
    soundService.playClick();
    setLeftSelected(id);
    if (rightSelected) {
      checkMatch(id, rightSelected);
    }
  };

  const handleRightClick = (id: string) => {
    if (disabled || matchedIds.includes(id)) return;
    soundService.playClick();
    setRightSelected(id);
    if (leftSelected) {
      checkMatch(leftSelected, id);
    }
  };

  const checkMatch = (lId: string, rId: string) => {
    if (lId === rId) {
      // Pareja correcta!
      soundService.playCorrect();
      const updated = [...matchedIds, lId];
      setMatchedIds(updated);
      setLeftSelected(null);
      setRightSelected(null);

      // Si se completaron todas las parejas
      if (updated.length === question.pairs.length) {
        setTimeout(() => {
          onAnswer(mistakes === 0, '¡Todos los pares fueron emparejados correctamente!');
        }, 400);
      }
    } else {
      // Pareja incorrecta
      soundService.playWrong();
      setWrongFlash(true);
      setMistakes(prev => prev + 1);
      setTimeout(() => {
        setWrongFlash(false);
        setLeftSelected(null);
        setRightSelected(null);
      }, 700);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', maxWidth: '640px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '19px', fontWeight: 800, color: '#3c3c3c', margin: '0 0 10px' }}>
        {question.prompt}
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {/* Columna Izquierda */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {question.pairs.map(pair => {
            const isMatched = matchedIds.includes(pair.id);
            const isSelected = leftSelected === pair.id;

            return (
              <button
                key={pair.id}
                disabled={disabled || isMatched}
                onClick={() => handleLeftClick(pair.id)}
                style={{
                  padding: '14px 12px',
                  minHeight: '68px',
                  borderRadius: '14px',
                  background: isMatched ? '#E5E5E5' : isSelected ? (wrongFlash ? '#FFDFE0' : '#DDF4FF') : '#FFFFFF',
                  border: `2px solid ${isMatched ? '#D0D0D0' : isSelected ? (wrongFlash ? '#FF4B4B' : '#1CB0F6') : '#E5E5E5'}`,
                  boxShadow: isMatched ? 'none' : isSelected ? (wrongFlash ? '0 3px 0 #EA2B2B' : '0 3px 0 #1899D6') : '0 3px 0 #E5E5E5',
                  color: isMatched ? '#999999' : '#3C3C3C',
                  fontSize: '14px',
                  fontWeight: 700,
                  cursor: isMatched || disabled ? 'default' : 'pointer',
                  textAlign: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.15s ease',
                  opacity: isMatched ? 0.6 : 1,
                }}
              >
                {pair.left}
              </button>
            );
          })}
        </div>

        {/* Columna Derecha */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {shuffledRight.map(item => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = rightSelected === item.id;

            return (
              <button
                key={item.id}
                disabled={disabled || isMatched}
                onClick={() => handleRightClick(item.id)}
                style={{
                  padding: '14px 12px',
                  minHeight: '68px',
                  borderRadius: '14px',
                  background: isMatched ? '#E5E5E5' : isSelected ? (wrongFlash ? '#FFDFE0' : '#DDF4FF') : '#FFFFFF',
                  border: `2px solid ${isMatched ? '#D0D0D0' : isSelected ? (wrongFlash ? '#FF4B4B' : '#1CB0F6') : '#E5E5E5'}`,
                  boxShadow: isMatched ? 'none' : isSelected ? (wrongFlash ? '0 3px 0 #EA2B2B' : '0 3px 0 #1899D6') : '0 3px 0 #E5E5E5',
                  color: isMatched ? '#999999' : '#3C3C3C',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: isMatched || disabled ? 'default' : 'pointer',
                  textAlign: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.15s ease',
                  opacity: isMatched ? 0.6 : 1,
                }}
              >
                {item.text}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

