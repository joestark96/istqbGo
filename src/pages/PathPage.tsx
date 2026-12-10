import React, { useState, useEffect } from 'react';
import { IonPage, IonContent, IonIcon, IonModal } from '@ionic/react';
import { star, lockClosed, checkmark, trophy, ribbon, bookOutline, play } from 'ionicons/icons';
import { useNavigate } from 'react-router-dom';
import { HeaderBar } from '../components/HeaderBar';
import { TestyMascot } from '../components/TestyMascot';
import { SYLLABUS_UNITS } from '../data/syllabusData';
import { storageService } from '../services/storageService';
import { soundService } from '../services/soundService';
import { Lesson, Unit, UserProgress } from '../types/istqb';

export const PathPage: React.FC = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState<UserProgress>(storageService.getProgress());
  const [selectedLesson, setSelectedLesson] = useState<{ lesson: Lesson; unit: Unit; isLocked: boolean } | null>(null);

  useEffect(() => {
    const unsub = storageService.subscribe(setProgress);
    return unsub;
  }, []);

  const isUnitUnlocked = (unitId: string): boolean => {
    return progress.unlockedUnits.includes(unitId);
  };

  const isLessonCompleted = (lessonId: string): boolean => {
    return !!progress.completedLessons[lessonId];
  };

  const getLessonStars = (lessonId: string): number => {
    return progress.completedLessons[lessonId]?.stars || 0;
  };

  // Determinar si una lección específica está desbloqueada
  const isLessonUnlocked = (unit: Unit, lessonIndex: number): boolean => {
    const currentLesson = unit.lessons[lessonIndex];
    // Si la lección ya fue completada, SIEMPRE está desbloqueada para repasar cuantas veces quiera
    if (isLessonCompleted(currentLesson.id)) return true;
    if (!isUnitUnlocked(unit.id)) return false;
    if (lessonIndex === 0) return true;
    const prevLesson = unit.lessons[lessonIndex - 1];
    return isLessonCompleted(prevLesson.id);
  };

  const handleNodeClick = (unit: Unit, lesson: Lesson, index: number) => {
    const unlocked = isLessonUnlocked(unit, index);
    soundService.playClick();
    setSelectedLesson({
      lesson,
      unit,
      isLocked: !unlocked,
    });
  };

  const startLesson = () => {
    if (selectedLesson && !selectedLesson.isLocked) {
      soundService.playClick();
      const id = selectedLesson.lesson.id;
      setSelectedLesson(null);
      // Pequeño timeout para que el modal se cierre suavemente sin bloquear el DOM
      setTimeout(() => {
        navigate(`/lesson/${id}`);
      }, 50);
    }
  };

  // Posición zig-zag del nodo Duolingo (-40px, 0px, 40px, 0px...)
  const getZigZagOffset = (index: number): number => {
    const pattern = [0, 42, 60, 30, -30, -60, -42];
    return pattern[index % pattern.length];
  };

  return (
    <IonPage>
      <HeaderBar />
      <IonContent style={{ '--background': 'var(--app-bg)' } as React.CSSProperties}>
        <div style={{ maxWidth: '640px', margin: '0 auto', padding: '16px 12px 100px' }}>
          
          {/* Header Banner de Bienvenida con Testy */}
          <div
            style={{
              background: 'linear-gradient(135deg, #58CC02 0%, #23AC00 100%)',
              borderRadius: '24px',
              padding: '20px 24px',
              color: '#FFFFFF',
              boxShadow: '0 8px 0 #1E8200',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '32px',
            }}
          >
            <div style={{ flex: 1, paddingRight: '12px' }}>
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
                Ruta Oficial de Certificación
              </span>
              <h1 style={{ fontSize: '22px', fontWeight: 900, margin: '8px 0 4px', letterSpacing: '-0.5px' }}>
                ¡Aprende ISTQB® Jugando!
              </h1>
              <p style={{ margin: 0, fontSize: '13px', opacity: 0.9, lineHeight: '1.4' }}>
                Domina los fundamentos de testing de software, supera el examen CTFL v4.0 y gana insignias.
              </p>
            </div>
            <TestyMascot mood="happy" size={90} />
          </div>

          {/* Listado de Unidades y Nodos tipo Duolingo */}
          {SYLLABUS_UNITS.map(unit => {
            const unitUnlocked = isUnitUnlocked(unit.id);

            return (
              <div key={unit.id} style={{ marginBottom: '48px' }}>
                {/* Banner de Unidad estilo Duolingo */}
                <div
                  style={{
                    backgroundColor: unit.color,
                    borderRadius: '20px',
                    padding: '18px 20px',
                    color: '#FFFFFF',
                    boxShadow: `0 6px 0 ${unit.darkColor}`,
                    marginBottom: '32px',
                    position: 'relative',
                    opacity: unitUnlocked ? 1 : 0.65,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <span style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', opacity: 0.9 }}>
                        SECCIÓN {unit.number}
                      </span>
                      <h2 style={{ fontSize: '20px', fontWeight: 900, margin: '2px 0 6px' }}>
                        {unit.title}
                      </h2>
                      <p style={{ margin: 0, fontSize: '13px', opacity: 0.95, maxWidth: '440px' }}>
                        {unit.description}
                      </p>
                    </div>
                    <div
                      style={{
                        background: 'rgba(0,0,0,0.15)',
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <IonIcon icon={unitUnlocked ? bookOutline : lockClosed} style={{ fontSize: '22px' }} />
                    </div>
                  </div>
                </div>

                {/* Camino de Nodos de Lecciones */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '26px' }}>
                  {unit.lessons.map((lesson, idx) => {
                    const unlocked = isLessonUnlocked(unit, idx);
                    const completed = isLessonCompleted(lesson.id);
                    const stars = getLessonStars(lesson.id);
                    const xOffset = getZigZagOffset(idx);
                    const isCurrent = unlocked && !completed;

                    return (
                      <div
                        key={lesson.id}
                        style={{
                          transform: `translateX(${xOffset}px)`,
                          position: 'relative',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                        }}
                      >
                        {/* Tooltip flotante si es la lección activa actual */}
                        {isCurrent && (
                          <div
                            style={{
                              position: 'absolute',
                              top: '-36px',
                              background: '#FFFFFF',
                              border: '2px solid #E5E5E5',
                              boxShadow: '0 3px 0 #E5E5E5',
                              padding: '4px 10px',
                              borderRadius: '12px',
                              fontWeight: 900,
                              fontSize: '11px',
                              color: unit.color,
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px',
                              whiteSpace: 'nowrap',
                              animation: 'popIn 0.3s ease',
                              zIndex: 2,
                            }}
                          >
                            ¡EMPIEZA AQUÍ!
                          </div>
                        )}

                        {/* Botón Circular de Lección estilo Duolingo */}
                        <button
                          onClick={() => handleNodeClick(unit, lesson, idx)}
                          className={`path-node ${isCurrent ? 'path-node-active' : ''} ${!unlocked ? 'path-node-locked' : ''}`}
                          style={{
                            backgroundColor: unlocked ? unit.color : '#E5E5E5',
                            boxShadow: unlocked ? `0 6px 0 ${unit.darkColor}` : '0 6px 0 #D0D0D0',
                            '--node-dark': unit.darkColor,
                          } as React.CSSProperties}
                        >
                          {completed ? (
                            <IonIcon icon={checkmark} style={{ fontSize: '38px', color: '#FFFFFF' }} />
                          ) : unlocked ? (
                            <IonIcon icon={star} style={{ fontSize: '34px', color: '#FFFFFF' }} />
                          ) : (
                            <IonIcon icon={lockClosed} style={{ fontSize: '28px', color: '#A0A0A0' }} />
                          )}
                        </button>

                        {/* Estrellas debajo del nodo si ya fue completado */}
                        {completed && (
                          <div style={{ display: 'flex', gap: '2px', marginTop: '6px' }}>
                            {[1, 2, 3].map(s => (
                              <IonIcon
                                key={s}
                                icon={star}
                                style={{
                                  fontSize: '14px',
                                  color: s <= stars ? '#FFC800' : '#D0D0D0',
                                }}
                              />
                            ))}
                          </div>
                        )}

                        {/* Subtítulo breve bajo el nodo */}
                        <span
                          style={{
                            fontSize: '12.5px',
                            fontWeight: 700,
                            color: unlocked ? 'var(--app-text)' : 'var(--app-text-muted)',
                            marginTop: completed ? '2px' : '6px',
                            textAlign: 'center',
                            maxWidth: '120px',
                          }}
                        >
                          {lesson.title}
                        </span>
                      </div>
                    );
                  })}

                  {/* Cofre de Recompensa al final de cada unidad */}
                  <div
                    style={{
                      transform: 'translateX(0px)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      marginTop: '10px',
                    }}
                  >
                    <div
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '20px',
                        background: '#FFC800',
                        boxShadow: '0 6px 0 #E5A800',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#754700',
                      }}
                    >
                      <IonIcon icon={trophy} style={{ fontSize: '30px' }} />
                    </div>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#AFAFAF', marginTop: '6px', textTransform: 'uppercase' }}>
                      Cofre de Sección {unit.number}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal de Detalle de Lección al tocar un nodo */}
        <IonModal
          isOpen={!!selectedLesson}
          onDidDismiss={() => setSelectedLesson(null)}
          breakpoints={[0, 0.7, 0.9]}
          initialBreakpoint={0.7}
          style={{ '--border-radius': '24px 24px 0 0' } as React.CSSProperties}
        >
          {selectedLesson && (
            <div style={{ padding: '24px 20px 40px', textAlign: 'center', background: 'var(--app-surface)', color: 'var(--app-text)', height: '100%', overflowY: 'auto' }}>
              <div
                style={{
                  width: '40px',
                  height: '4px',
                  background: '#E5E5E5',
                  borderRadius: '2px',
                  margin: '0 auto 20px',
                }}
              />

              <div
                style={{
                  width: '68px',
                  height: '68px',
                  borderRadius: '50%',
                  background: selectedLesson.isLocked ? '#E5E5E5' : selectedLesson.unit.color,
                  boxShadow: selectedLesson.isLocked ? '0 4px 0 #D0D0D0' : `0 4px 0 ${selectedLesson.unit.darkColor}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                  color: selectedLesson.isLocked ? '#A0A0A0' : '#FFFFFF',
                }}
              >
                <IonIcon icon={selectedLesson.isLocked ? lockClosed : play} style={{ fontSize: '32px' }} />
              </div>

              <h2 style={{ fontSize: '22px', fontWeight: 900, color: 'var(--app-text)', margin: '0 0 6px' }}>
                {selectedLesson.lesson.title}
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--app-text-muted)', margin: '0 0 16px' }}>
                {selectedLesson.lesson.subtitle}
              </p>

              {/* Recompensas */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '24px' }}>
                <span style={{ background: '#FFF3E0', color: '#E58500', padding: '6px 12px', borderRadius: '12px', fontWeight: 800, fontSize: '13px' }}>
                  +{selectedLesson.lesson.xpReward} XP
                </span>
                <span style={{ background: '#E5F6FD', color: '#1899D6', padding: '6px 12px', borderRadius: '12px', fontWeight: 800, fontSize: '13px' }}>
                  +{selectedLesson.lesson.gemReward} Gemas 💎
                </span>
              </div>

              {selectedLesson.isLocked ? (
                <div style={{ background: '#F7F7F7', padding: '14px', borderRadius: '16px', color: '#888', fontSize: '14px', fontWeight: 600 }}>
                  Completa las lecciones anteriores para desbloquear este módulo.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {isLessonCompleted(selectedLesson.lesson.id) && (
                    <div style={{ background: '#E8F5E9', border: '1.5px solid #A5D6A7', borderRadius: '14px', padding: '10px', fontSize: '13px', color: '#2E7D32', fontWeight: 700 }}>
                      ✅ Lección completada anteriormente ({getLessonStars(selectedLesson.lesson.id)} ⭐)
                    </div>
                  )}
                  <button
                    onClick={startLesson}
                    className="duo-btn duo-btn-primary"
                    style={{
                      width: '100%',
                      padding: '16px',
                      fontSize: '17px',
                    }}
                  >
                    {isLessonCompleted(selectedLesson.lesson.id)
                      ? `REPETIR Y PRACTICAR (+${selectedLesson.lesson.xpReward} XP)`
                      : `EMPEZAR (+${selectedLesson.lesson.xpReward} XP)`}
                  </button>
                </div>
              )}
            </div>
          )}
        </IonModal>
      </IonContent>
    </IonPage>
  );
};
export default PathPage;
