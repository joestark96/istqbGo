import React, { useState, useEffect } from 'react';
import { MultipleChoiceQuestion } from '../../types/istqb';
import { soundService } from '../../services/soundService';

interface Props {
  question: MultipleChoiceQuestion;
  disabled: boolean;
  onAnswer: (isCorrect: boolean, selectedAnswerText: string) => void;
}

export const MultipleChoiceExercise: React.FC<Props> = ({ question, disabled, onAnswer }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    setSelectedIndex(null);
  }, [question.id]);

  const handleSelect = (index: number) => {
    if (disabled) return;
    setSelectedIndex(index);
    soundService.playClick();
  };

  const handleSubmit = () => {
    if (selectedIndex === null || disabled) return;
    const isCorrect = selectedIndex === question.correctIndex;
    onAnswer(isCorrect, question.options[question.correctIndex]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', maxWidth: '600px', margin: '0 auto' }}>
      {question.context && (
        <span
          style={{
            alignSelf: 'flex-start',
            background: '#F0F2F5',
            color: '#65676B',
            fontSize: '12px',
            fontWeight: 800,
            padding: '4px 10px',
            borderRadius: '12px',
            textTransform: 'uppercase',
          }}
        >
          {question.context}
        </span>
      )}

      <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--app-text)', lineHeight: '1.4', margin: '0 0 10px' }}>
        {question.prompt}
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {question.options.map((option, idx) => {
          const isSelected = selectedIndex === idx;
          return (
            <button
              key={idx}
              disabled={disabled}
              onClick={() => handleSelect(idx)}
              className={`choice-card ${isSelected ? 'choice-card-selected' : ''}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '16px 18px',
                borderRadius: '16px',
                background: isSelected ? '#ddf4ff' : '#ffffff',
                border: `2.5px solid ${isSelected ? '#1cb0f6' : '#e5e5e5'}`,
                boxShadow: isSelected ? '0 3px 0 #1899d6' : '0 3px 0 #e5e5e5',
                cursor: disabled ? 'default' : 'pointer',
                textAlign: 'left',
                fontSize: '15.5px',
                fontWeight: 600,
                color: isSelected ? '#1899d6' : '#4b4b4b',
                transition: 'all 0.15s ease',
              }}
            >
              <span
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '10px',
                  border: `2px solid ${isSelected ? '#1cb0f6' : '#e5e5e5'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '13px',
                  color: isSelected ? '#1899d6' : '#afafaf',
                  flexShrink: 0,
                  background: isSelected ? '#ffffff' : '#f7f7f7',
                }}
              >
                {idx + 1}
              </span>
              <span style={{ flex: 1 }}>{option}</span>
            </button>
          );
        })}
      </div>

      {!disabled && (
        <button
          disabled={selectedIndex === null}
          onClick={handleSubmit}
          className="duo-btn duo-btn-primary"
          style={{
            marginTop: '20px',
            padding: '16px',
            fontSize: '17px',
            opacity: selectedIndex === null ? 0.4 : 1,
            cursor: selectedIndex === null ? 'not-allowed' : 'pointer',
          }}
        >
          COMPROBAR
        </button>
      )}
    </div>
  );
};

