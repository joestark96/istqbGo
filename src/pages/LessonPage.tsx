import React, { useState, useEffect, useCallback } from 'react';
import { IonPage, IonContent, IonIcon, useIonViewWillEnter } from '@ionic/react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { closeOutline, heart, star, trophy, diamond, flame } from 'ionicons/icons';
import confetti from 'canvas-confetti';
import { SYLLABUS_UNITS } from '../data/syllabusData';
import { soundService } from '../services/soundService';
import { storageService } from '../services/storageService';
import { Lesson, Question, Unit } from '../types/istqb';
import { MultipleChoiceExercise } from '../components/LessonExercise/MultipleChoiceExercise';
import { MatchingPairsExercise } from '../components/LessonExercise/MatchingPairsExercise';
import { WordBankExercise } from '../components/LessonExercise/WordBankExercise';
import { BvaPuzzleExercise } from '../components/LessonExercise/BvaPuzzleExercise';
import { FeedbackDrawer } from '../components/FeedbackModal';
import { TestyMascot } from '../components/TestyMascot';

export const LessonPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [unit, setUnit] = useState<Unit | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [correctAnswerText, setCorrectAnswerText] = useState<string>('');
  const [hearts, setHearts] = useState<number>(storageService.getProgress().hearts);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [isHeartOut, setIsHeartOut] = useState<boolean>(false);

  const resetAndLoadLesson = useCallback(() => {
    // Resetear todo el estado de la lección para permitir repeticiones limpias
    setCurrentIndex(0);
    setIsAnswered(false);
    setIsCorrect(false);
    setCorrectAnswerText('');
    setCorrectCount(0);
    setIsFinished(false);
    setIsHeartOut(false);
    setHearts(storageService.getProgress().hearts);

    // Buscar la lección
    for (const u of SYLLABUS_UNITS) {
      const found = u.lessons.find(l => l.id === lessonId);
      if (found) {
        setLesson(found);
        setUnit(u);
        break;
      }
    }
  }, [lessonId]);

  useEffect(() => {
    resetAndLoadLesson();
  }, [resetAndLoadLesson, location.key]);

  useIonViewWillEnter(() => {
    resetAndLoadLesson();
  });

  if (!lesson || !unit) {
    return (
      <IonPage>
        <IonContent className="ion-padding">
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <p>Cargando lección...</p>
            <button onClick={() => navigate('/path')} className="duo-btn duo-btn-ghost">
              Volver al Roadmap
            </button>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  const currentQuestion: Question = lesson.questions[currentIndex];
  const progressPercent = ((currentIndex) / lesson.questions.length) * 100;

  const handleAnswer = (correct: boolean, solutionText: string) => {
    setIsCorrect(correct);
    setCorrectAnswerText(solutionText);
    setIsAnswered(true);

    if (correct) {
      soundService.playCorrect();
      setCorrectCount(prev => prev + 1);
    } else {
      soundService.playWrong();
      const stillHasHeart = storageService.loseHeart();
      const currentHearts = storageService.getProgress().hearts;
      setHearts(currentHearts);

      if (!stillHasHeart || currentHearts === 0) {
        setIsHeartOut(true);
      }
    }
  };

  const handleContinue = () => {
    setIsAnswered(false);

    if (currentIndex + 1 < lesson.questions.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Completó la lección!
      finishLesson();
    }
  };

  const finishLesson = () => {
    setIsFinished(true);
    soundService.playLevelUp();

    // Lanzar confeti estilo Duolingo
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#58CC02', '#1CB0F6', '#FF9600', '#FFC800', '#CE82FF'],
      });
    } catch {
      // ignore
    }

    const accuracy = Math.round(((correctCount + (isCorrect ? 1 : 0)) / lesson.questions.length) * 100);
    let stars = 1;
    if (accuracy >= 90) stars = 3;
    else if (accuracy >= 65) stars = 2;

    storageService.completeLesson(
      lesson.id,
      unit.id,
      stars,
      accuracy,
      lesson.xpReward,
      lesson.gemReward
    );
  };

  return (
    <IonPage>
      <IonContent style={{ '--background': 'var(--app-bg)' } as React.CSSProperties}>
        {/* Pantalla de Victoria si terminó la lección */}
        {isFinished ? (
          <div
            style={{
              maxWidth: '500px',
              margin: '0 auto',
              padding: '40px 24px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '90vh',
            }}
          >
            <TestyMascot mood="cheering" size={140} bubbleText="¡Excelente trabajo en QA!" />

            <h1 style={{ fontSize: '28px', fontWeight: 900, color: '#58CC02', margin: '20px 0 8px' }}>
              ¡Lección Completada!
            </h1>
            <p style={{ fontSize: '15px', color: '#777', margin: '0 0 24px' }}>
              Has avanzado en el programa de certificación ISTQB CTFL v4.0
            </p>

            {/* Tarjetas de Estadísticas Duolingo */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', width: '100%', marginBottom: '32px' }}>
              <div
                style={{
                  background: '#FFF3E0',
                  border: '2px solid #FFB74D',
                  borderRadius: '16px',
                  padding: '16px 8px',
                }}
              >
                <div style={{ color: '#FF9600', fontSize: '18px', fontWeight: 900 }}>
                  +{lesson.xpReward}
                </div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#A06200', textTransform: 'uppercase' }}>
                  Total XP
                </div>
              </div>

              <div
                style={{
                  background: '#E8F5E9',
                  border: '2px solid #81C784',
                  borderRadius: '16px',
                  padding: '16px 8px',
                }}
              >
                <div style={{ color: '#58CC02', fontSize: '18px', fontWeight: 900 }}>
                  {Math.round((correctCount / lesson.questions.length) * 100)}%
                </div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#2E7D32', textTransform: 'uppercase' }}>
                  Precisión
                </div>
              </div>

              <div
                style={{
                  background: '#E1F5FE',
                  border: '2px solid #4FC3F7',
                  borderRadius: '16px',
                  padding: '16px 8px',
                }}
              >
                <div style={{ color: '#1CB0F6', fontSize: '18px', fontWeight: 900 }}>
                  +{lesson.gemReward} 💎
                </div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#0277BD', textTransform: 'uppercase' }}>
                  Gemas
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                soundService.playClick();
                navigate('/path');
              }}
              className="duo-btn duo-btn-primary"
              style={{
                width: '100%',
                padding: '16px',
                fontSize: '17px',
              }}
            >
              CONTINUAR AL ROADMAP
            </button>
          </div>
        ) : (
          /* Flujo Normal de la Lección */
          <div style={{ maxWidth: '640px', margin: '0 auto', padding: '16px 16px 140px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* Header de la Lección: Botón cerrar, Barra de progreso, Vidas */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px' }}>
              <button
                onClick={() => {
                  soundService.playClick();
                  navigate('/path');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#afafaf',
                  padding: '4px',
                  display: 'flex',
                }}
              >
                <IonIcon icon={closeOutline} style={{ fontSize: '28px' }} />
              </button>

              {/* Barra de Progreso Verde Duolingo */}
              <div
                style={{
                  flex: 1,
                  height: '14px',
                  background: '#E5E5E5',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${progressPercent}%`,
                    background: '#58CC02',
                    borderRadius: '10px',
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>

              {/* Indicador de Vidas */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#FF4B4B', fontWeight: 800, fontSize: '16px' }}>
                <IonIcon icon={heart} style={{ fontSize: '22px' }} />
                <span>{hearts}</span>
              </div>
            </div>

            {/* Pregunta Activa */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              {currentQuestion.type === 'multiple-choice' || currentQuestion.type === 'true-false' ? (
                <MultipleChoiceExercise
                  key={currentQuestion.id}
                  question={currentQuestion}
                  disabled={isAnswered}
                  onAnswer={handleAnswer}
                />
              ) : currentQuestion.type === 'matching-pairs' ? (
                <MatchingPairsExercise
                  key={currentQuestion.id}
                  question={currentQuestion}
                  disabled={isAnswered}
                  onAnswer={handleAnswer}
                />
              ) : currentQuestion.type === 'word-bank' ? (
                <WordBankExercise
                  key={currentQuestion.id}
                  question={currentQuestion}
                  disabled={isAnswered}
                  onAnswer={handleAnswer}
                />
              ) : currentQuestion.type === 'bva-puzzle' ? (
                <BvaPuzzleExercise
                  key={currentQuestion.id}
                  question={currentQuestion}
                  disabled={isAnswered}
                  onAnswer={handleAnswer}
                />
              ) : null}
            </div>

            {/* Bottom Drawer de Retroalimentación */}
            <FeedbackDrawer
              isOpen={isAnswered}
              isCorrect={isCorrect}
              explanation={currentQuestion.explanation}
              correctAnswerText={correctAnswerText}
              onContinue={handleContinue}
            />
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};
export default LessonPage;
