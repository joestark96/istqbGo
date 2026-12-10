import React, { useState } from 'react';
import { IonPage, IonContent, IonIcon } from '@ionic/react';
import { bookOutline, searchOutline, bulbOutline, checkmarkCircle, arrowForward } from 'ionicons/icons';
import { useNavigate } from 'react-router-dom';
import { HeaderBar } from '../components/HeaderBar';
import { ISTQB_THEORY_UNITS } from '../data/theoryData';
import { soundService } from '../services/soundService';

export const TheoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedUnitId, setSelectedUnitId] = useState<string>('unit-1');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');

  const currentUnit = ISTQB_THEORY_UNITS.find(u => u.unitId === selectedUnitId) || ISTQB_THEORY_UNITS[0];
  const categories = ['Todas', 'Conceptos', 'Proceso', 'Técnicas', 'Gestión'];

  const filteredSections = currentUnit.sections.filter(sec => {
    const matchesCat = selectedCategory === 'Todas' || sec.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    if (!q) return matchesCat;
    const matchesQuery =
      sec.title.toLowerCase().includes(q) ||
      sec.summary.toLowerCase().includes(q) ||
      sec.keyPoints.some(p => p.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <IonPage>
      <HeaderBar />
      <IonContent style={{ '--background': 'var(--app-bg)' } as React.CSSProperties}>
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '16px 16px 100px' }}>
          {/* Título */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: 900, color: 'var(--app-text)', margin: 0 }}>
                Teoría ISTQB®
              </h1>
              <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--app-text-muted)' }}>
                Guía de estudio por capítulo para dominar antes de practicar
              </p>
            </div>
            <span
              style={{
                background: 'rgba(88, 204, 2, 0.14)',
                color: '#58CC02',
                border: '1.5px solid rgba(88, 204, 2, 0.35)',
                padding: '5px 10px',
                borderRadius: '12px',
                fontSize: '11px',
                fontWeight: 900,
              }}
            >
              CTFL v4.0
            </span>
          </div>

          {/* Selector horizontal de Unidades */}
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '10px', marginBottom: '14px' }}>
            {ISTQB_THEORY_UNITS.map(u => {
              const active = u.unitId === selectedUnitId;
              return (
                <button
                  key={u.unitId}
                  onClick={() => {
                    soundService.playClick();
                    setSelectedUnitId(u.unitId);
                  }}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '14px',
                    border: `2px solid ${active ? u.themeColor : 'var(--app-border)'}`,
                    background: active ? u.themeColor : 'var(--app-surface)',
                    color: active ? '#FFFFFF' : 'var(--app-text)',
                    fontSize: '12.5px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  Unidad {u.unitNumber}
                </button>
              );
            })}
          </div>

          {/* Banner de la Unidad Seleccionada */}
          <div
            style={{
              background: currentUnit.themeColor,
              borderRadius: '22px',
              padding: '20px',
              color: '#FFFFFF',
              boxShadow: '0 6px 0 rgba(0,0,0,0.18)',
              marginBottom: '18px',
            }}
          >
            <span
              style={{
                background: 'rgba(0,0,0,0.2)',
                fontSize: '11px',
                fontWeight: 900,
                padding: '3px 10px',
                borderRadius: '10px',
                textTransform: 'uppercase',
              }}
            >
              {currentUnit.chapterLabel}
            </span>
            <h2 style={{ fontSize: '21px', fontWeight: 900, margin: '8px 0 4px' }}>
              {currentUnit.title}
            </h2>
            <p style={{ margin: '0 0 14px', fontSize: '13px', opacity: 0.95, lineHeight: '1.45' }}>
              {currentUnit.description}
            </p>
            <button
              onClick={() => {
                soundService.playClick();
                navigate('/path');
              }}
              style={{
                background: 'rgba(255,255,255,0.22)',
                border: '1.5px solid rgba(255,255,255,0.45)',
                color: '#FFFFFF',
                borderRadius: '12px',
                padding: '8px 14px',
                fontSize: '12.5px',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>Ir a practicar al Roadmap</span>
              <IonIcon icon={arrowForward} />
            </button>
          </div>

          {/* Buscador */}
          <div
            className="app-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'var(--app-surface)',
              border: '2px solid var(--app-border)',
              borderRadius: '16px',
              padding: '8px 14px',
              marginBottom: '12px',
            }}
          >
            <IonIcon icon={searchOutline} style={{ fontSize: '19px', color: 'var(--app-text-muted)', marginRight: '10px' }} />
            <input
              type="text"
              placeholder="Buscar tema en esta unidad..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                border: 'none',
                outline: 'none',
                width: '100%',
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--app-text)',
                background: 'transparent',
              }}
            />
          </div>

          {/* Categorías */}
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '16px' }}>
            {categories.map(cat => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    soundService.playClick();
                    setSelectedCategory(cat);
                  }}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '12px',
                    border: `1.5px solid ${active ? '#1CB0F6' : 'var(--app-border)'}`,
                    background: active ? '#1CB0F6' : 'var(--app-surface)',
                    color: active ? '#FFFFFF' : 'var(--app-text-muted)',
                    fontSize: '12px',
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

          {/* Tarjetas de Teoría */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filteredSections.length === 0 ? (
              <div
                className="app-card"
                style={{
                  background: 'var(--app-surface)',
                  border: '2px solid var(--app-border)',
                  borderRadius: '18px',
                  padding: '28px',
                  textAlign: 'center',
                  color: 'var(--app-text-muted)',
                  fontWeight: 700,
                }}
              >
                No se encontraron secciones con ese filtro.
              </div>
            ) : (
              filteredSections.map(sec => (
                <div
                  key={sec.id}
                  className="app-card"
                  style={{
                    background: 'var(--app-surface)',
                    border: '2px solid var(--app-border)',
                    borderRadius: '20px',
                    padding: '18px',
                    boxShadow: '0 3px 0 var(--app-border)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px' }}>
                    <span
                      style={{
                        background: 'rgba(28, 176, 246, 0.14)',
                        color: '#1CB0F6',
                        fontSize: '11px',
                        fontWeight: 800,
                        padding: '3px 9px',
                        borderRadius: '10px',
                      }}
                    >
                      <IonIcon icon={bookOutline} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                      {sec.category}
                    </span>
                    <span
                      style={{
                        background: 'var(--app-surface-alt)',
                        color: 'var(--app-text-muted)',
                        fontSize: '11px',
                        fontWeight: 800,
                        padding: '3px 8px',
                        borderRadius: '8px',
                      }}
                    >
                      {sec.kLevel}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '17px', fontWeight: 900, color: 'var(--app-text)', margin: '0 0 8px' }}>
                    {sec.title}
                  </h3>
                  <p style={{ fontSize: '13.5px', color: 'var(--app-text-muted)', lineHeight: '1.5', margin: '0 0 12px' }}>
                    {sec.summary}
                  </p>

                  {/* Puntos clave */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {sec.keyPoints.map((pt, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13.5px', color: 'var(--app-text)', lineHeight: '1.45' }}>
                        <IonIcon icon={checkmarkCircle} style={{ color: '#58CC02', fontSize: '17px', marginTop: '2px', flexShrink: 0 }} />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>

                  {/* Ejemplos */}
                  {sec.examples && sec.examples.map((ex, i) => (
                    <div
                      key={i}
                      style={{
                        marginTop: '12px',
                        background: 'var(--app-surface-alt)',
                        borderLeft: '3px solid #1CB0F6',
                        borderRadius: '0 10px 10px 0',
                        padding: '10px 12px',
                        fontSize: '13px',
                        color: 'var(--app-text)',
                      }}
                    >
                      <strong style={{ color: '#1CB0F6' }}>{ex.title}:</strong> {ex.detail}
                    </div>
                  ))}

                  {/* Tip de Examen */}
                  {sec.examTip && (
                    <div
                      style={{
                        marginTop: '12px',
                        background: 'rgba(255, 150, 0, 0.12)',
                        border: '1.5px solid rgba(255, 150, 0, 0.35)',
                        borderRadius: '12px',
                        padding: '10px 12px',
                        fontSize: '12.5px',
                        color: 'var(--app-text)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                      }}
                    >
                      <IonIcon icon={bulbOutline} style={{ color: '#FF9600', fontSize: '18px', flexShrink: 0, marginTop: '1px' }} />
                      <div>
                        <strong style={{ color: '#FF9600' }}>Tip de Examen:</strong> {sec.examTip}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default TheoryPage;
