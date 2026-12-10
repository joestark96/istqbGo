import React, { useState, useEffect } from 'react';
import { IonHeader, IonToolbar, IonButtons, IonButton, IonIcon, IonModal, IonContent } from '@ionic/react';
import { flame, diamond, heart, volumeHighOutline, volumeMuteOutline, closeCircle } from 'ionicons/icons';
import { storageService } from '../services/storageService';
import { soundService } from '../services/soundService';
import { UserProgress } from '../types/istqb';
import { TestyMascot } from './TestyMascot';
import otterLogo from '../assets/otter_logo.png';

interface HeaderBarProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({ showBack = false, onBack }) => {
  const [progress, setProgress] = useState<UserProgress>(storageService.getProgress());
  const [soundOn, setSoundOn] = useState<boolean>(soundService.isEnabled());
  const [showHeartsModal, setShowHeartsModal] = useState<boolean>(false);

  useEffect(() => {
    const unsub = storageService.subscribe(setProgress);
    return unsub;
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    soundService.setSoundEnabled(next);
    setSoundOn(next);
    if (next) soundService.playClick();
  };

  const handleRefillHearts = () => {
    if (progress.gems >= 50) {
      storageService.refillHearts(50);
      soundService.playLevelUp();
      setShowHeartsModal(false);
    }
  };

  const handleFreePractice = () => {
    storageService.rewardFreeHeart();
    soundService.playCorrect();
  };

  return (
    <>
      <IonHeader className="ion-no-border" style={{ borderBottom: '2px solid var(--app-border)', backgroundColor: 'var(--app-surface)' }}>
        <IonToolbar style={{ '--background': 'var(--app-surface)', '--min-height': '60px' } as React.CSSProperties}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 16px',
              maxWidth: '800px',
              margin: '0 auto',
              width: '100%',
            }}
          >
            {/* Logo / Back Button */}
            {showBack ? (
              <button
                onClick={onBack}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '22px',
                  cursor: 'pointer',
                  color: '#afafaf',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <IonIcon icon={closeCircle} style={{ fontSize: '28px', color: '#afafaf' }} />
              </button>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <img
                  src={otterLogo}
                  alt="Nutria Sanrio QA Logo"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid #58CC02',
                    boxShadow: '0 2px 4px rgba(88,204,2,0.3)',
                  }}
                />
                <span
                  style={{
                    fontWeight: 900,
                    letterSpacing: '-0.5px',
                    color: '#58CC02',
                    fontSize: '18px',
                  }}
                >
                  istqbGo
                </span>
                <span
                  style={{
                    background: '#E5F6FD',
                    color: '#1CB0F6',
                    fontSize: '10px',
                    fontWeight: 800,
                    padding: '2px 6px',
                    borderRadius: '8px',
                    border: '1.5px solid #BAE3F9',
                  }}
                >
                  CTFL v4.0
                </span>
              </div>
            )}

            {/* Gamification Stats: Streaks, Gems, Hearts */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              {/* Streak */}
              <div
                title="Racha de días estudiando"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: '#FF9600',
                  fontWeight: 800,
                  fontSize: '15px',
                  cursor: 'pointer',
                }}
              >
                <IonIcon icon={flame} style={{ fontSize: '20px', color: '#FF9600' }} />
                <span>{progress.streakDays}</span>
              </div>

              {/* Gems */}
              <div
                title="Gemas acumuladas"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: '#1CB0F6',
                  fontWeight: 800,
                  fontSize: '15px',
                }}
              >
                <IonIcon icon={diamond} style={{ fontSize: '18px', color: '#1CB0F6' }} />
                <span>{progress.gems}</span>
              </div>

              {/* Hearts */}
              <button
                onClick={() => {
                  soundService.playClick();
                  setShowHeartsModal(true);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: '#FF4B4B',
                  fontWeight: 800,
                  fontSize: '15px',
                  cursor: 'pointer',
                  padding: '4px 6px',
                  borderRadius: '12px',
                  transition: 'background 0.2s',
                }}
              >
                <IonIcon icon={heart} style={{ fontSize: '20px', color: '#FF4B4B' }} />
                <span>{progress.hearts}</span>
              </button>

              {/* Sound Toggle */}
              <button
                onClick={toggleSound}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: soundOn ? '#58CC02' : '#afafaf',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '4px',
                }}
                title={soundOn ? 'Sonido activado' : 'Sonido silenciado'}
              >
                <IonIcon icon={soundOn ? volumeHighOutline : volumeMuteOutline} style={{ fontSize: '22px' }} />
              </button>
            </div>
          </div>
        </IonToolbar>
      </IonHeader>

      {/* Modal de Vidas / Recarga */}
      <IonModal isOpen={showHeartsModal} onDidDismiss={() => setShowHeartsModal(false)} className="hearts-modal">
        <IonContent className="ion-padding" style={{ '--background': '#ffffff' } as React.CSSProperties}>
          <div style={{ textAlign: 'center', padding: '24px 12px', maxWidth: '360px', margin: '0 auto' }}>
            <TestyMascot mood={progress.hearts > 0 ? 'happy' : 'sad'} size={110} bubbleText={progress.hearts === 0 ? '¡Necesitas vidas para continuar!' : '¡Mantén tus vidas al máximo!'} />
            
            <h2 style={{ fontWeight: 800, color: '#3c3c3c', marginTop: '16px', fontSize: '22px' }}>
              Tienes {progress.hearts} de {progress.maxHearts} vidas
            </h2>
            <p style={{ color: '#777', fontSize: '14px', lineHeight: '1.4' }}>
              Las vidas te permiten responder preguntas sin límite. Se regenera 1 vida cada 15 minutos automáticamente.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '24px' }}>
              <button
                disabled={progress.hearts >= progress.maxHearts || progress.gems < 50}
                onClick={handleRefillHearts}
                className="duo-btn duo-btn-primary"
                style={{
                  padding: '14px',
                  fontSize: '15px',
                  opacity: progress.hearts >= progress.maxHearts || progress.gems < 50 ? 0.5 : 1,
                }}
              >
                Recargar Vidas al Máximo (50 💎)
              </button>

              <button
                onClick={handleFreePractice}
                className="duo-btn duo-btn-secondary"
                style={{ padding: '12px', fontSize: '14px' }}
              >
                🎁 Regalo: +1 Vida Gratis
              </button>

              <button
                onClick={() => setShowHeartsModal(false)}
                className="duo-btn duo-btn-ghost"
                style={{ padding: '10px', fontSize: '14px' }}
              >
                Entendido
              </button>
            </div>
          </div>
        </IonContent>
      </IonModal>
    </>
  );
};
