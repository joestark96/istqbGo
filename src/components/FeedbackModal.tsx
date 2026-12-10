import React from 'react';
import { IonIcon } from '@ionic/react';
import { checkmarkCircle, closeCircle, bookOutline } from 'ionicons/icons';

interface FeedbackDrawerProps {
  isOpen: boolean;
  isCorrect: boolean;
  explanation: string;
  correctAnswerText?: string;
  onContinue: () => void;
}

export const FeedbackDrawer: React.FC<FeedbackDrawerProps> = ({
  isOpen,
  isCorrect,
  explanation,
  correctAnswerText,
  onContinue,
}) => {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: isCorrect ? '#d7ffb8' : '#ffdfe0',
        borderTop: `3px solid ${isCorrect ? '#58cc02' : '#ea2b2b'}`,
        padding: '20px 24px 28px',
        zIndex: 9999,
        boxShadow: '0 -10px 25px rgba(0,0,0,0.15)',
        animation: 'slideUp 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div style={{ maxWidth: '650px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {/* Header with Icon and Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <IonIcon
            icon={isCorrect ? checkmarkCircle : closeCircle}
            style={{
              fontSize: '38px',
              color: isCorrect ? '#58cc02' : '#ea2b2b',
            }}
          />
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: '22px',
                fontWeight: 900,
                color: isCorrect ? '#257000' : '#ea2b2b',
              }}
            >
              {isCorrect ? '¡Excelente!' : 'Respuesta incorrecta'}
            </h3>
            {!isCorrect && correctAnswerText && (
              <p style={{ margin: '4px 0 0', fontSize: '14px', fontWeight: 700, color: '#a01212' }}>
                Respuesta correcta: <span style={{ fontWeight: 800 }}>{correctAnswerText}</span>
              </p>
            )}
          </div>
        </div>

        {/* ISTQB Syllabus Explanation Card */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(4px)',
            borderRadius: '12px',
            padding: '12px 14px',
            border: `1.5px solid ${isCorrect ? '#a6e37e' : '#f7a8a8'}`,
            fontSize: '13.5px',
            lineHeight: '1.45',
            color: '#333',
            display: 'flex',
            gap: '10px',
            alignItems: 'flex-start',
          }}
        >
          <IonIcon icon={bookOutline} style={{ fontSize: '18px', color: isCorrect ? '#58cc02' : '#ea2b2b', marginTop: '2px', flexShrink: 0 }} />
          <div>
            <span style={{ fontWeight: 800, fontSize: '12px', textTransform: 'uppercase', color: isCorrect ? '#408902' : '#b21e1e', letterSpacing: '0.5px', display: 'block', marginBottom: '2px' }}>
              Base Oficial ISTQB® CTFL v4.0
            </span>
            {explanation}
          </div>
        </div>

        {/* Continue Action Button */}
        <button
          onClick={onContinue}
          className={`duo-btn ${isCorrect ? 'duo-btn-primary' : 'duo-btn-danger'}`}
          style={{
            width: '100%',
            padding: '16px',
            fontSize: '17px',
            marginTop: '4px',
          }}
        >
          CONTINUAR
        </button>
      </div>
    </div>
  );
};

