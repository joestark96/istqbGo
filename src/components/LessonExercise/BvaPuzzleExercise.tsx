import React, { useState, useEffect } from 'react';
import { BvaPuzzleQuestion } from '../../types/istqb';
import { soundService } from '../../services/soundService';

interface Props {
  question: BvaPuzzleQuestion;
  disabled: boolean;
  onAnswer: (isCorrect: boolean, answerText: string) => void;
}

export const BvaPuzzleExercise: React.FC<Props> = ({ question, disabled, onAnswer }) => {
  const [selectedNums, setSelectedNums] = useState<number[]>([]);

  useEffect(() => {
    setSelectedNums([]);
  }, [question.id]);

  const toggleNumber = (num: number) => {
    if (disabled) return;
    soundService.playClick();
    if (selectedNums.includes(num)) {
      setSelectedNums(selectedNums.filter(n => n !== num));
    } else {
      setSelectedNums([...selectedNums, num]);
    }
  };

  const handleCheck = () => {
    if (disabled || selectedNums.length === 0) return;
    const sortedSelected = [...selectedNums].sort((a, b) => a - b);
    const sortedTarget = [...question.targetValues].sort((a, b) => a - b);

    const isCorrect =
      sortedSelected.length === sortedTarget.length &&
      sortedSelected.every((val, idx) => val === sortedTarget[idx]);

    onAnswer(isCorrect, sortedTarget.join(', '));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '19px', fontWeight: 800, color: 'var(--app-text)', margin: '0' }}>
        {question.prompt}
      </h2>

      {/* Visual representation of range */}
      <div
        style={{
          background: '#EAF7FD',
          border: '2px solid #1CB0F6',
          borderRadius: '16px',
          padding: '16px',
          textAlign: 'center',
        }}
      >
        <span style={{ fontSize: '12px', fontWeight: 800, color: '#1899D6', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
          Rango Especificado
        </span>
        <div style={{ fontSize: '20px', fontWeight: 900, color: '#0F5F87' }}>
          [{question.min} ... {question.max}]
        </div>
        <p style={{ margin: '6px 0 0', fontSize: '13px', color: '#555' }}>
          Selecciona exactamente los <strong>4 valores límite</strong> (2 por frontera) de las opciones siguientes:
        </p>
      </div>

      {/* Options grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
        {question.options.map(num => {
          const isSelected = selectedNums.includes(num);
          return (
            <button
              key={num}
              disabled={disabled}
              onClick={() => toggleNumber(num)}
              style={{
                padding: '16px 8px',
                borderRadius: '14px',
                background: isSelected ? '#58CC02' : '#FFFFFF',
                border: `2px solid ${isSelected ? '#46A302' : '#E5E5E5'}`,
                boxShadow: isSelected ? '0 4px 0 #46A302' : '0 3px 0 #E5E5E5',
                color: isSelected ? '#FFFFFF' : '#3C3C3C',
                fontSize: '18px',
                fontWeight: 900,
                cursor: disabled ? 'default' : 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              {num}
            </button>
          );
        })}
      </div>

      {!disabled && (
        <button
          disabled={selectedNums.length === 0}
          onClick={handleCheck}
          className="duo-btn duo-btn-primary"
          style={{
            marginTop: '20px',
            padding: '16px',
            fontSize: '17px',
            opacity: selectedNums.length === 0 ? 0.4 : 1,
            cursor: selectedNums.length === 0 ? 'not-allowed' : 'pointer',
          }}
        >
          COMPROBAR ({selectedNums.length} seleccionados)
        </button>
      )}
    </div>
  );
};

