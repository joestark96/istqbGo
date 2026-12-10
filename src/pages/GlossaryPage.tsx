import React, { useState } from 'react';
import { IonPage, IonContent, IonIcon } from '@ionic/react';
import { searchOutline, bookOutline, swapHorizontalOutline, sparklesOutline } from 'ionicons/icons';
import { HeaderBar } from '../components/HeaderBar';
import { GLOSSARY_TERMS } from '../data/glossaryData';
import { soundService } from '../services/soundService';
import { GlossaryTerm } from '../types/istqb';

export const GlossaryPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [flashcardMode, setFlashcardMode] = useState<boolean>(false);
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);

  const categories = ['Todos', 'Fundamentos', 'SDLC', 'Pruebas Estáticas', 'Técnicas', 'Gestión'];

  const filteredTerms = GLOSSARY_TERMS.filter(item => {
    const matchesSearch =
      item.termEs.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.termEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'Todos' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleNextCard = () => {
    soundService.playClick();
    setFlipped(false);
    setCardIndex(prev => (prev + 1) % filteredTerms.length);
  };

  const handlePrevCard = () => {
    soundService.playClick();
    setFlipped(false);
    setCardIndex(prev => (prev - 1 + filteredTerms.length) % filteredTerms.length);
  };

  const toggleFlip = () => {
    soundService.playClick();
    setFlipped(!flipped);
  };

  return (
    <IonPage>
      <HeaderBar />
      <IonContent style={{ '--background': 'var(--app-bg)' } as React.CSSProperties}>
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '16px 16px 100px' }}>
          
          {/* Header del Glosario */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: 900, color: 'var(--app-text)', margin: 0 }}>
                Glosario ISTQB®
              </h1>
              <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--app-text-muted)' }}>
                Términos y definiciones oficiales del Syllabus CTFL v4.0
              </p>
            </div>

            {/* Toggle Modo Flashcards */}
            <button
              onClick={() => {
                soundService.playClick();
                setFlashcardMode(!flashcardMode);
                setFlipped(false);
              }}
              className={`duo-btn ${flashcardMode ? 'duo-btn-secondary' : 'duo-btn-ghost'}`}
              style={{
                padding: '8px 14px',
                fontSize: '12px',
                borderRadius: '12px',
                border: flashcardMode ? 'none' : '1.5px solid #E5E5E5',
              }}
            >
              <IonIcon icon={sparklesOutline} style={{ marginRight: '6px' }} />
              {flashcardMode ? 'Ver Lista' : 'Modo Fichas'}
            </button>
          </div>

          {/* Si está en MODO FLASHCARD */}
          {flashcardMode && filteredTerms.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '20px' }}>
              <span style={{ fontSize: '13px', fontWeight: 800, color: '#AFAFAF', marginBottom: '12px' }}>
                Tarjeta {cardIndex + 1} de {filteredTerms.length}
              </span>

              {/* Ficha interactiva giratoria */}
              <div
                onClick={toggleFlip}
                style={{
                  width: '100%',
                  maxWidth: '460px',
                  minHeight: '260px',
                  background: flipped ? '#F0F9FF' : '#FFFFFF',
                  border: `2.5px solid ${flipped ? '#1CB0F6' : '#E5E5E5'}`,
                  boxShadow: `0 6px 0 ${flipped ? '#1899D6' : '#E5E5E5'}`,
                  borderRadius: '24px',
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  textAlign: 'center',
                  cursor: 'pointer',
                  userSelect: 'none',
                  transition: 'transform 0.2s ease',
                }}
              >
                {!flipped ? (
                  <>
                    <span style={{ background: '#E5F6FD', color: '#1899D6', padding: '4px 10px', borderRadius: '10px', fontSize: '11px', fontWeight: 800, marginBottom: '16px', textTransform: 'uppercase' }}>
                      {filteredTerms[cardIndex].category} • {filteredTerms[cardIndex].kLevel}
                    </span>
                    <h2 style={{ fontSize: '26px', fontWeight: 900, color: '#3C3C3C', margin: '0 0 8px' }}>
                      {filteredTerms[cardIndex].termEs}
                    </h2>
                    <span style={{ fontSize: '14px', color: '#888', fontStyle: 'italic', marginBottom: '24px' }}>
                      ({filteredTerms[cardIndex].termEn})
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#1CB0F6', fontSize: '13px', fontWeight: 800 }}>
                      <IonIcon icon={swapHorizontalOutline} /> Toca para ver definición
                    </div>
                  </>
                ) : (
                  <>
                    <h3 style={{ fontSize: '18px', fontWeight: 900, color: '#1899D6', margin: '0 0 12px' }}>
                      {filteredTerms[cardIndex].termEs}
                    </h3>
                    <p style={{ fontSize: '15px', color: '#4B4B4B', lineHeight: '1.5', margin: '0 0 16px' }}>
                      {filteredTerms[cardIndex].definition}
                    </p>
                    {filteredTerms[cardIndex].example && (
                      <div style={{ background: 'rgba(255,255,255,0.8)', border: '1.5px solid #BAE3F9', borderRadius: '12px', padding: '10px 14px', fontSize: '12.5px', color: '#0F5F87', textAlign: 'left' }}>
                        <strong>Ejemplo práctico:</strong> {filteredTerms[cardIndex].example}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Botones de Navegación de Flashcards */}
              <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
                <button
                  onClick={handlePrevCard}
                  className="duo-btn duo-btn-ghost"
                  style={{ padding: '12px 24px', fontSize: '14px', border: '1.5px solid #E5E5E5' }}
                >
                  Anterior
                </button>
                <button
                  onClick={handleNextCard}
                  className="duo-btn duo-btn-secondary"
                  style={{ padding: '12px 28px', fontSize: '15px' }}
                >
                  Siguiente Tarjeta
                </button>
              </div>
            </div>
          ) : (
            /* MODO LISTADO / BÚSQUEDA */
            <>
              {/* Buscador de términos */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: '#FFFFFF',
                  border: '2px solid #E5E5E5',
                  borderRadius: '16px',
                  padding: '8px 14px',
                  marginBottom: '16px',
                  boxShadow: '0 2px 0 #E5E5E5',
                }}
              >
                <IonIcon icon={searchOutline} style={{ fontSize: '20px', color: '#AFAFAF', marginRight: '10px' }} />
                <input
                  type="text"
                  placeholder="Buscar término (ej. Oráculo, Retest, BVA...)"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  style={{
                    border: 'none',
                    outline: 'none',
                    width: '100%',
                    fontSize: '14.5px',
                    fontWeight: 600,
                    color: '#3C3C3C',
                    background: 'transparent',
                  }}
                />
              </div>

              {/* Categorías / Chips */}
              <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '16px' }}>
                {categories.map(cat => {
                  const isSelected = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => {
                        soundService.playClick();
                        setSelectedCategory(cat);
                      }}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '12px',
                        border: `1.5px solid ${isSelected ? '#1CB0F6' : '#E5E5E5'}`,
                        background: isSelected ? '#1CB0F6' : '#FFFFFF',
                        color: isSelected ? '#FFFFFF' : '#666',
                        fontSize: '12.5px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Lista de Tarjetas de Términos */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {filteredTerms.map(term => (
                  <div
                    key={term.id}
                    style={{
                      background: '#FFFFFF',
                      border: '2px solid #E5E5E5',
                      borderRadius: '18px',
                      padding: '18px',
                      boxShadow: '0 3px 0 #E5E5E5',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <div>
                        <h3 style={{ fontSize: '17px', fontWeight: 900, color: '#3C3C3C', margin: 0 }}>
                          {term.termEs}
                        </h3>
                        <span style={{ fontSize: '13px', color: '#888', fontStyle: 'italic' }}>
                          {term.termEn}
                        </span>
                      </div>
                      <span
                        style={{
                          background: '#E5F6FD',
                          color: '#1899D6',
                          fontSize: '11px',
                          fontWeight: 800,
                          padding: '2px 8px',
                          borderRadius: '8px',
                        }}
                      >
                        {term.kLevel}
                      </span>
                    </div>

                    <p style={{ margin: '8px 0 12px', fontSize: '14px', color: '#4B4B4B', lineHeight: '1.45' }}>
                      {term.definition}
                    </p>

                    {term.example && (
                      <div
                        style={{
                          background: '#F9F9F9',
                          borderLeft: '3px solid #58CC02',
                          padding: '8px 12px',
                          borderRadius: '0 8px 8px 0',
                          fontSize: '12.5px',
                          color: '#555',
                        }}
                      >
                        <strong style={{ color: '#2B8200' }}>Ejemplo:</strong> {term.example}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};
export default GlossaryPage;
