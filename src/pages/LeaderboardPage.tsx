import React, { useState, useEffect } from 'react';
import { IonPage, IonContent, IonIcon } from '@ionic/react';
import { trophy, shield, flame, arrowUp, arrowDown } from 'ionicons/icons';
import { HeaderBar } from '../components/HeaderBar';
import { storageService } from '../services/storageService';
import { UserProgress } from '../types/istqb';
import { TestyMascot } from '../components/TestyMascot';

interface Competitor {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  isUser?: boolean;
}

export const LeaderboardPage: React.FC = () => {
  const [progress, setProgress] = useState<UserProgress>(storageService.getProgress());

  useEffect(() => {
    const unsub = storageService.subscribe(setProgress);
    return unsub;
  }, []);

  // Lista simulada de competidores QA en la Liga
  const mockCompetitors: Competitor[] = [
    { id: 'c1', name: 'Laura QA Lead', avatar: '👩‍💻', xp: 480 },
    { id: 'c2', name: 'Carlos Test Automation', avatar: '👨‍🔧', xp: 390 },
    { id: 'c3', name: 'Ana ISTQB Scholar', avatar: '👩‍🎓', xp: 320 },
    { id: 'c4', name: 'Diego Regression Pro', avatar: '🧑‍💻', xp: 260 },
    { id: 'c5', name: 'Tú (Nutria QA)', avatar: '🦦', xp: progress.leaguePoints || progress.xp, isUser: true },
    { id: 'c6', name: 'Sofia Bug Hunter', avatar: '🐞', xp: 140 },
    { id: 'c7', name: 'Martín DevOps', avatar: '🚀', xp: 110 },
    { id: 'c8', name: 'Elena Agile Tester', avatar: '👩‍🔬', xp: 80 },
    { id: 'c9', name: 'Pablo Junior Tester', avatar: '🧑‍💼', xp: 40 },
    { id: 'c10', name: 'Lucia Explorer', avatar: '🔍', xp: 20 },
  ];

  // Ordenar por XP descendente
  const ranked = [...mockCompetitors].sort((a, b) => b.xp - a.xp);
  const userRank = ranked.findIndex(c => c.isUser) + 1;

  return (
    <IonPage>
      <HeaderBar />
      <IonContent style={{ '--background': 'var(--app-bg)' } as React.CSSProperties}>
        <div style={{ maxWidth: '640px', margin: '0 auto', padding: '16px 16px 100px' }}>
          
          {/* Header de la Liga */}
          <div
            style={{
              background: 'linear-gradient(135deg, #FF9600 0%, #D47B00 100%)',
              borderRadius: '24px',
              padding: '24px',
              color: '#FFFFFF',
              boxShadow: '0 8px 0 #9E5B00',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '24px',
            }}
          >
            <div>
              <span
                style={{
                  background: 'rgba(255, 255, 255, 0.25)',
                  fontSize: '11px',
                  fontWeight: 900,
                  letterSpacing: '0.8px',
                  padding: '4px 10px',
                  borderRadius: '12px',
                  textTransform: 'uppercase',
                }}
              >
                División Activa
              </span>
              <h1 style={{ fontSize: '24px', fontWeight: 900, margin: '8px 0 4px' }}>
                Liga {progress.currentLeague} 🏆
              </h1>
              <p style={{ margin: 0, fontSize: '13px', opacity: 0.95 }}>
                Los mejores 3 ascienden a la siguiente Liga el domingo.
              </p>
            </div>
            <TestyMascot mood={userRank <= 3 ? 'cheering' : 'happy'} size={90} />
          </div>

          {/* Estado de ascenso */}
          <div
            style={{
              background: '#FFFFFF',
              border: '2px solid #E5E5E5',
              borderRadius: '16px',
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '20px',
              boxShadow: '0 3px 0 #E5E5E5',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IonIcon icon={trophy} style={{ color: '#FFC800', fontSize: '22px' }} />
              <span style={{ fontSize: '14px', fontWeight: 800, color: '#3C3C3C' }}>
                Estás en el puesto <strong>#{userRank}</strong>
              </span>
            </div>
            <span
              style={{
                fontSize: '12px',
                fontWeight: 800,
                color: userRank <= 3 ? '#58CC02' : '#777',
                background: userRank <= 3 ? '#E8F5E9' : '#F0F0F0',
                padding: '4px 8px',
                borderRadius: '8px',
              }}
            >
              {userRank <= 3 ? '🟢 Zona de Ascenso' : '⚪ Zona Segura'}
            </span>
          </div>

          {/* Tabla de Clasificación */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {ranked.map((comp, idx) => {
              const rank = idx + 1;
              const isTop3 = rank <= 3;
              const isUser = comp.isUser;

              return (
                <div
                  key={comp.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '14px 16px',
                    borderRadius: '16px',
                    background: isUser ? '#DDF4FF' : '#FFFFFF',
                    border: `2px solid ${isUser ? '#1CB0F6' : '#E5E5E5'}`,
                    boxShadow: isUser ? '0 3px 0 #1899D6' : '0 2px 0 #E5E5E5',
                  }}
                >
                  {/* Posición */}
                  <span
                    style={{
                      width: '28px',
                      fontWeight: 900,
                      fontSize: '15px',
                      color: rank === 1 ? '#FFC800' : rank === 2 ? '#B0BEC5' : rank === 3 ? '#CD7F32' : '#888',
                    }}
                  >
                    {rank}
                  </span>

                  {/* Avatar */}
                  <span style={{ fontSize: '24px', marginRight: '12px' }}>
                    {comp.avatar}
                  </span>

                  {/* Nombre */}
                  <div style={{ flex: 1 }}>
                    <span
                      style={{
                        fontWeight: isUser ? 900 : 700,
                        fontSize: '15px',
                        color: isUser ? '#1899D6' : '#3C3C3C',
                      }}
                    >
                      {comp.name}
                    </span>
                    {isTop3 && (
                      <span style={{ fontSize: '11px', color: '#58CC02', fontWeight: 800, marginLeft: '6px' }}>
                        ▲ Ascenso
                      </span>
                    )}
                  </div>

                  {/* Puntuación XP */}
                  <span style={{ fontWeight: 900, fontSize: '14.5px', color: '#555' }}>
                    {comp.xp} XP
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};
export default LeaderboardPage;
