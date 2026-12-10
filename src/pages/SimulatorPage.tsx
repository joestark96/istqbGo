import React, { useState, useEffect } from 'react';
import { IonPage, IonContent, IonIcon, IonModal } from '@ionic/react';
import { timeOutline, checkmarkCircle, closeCircle, ribbonOutline, flagOutline, trophyOutline, refreshOutline } from 'ionicons/icons';
import confetti from 'canvas-confetti';
import { HeaderBar } from '../components/HeaderBar';
import { OFFICIAL_EXAM_QUESTIONS } from '../data/examData';
import { storageService } from '../services/storageService';
import { soundService } from '../services/soundService';
import { TestyMascot } from '../components/TestyMascot';

export const SimulatorPage: React.FC = () => {
  const [examActive, setExamActive] = useState<boolean>(false);
  const [examQuestions, setExamQuestions] = useState<typeof OFFICIAL_EXAM_QUESTIONS>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [timeLeft, setTimeLeft] = useState<number>(3600); // 60 minutos en segundos
  const [examFinished, setExamFinished] = useState<boolean>(false);
  const [showReview, setShowReview] = useState<boolean>(false);
  const [score, setScore] = useState<{ correct: number; total: number; passed: boolean; percent: number } | null>(null);

  // Timer del examen
  useEffect(() => {
    if (!examActive || examFinished) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleFinishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [examActive, examFinished]);

  const startExam = (full: boolean = true) => {
    soundService.playClick();
    const shuffled = [...OFFICIAL_EXAM_QUESTIONS].sort(() => Math.random() - 0.5);
    const chosen = full ? shuffled : shuffled.slice(0, 15);
    setExamQuestions(chosen);
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setTimeLeft(full ? 60 * 60 : 15 * 60);
    setExamFinished(false);
    setShowReview(false);
    setScore(null);
    setExamActive(true);
  };

  const handleSelectOption = (qIdx: number, optionIdx: number) => {
    soundService.playClick();
    setAnswers(prev => ({ ...prev, [qIdx]: optionIdx }));
  };

  const toggleFlag = (qIdx: number) => {
    soundService.playClick();
    setFlagged(prev => ({ ...prev, [qIdx]: !prev[qIdx] }));
  };

  const handleFinishExam = () => {
    let correct = 0;
    examQuestions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) {
        correct++;
      }
    });

    const total = examQuestions.length;
    const percent = Math.round((correct / total) * 100);
    const passed = percent >= 65;

    setScore({ correct, total, passed, percent });
    setExamFinished(true);

    if (passed) {
      soundService.playLevelUp();
      try {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.5 },
        });
      } catch {}
    } else {
      soundService.playWrong();
    }

    storageService.recordExamAttempt(correct, total, Math.round((3600 - timeLeft) / 60));
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <IonPage>
      <HeaderBar />
      <IonContent style={{ '--background': 'var(--app-bg)' } as React.CSSProperties}>
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '16px 16px 100px' }}>
          
          {/* Si el examen no ha iniciado */}
          {!examActive ? (
            <div>
              {/* Card de bienvenida al Simulador */}
              <div
                style={{
                  background: 'linear-gradient(135deg, #1CB0F6 0%, #0C7AB0 100%)',
                  borderRadius: '24px',
                  padding: '24px',
                  color: '#FFFFFF',
                  boxShadow: '0 8px 0 #095982',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '28px',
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
                    Simulador Oficial
                  </span>
                  <h1 style={{ fontSize: '24px', fontWeight: 900, margin: '8px 0 6px' }}>
                    Examen ISTQB® CTFL
                  </h1>
                  <p style={{ margin: 0, fontSize: '13px', opacity: 0.95 }}>
                    Mismo formato, ponderación K-Level y tiempo del examen real.
                  </p>
                </div>
                <TestyMascot mood="super" size={100} />
              </div>

              {/* Reglas del Examen Oficial */}
              <div
                style={{
                  background: '#FFFFFF',
                  border: '2px solid #E5E5E5',
                  borderRadius: '20px',
                  padding: '20px',
                  boxShadow: '0 4px 0 #E5E5E5',
                  marginBottom: '28px',
                }}
              >
                <h3 style={{ fontSize: '17px', fontWeight: 900, color: '#3C3C3C', margin: '0 0 14px' }}>
                  Normas Oficiales del ISTQB® Foundation:
                </h3>
                <ul style={{ paddingLeft: '20px', margin: 0, fontSize: '14px', color: '#555', lineHeight: '1.7' }}>
                  <li><strong>40 preguntas</strong> de opción múltiple con 1 sola opción correcta.</li>
                  <li><strong>60 minutos</strong> de tiempo límite reglamentario.</li>
                  <li><strong>65% de acierto requerido</strong> para aprobar (mínimo 26 sobre 40).</li>
                  <li>Cubre los 6 capítulos del Syllabus CTFL v4.0 (K1, K2 y K3).</li>
                </ul>
              </div>

              {/* Botones para iniciar */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <button
                  onClick={() => startExam(true)}
                  className="duo-btn duo-btn-primary"
                  style={{ padding: '16px', fontSize: '17px' }}
                >
                  🚀 INICIAR SIMULACRO COMPLETO (60 MIN)
                </button>

                <button
                  onClick={() => startExam(false)}
                  className="duo-btn duo-btn-secondary"
                  style={{ padding: '14px', fontSize: '15px' }}
                >
                  ⚡ MODO RÁPIDO: TEST DE 10 PREGUNTAS
                </button>
              </div>
            </div>
          ) : examFinished && score ? (
            /* Resultados del Examen */
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <TestyMascot mood={score.passed ? 'cheering' : 'sad'} size={130} />

              <h1
                style={{
                  fontSize: '28px',
                  fontWeight: 900,
                  color: score.passed ? '#58CC02' : '#FF4B4B',
                  margin: '18px 0 6px',
                }}
              >
                {score.passed ? '¡FELICITACIONES, APROBADA!' : '¡Ánimo! Casi lo logras'}
              </h1>
              <p style={{ fontSize: '15px', color: '#777', margin: '0 0 24px' }}>
                {score.passed
                  ? 'Cumples con los estándares para obtener la certificación ISTQB® CTFL.'
                  : 'Se requiere un mínimo de 65% para aprobar. ¡Sigue practicando en la ruta!'}
              </p>

              {/* Tarjeta de Calificación */}
              <div
                style={{
                  background: score.passed ? '#E8F5E9' : '#FFEBEE',
                  border: `2.5px solid ${score.passed ? '#58CC02' : '#FF4B4B'}`,
                  borderRadius: '20px',
                  padding: '24px',
                  marginBottom: '28px',
                }}
              >
                <div style={{ fontSize: '48px', fontWeight: 900, color: score.passed ? '#2E7D32' : '#C62828' }}>
                  {score.percent}%
                </div>
                <div style={{ fontSize: '16px', fontWeight: 800, color: '#555', marginTop: '4px' }}>
                  {score.correct} aciertos de {score.total} preguntas
                </div>
              </div>

              {/* Certificado Virtual si aprobó */}
              {score.passed && (
                <div
                  style={{
                    border: '3px dashed #FFC800',
                    background: '#FFFDE7',
                    borderRadius: '20px',
                    padding: '20px',
                    marginBottom: '28px',
                    textAlign: 'center',
                  }}
                >
                  <IonIcon icon={ribbonOutline} style={{ fontSize: '44px', color: '#F57F17' }} />
                  <h3 style={{ fontSize: '18px', fontWeight: 900, color: '#F57F17', margin: '8px 0' }}>
                    Certificado de Preparación ISTQB®
                  </h3>
                  <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>
                    Nivel alcanzado: <strong>Certified Tester Foundation Level (CTFL Ready)</strong>
                  </p>
                </div>
              )}

              {/* Botón para alternar revisión de preguntas */}
              <div style={{ margin: '20px 0' }}>
                <button
                  onClick={() => setShowReview(!showReview)}
                  className="duo-btn duo-btn-secondary"
                  style={{ width: '100%', padding: '14px', fontSize: '15px' }}
                >
                  {showReview ? '🔼 Ocultar Revisión' : `📋 Revisar las ${score.total} Preguntas y Explicaciones`}
                </button>
              </div>

              {/* Lista detallada de preguntas y respuestas */}
              {showReview && (
                <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
                  {examQuestions.map((q, idx) => {
                    const userPick = answers[idx];
                    const isRight = userPick === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        style={{
                          background: '#FFFFFF',
                          border: `2px solid ${isRight ? '#58CC02' : '#FF4B4B'}`,
                          borderRadius: '16px',
                          padding: '16px',
                          boxShadow: '0 3px 0 #E5E5E5',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <span style={{ fontSize: '11px', fontWeight: 900, color: '#1899D6', textTransform: 'uppercase' }}>
                            {q.chapter} • {q.kLevel || 'K2'}
                          </span>
                          <span
                            style={{
                              fontSize: '12px',
                              fontWeight: 800,
                              color: isRight ? '#2E7D32' : '#C62828',
                              background: isRight ? '#E8F5E9' : '#FFEBEE',
                              padding: '2px 8px',
                              borderRadius: '8px',
                            }}
                          >
                            {isRight ? '✓ Correcta' : '✗ Incorrecta'}
                          </span>
                        </div>

                        <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#3C3C3C', margin: '0 0 12px', lineHeight: '1.4' }}>
                          {idx + 1}. {q.prompt}
                        </h4>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px' }}>
                          {q.options.map((opt, optIdx) => {
                            const wasChosen = userPick === optIdx;
                            const isCorrectOpt = q.correctIndex === optIdx;

                            return (
                              <div
                                key={optIdx}
                                style={{
                                  padding: '8px 12px',
                                  borderRadius: '10px',
                                  fontSize: '13px',
                                  fontWeight: wasChosen || isCorrectOpt ? 700 : 500,
                                  background: isCorrectOpt
                                    ? '#E8F5E9'
                                    : wasChosen
                                    ? '#FFEBEE'
                                    : '#F9F9F9',
                                  border: `1.5px solid ${isCorrectOpt ? '#58CC02' : wasChosen ? '#FF4B4B' : '#E5E5E5'}`,
                                  color: isCorrectOpt ? '#2E7D32' : wasChosen ? '#C62828' : '#555',
                                  display: 'flex',
                                  gap: '8px',
                                  alignItems: 'center',
                                }}
                              >
                                <span>{String.fromCharCode(65 + optIdx)}.</span>
                                <span style={{ flex: 1 }}>{opt}</span>
                                {isCorrectOpt && <span style={{ fontWeight: 800, fontSize: '11px' }}>[CORRECTA]</span>}
                                {wasChosen && !isCorrectOpt && <span style={{ fontWeight: 800, fontSize: '11px' }}>[TU RESPUESTA]</span>}
                              </div>
                            );
                          })}
                        </div>

                        <div style={{ background: '#F0F9FF', border: '1.5px solid #BAE3F9', borderRadius: '10px', padding: '10px 12px', fontSize: '12.5px', color: '#0F5F87' }}>
                          <strong>Fundamento ISTQB:</strong> {q.explanation}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Botón para reintentar o volver */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button
                  onClick={() => startExam(true)}
                  className="duo-btn duo-btn-primary"
                  style={{ padding: '16px', fontSize: '16px' }}
                >
                  VOLVER A INTENTAR EXAMEN (40 PREGUNTAS)
                </button>
                <button
                  onClick={() => setExamActive(false)}
                  className="duo-btn duo-btn-ghost"
                  style={{ padding: '12px', fontSize: '15px' }}
                >
                  Volver al Menú de Exámenes
                </button>
              </div>
            </div>
          ) : (
            /* Pantalla del Examen en Curso */
            <div>
              {/* Barra superior de examen con cronómetro y finalizar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: '#FFFFFF',
                  padding: '12px 18px',
                  borderRadius: '16px',
                  border: '2px solid #E5E5E5',
                  boxShadow: '0 3px 0 #E5E5E5',
                  marginBottom: '16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, color: timeLeft < 300 ? '#FF4B4B' : '#3C3C3C', fontSize: '17px' }}>
                  <IonIcon icon={timeOutline} style={{ fontSize: '22px', color: timeLeft < 300 ? '#FF4B4B' : '#1CB0F6' }} />
                  <span>{formatTime(timeLeft)}</span>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => toggleFlag(currentIndex)}
                    style={{
                      background: flagged[currentIndex] ? '#FFE8E8' : '#F7F7F7',
                      border: `1.5px solid ${flagged[currentIndex] ? '#FF4B4B' : '#E5E5E5'}`,
                      borderRadius: '10px',
                      padding: '6px 10px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '12px',
                      fontWeight: 700,
                      color: flagged[currentIndex] ? '#FF4B4B' : '#777',
                    }}
                  >
                    <IonIcon icon={flagOutline} />
                    <span>{flagged[currentIndex] ? 'Marcada' : 'Marcar'}</span>
                  </button>

                  <button
                    onClick={handleFinishExam}
                    style={{
                      background: '#FF4B4B',
                      border: 'none',
                      borderRadius: '10px',
                      padding: '6px 12px',
                      color: '#FFFFFF',
                      fontSize: '12px',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    Entregar
                  </button>
                </div>
              </div>

              {/* Navegador de Preguntas tipo Cuadrícula */}
              <div
                style={{
                  display: 'flex',
                  gap: '6px',
                  overflowX: 'auto',
                  padding: '6px 0 14px',
                  marginBottom: '12px',
                }}
              >
                {examQuestions.map((_, idx) => {
                  const isCurrent = currentIndex === idx;
                  const isAnswered = answers[idx] !== undefined;
                  const isFlagged = flagged[idx];

                  return (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      style={{
                        minWidth: '34px',
                        height: '34px',
                        borderRadius: '10px',
                        border: `2px solid ${isCurrent ? '#1CB0F6' : isFlagged ? '#FF4B4B' : isAnswered ? '#58CC02' : '#E5E5E5'}`,
                        background: isCurrent ? '#DDF4FF' : isAnswered ? '#E8F5E9' : '#FFFFFF',
                        color: isCurrent ? '#1899D6' : isAnswered ? '#2E7D32' : '#555',
                        fontWeight: 800,
                        fontSize: '12px',
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Pregunta Actual */}
              {examQuestions[currentIndex] && (
                <div
                  style={{
                    background: '#FFFFFF',
                    border: '2px solid #E5E5E5',
                    borderRadius: '20px',
                    padding: '20px',
                    boxShadow: '0 4px 0 #E5E5E5',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 900, color: '#1899D6', textTransform: 'uppercase' }}>
                      {examQuestions[currentIndex].chapter}
                    </span>
                    <span style={{ background: '#F0F0F0', padding: '2px 8px', borderRadius: '8px', fontSize: '11px', fontWeight: 800, color: '#777' }}>
                      {examQuestions[currentIndex].kLevel || 'K2'}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#3C3C3C', lineHeight: '1.4', margin: '0 0 18px' }}>
                    {currentIndex + 1}. {examQuestions[currentIndex].prompt}
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {examQuestions[currentIndex].options.map((option, optIdx) => {
                      const isSelected = answers[currentIndex] === optIdx;

                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleSelectOption(currentIndex, optIdx)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '14px 16px',
                            borderRadius: '14px',
                            background: isSelected ? '#DDF4FF' : '#FFFFFF',
                            border: `2px solid ${isSelected ? '#1CB0F6' : '#E5E5E5'}`,
                            boxShadow: isSelected ? '0 3px 0 #1899D6' : '0 2px 0 #E5E5E5',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: '14.5px',
                            fontWeight: 600,
                            color: isSelected ? '#1899D6' : '#4B4B4B',
                          }}
                        >
                          <span
                            style={{
                              width: '24px',
                              height: '24px',
                              borderRadius: '50%',
                              border: `2px solid ${isSelected ? '#1CB0F6' : '#CCCCCC'}`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '11px',
                              fontWeight: 800,
                              background: isSelected ? '#1CB0F6' : 'transparent',
                              color: isSelected ? '#FFFFFF' : '#888',
                              flexShrink: 0,
                            }}
                          >
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span style={{ flex: 1 }}>{option}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Botones de navegación Anterior / Siguiente */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
                    <button
                      disabled={currentIndex === 0}
                      onClick={() => setCurrentIndex(prev => prev - 1)}
                      className="duo-btn duo-btn-ghost"
                      style={{ padding: '10px 18px', fontSize: '14px', opacity: currentIndex === 0 ? 0.3 : 1 }}
                    >
                      Anterior
                    </button>

                    {currentIndex + 1 < examQuestions.length ? (
                      <button
                        onClick={() => setCurrentIndex(prev => prev + 1)}
                        className="duo-btn duo-btn-secondary"
                        style={{ padding: '10px 22px', fontSize: '14px' }}
                      >
                        Siguiente
                      </button>
                    ) : (
                      <button
                        onClick={handleFinishExam}
                        className="duo-btn duo-btn-primary"
                        style={{ padding: '10px 22px', fontSize: '14px' }}
                      >
                        Finalizar Examen
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};
export default SimulatorPage;
