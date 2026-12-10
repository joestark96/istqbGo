import React from 'react';
import otterHappy from '../assets/otter_happy.png';
import otterCheering from '../assets/otter_cheering.png';
import otterSad from '../assets/otter_sad.png';
import otterThinking from '../assets/otter_thinking.png';

export type MascotMood = 'happy' | 'cheering' | 'sad' | 'thinking' | 'super';

interface MascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
  bubbleText?: string;
}

export const TestyMascot: React.FC<MascotProps> = ({
  mood = 'happy',
  size = 120,
  className = '',
  bubbleText,
}) => {
  // Selección de la imagen según la emoción solicitada
  const getImageByMood = () => {
    switch (mood) {
      case 'cheering':
      case 'super':
        return otterCheering;
      case 'sad':
        return otterSad;
      case 'thinking':
        return otterThinking;
      case 'happy':
      default:
        return otterHappy;
    }
  };

  const getMoodTransform = () => {
    switch (mood) {
      case 'cheering':
      case 'super':
        return 'scale(1.05) translateY(-2px)';
      case 'sad':
        return 'scale(0.98)';
      case 'thinking':
        return 'rotate(-3deg)';
      default:
        return 'scale(1)';
    }
  };

  const getMoodFilter = () => {
    switch (mood) {
      case 'super':
        return 'drop-shadow(0 0 16px rgba(255, 200, 0, 0.55))';
      case 'cheering':
        return 'drop-shadow(0 8px 16px rgba(88, 204, 2, 0.3))';
      default:
        return 'drop-shadow(0 6px 14px rgba(0, 0, 0, 0.12))';
    }
  };

  return (
    <div
      className={`mascot-container ${className}`}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
      }}
    >
      {/* Bocadillo de diálogo interactivo */}
      {bubbleText && (
        <div
          style={{
            background: '#ffffff',
            border: '2px solid #e5e5e5',
            borderRadius: '16px',
            padding: '8px 14px',
            fontSize: '13px',
            fontWeight: 800,
            color: '#3c3c3c',
            boxShadow: '0 4px 0 #e5e5e5',
            marginBottom: '8px',
            maxWidth: '220px',
            textAlign: 'center',
            position: 'relative',
            animation: 'popIn 0.3s ease-out',
            zIndex: 3,
          }}
        >
          {bubbleText}
          <div
            style={{
              position: 'absolute',
              bottom: '-8px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 0,
              height: 0,
              borderLeft: '8px solid transparent',
              borderRight: '8px solid transparent',
              borderTop: '8px solid #ffffff',
            }}
          />
        </div>
      )}

      {/* Contenedor del personaje nutria */}
      <div
        style={{
          width: `${size}px`,
          height: `${size}px`,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Destellos festivos al festejar */}
        {(mood === 'cheering' || mood === 'super') && (
          <div
            style={{
              position: 'absolute',
              top: '-4px',
              left: '-4px',
              right: '-4px',
              bottom: '-4px',
              pointerEvents: 'none',
              zIndex: 2,
            }}
          >
            <span style={{ position: 'absolute', top: 0, left: '4px', fontSize: '18px', animation: 'popIn 0.3s' }}>✨</span>
            <span style={{ position: 'absolute', top: '8px', right: '2px', fontSize: '16px', animation: 'popIn 0.4s' }}>⭐</span>
            <span style={{ position: 'absolute', bottom: '6px', left: '2px', fontSize: '14px', animation: 'popIn 0.5s' }}>🎉</span>
          </div>
        )}

        {/* Imagen en HD de la nutria kawaii según su emoción */}
        <img
          src={getImageByMood()}
          alt={`Nutria QA Mascot - ${mood}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            borderRadius: '24px',
            filter: getMoodFilter(),
            transform: getMoodTransform(),
            transition: 'all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            userSelect: 'none',
          }}
        />
      </div>
    </div>
  );
};
