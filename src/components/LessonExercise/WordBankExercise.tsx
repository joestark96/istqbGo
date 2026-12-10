import React, { useState, useEffect } from 'react';
import { WordBankQuestion } from '../../types/istqb';
import { soundService } from '../../services/soundService';

interface Props {
  question: WordBankQuestion;
  disabled: boolean;
  onAnswer: (isCorrect: boolean, answerText: string) => void;
}

export const WordBankExercise: React.FC<Props> = ({ question, disabled, onAnswer }) => {
  const [selectedTokens, setSelectedTokens] = useState<string[]>([]);
  const [availableTokens, setAvailableTokens] = useState<string[]>([...question.bankOptions]);

  useEffect(() => {
    setSelectedTokens([]);
    setAvailableTokens([...question.bankOptions]);
  }, [question.id, question.bankOptions]);

  const handleAddToken = (token: string, index: number) => {
    if (disabled) return;
    soundService.playClick();
    setSelectedTokens([...selectedTokens, token]);
    const updated = [...availableTokens];
    updated.splice(index, 1);
    setAvailableTokens(updated);
  };

  const handleRemoveToken = (token: string, index: number) => {
    if (disabled) return;
    soundService.playClick();
    const updated = [...selectedTokens];
    updated.splice(index, 1);
    setSelectedTokens(updated);
    setAvailableTokens([...availableTokens, token]);
  };

  const handleCheck = () => {
    if (disabled || selectedTokens.length === 0) return;
    const isCorrect = selectedTokens.join(' ') === question.correctSequence.join(' ');
    onAnswer(isCorrect, question.correctSequence.join(' '));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '19px', fontWeight: 800, color: 'var(--app-text)', margin: '0' }}>
        {question.prompt}
      </h2>

      {question.preText && (
        <p style={{ fontSize: '16px', fontWeight: 600, color: '#555', fontStyle: 'italic', margin: 0 }}>
          "{question.preText} ..."
        </p>
      )}

      {/* Target construction sentence area */}
      <div
        style={{
          minHeight: '85px',
          padding: '16px',
          background: '#F7F7F7',
          borderRadius: '16px',
          border: '2px dashed #D0D0D0',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          alignItems: 'center',
        }}
      >
        {selectedTokens.length === 0 ? (
          <span style={{ color: '#AFAFAF', fontSize: '14px', fontStyle: 'italic' }}>
            Toca las palabras abajo para colocarlas aquí en orden...
          </span>
        ) : (
          selectedTokens.map((word, idx) => (
            <button
              key={idx}
              disabled={disabled}
              onClick={() => handleRemoveToken(word, idx)}
              className="word-chip word-chip-selected"
              style={{
                background: '#FFFFFF',
                border: '2px solid #1CB0F6',
                boxShadow: '0 3px 0 #1899D6',
                borderRadius: '12px',
                padding: '8px 14px',
                fontSize: '15px',
                fontWeight: 700,
                color: '#1CB0F6',
                cursor: disabled ? 'default' : 'pointer',
                animation: 'popIn 0.15s ease-out',
              }}
            >
              {word}
            </button>
          ))
        )}
      </div>

      {/* Word bank pool */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '10px', justifyContent: 'center' }}>
        {availableTokens.map((word, idx) => (
          <button
            key={idx}
            disabled={disabled}
            onClick={() => handleAddToken(word, idx)}
            className="word-chip"
            style={{
              background: '#FFFFFF',
              border: '2px solid #E5E5E5',
              boxShadow: '0 3px 0 #E5E5E5',
              borderRadius: '12px',
              padding: '10px 16px',
              fontSize: '15px',
              fontWeight: 700,
              color: '#4B4B4B',
              cursor: disabled ? 'default' : 'pointer',
              transition: 'all 0.1s ease',
            }}
          >
            {word}
          </button>
        ))}
      </div>

      {!disabled && (
        <button
          disabled={selectedTokens.length === 0}
          onClick={handleCheck}
          className="duo-btn duo-btn-primary"
          style={{
            marginTop: '20px',
            padding: '16px',
            fontSize: '17px',
            opacity: selectedTokens.length === 0 ? 0.4 : 1,
            cursor: selectedTokens.length === 0 ? 'not-allowed' : 'pointer',
          }}
        >
          COMPROBAR
        </button>
      )}
    </div>
  );
};

