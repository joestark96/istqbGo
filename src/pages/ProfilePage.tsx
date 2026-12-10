import React, { useState, useEffect, useRef } from 'react';
import { IonPage, IonContent, IonIcon, IonToggle, IonAlert } from '@ionic/react';
import {
  flame,
  trophy,
  ribbon,
  bookOutline,
  checkmarkCircle,
  moonOutline,
  notificationsOutline,
  cloudDownloadOutline,
  cloudUploadOutline,
  informationCircleOutline,
  sparklesOutline,
  refreshOutline,
  downloadOutline,
} from 'ionicons/icons';
import { HeaderBar } from '../components/HeaderBar';
import { storageService } from '../services/storageService';
import { soundService } from '../services/soundService';
import { backupService } from '../services/backupService';
import { notificationService } from '../services/notificationService';
import { UserProgress } from '../types/istqb';
import { TestyMascot } from '../components/TestyMascot';
import pkg from '../../package.json';

interface BadgeItem {
  id: string;
  title: string;
  desc: string;
  icon: string;
}

export const ProfilePage: React.FC = () => {
  const [progress, setProgress] = useState<UserProgress>(storageService.getProgress());
  const [notificationsOn, setNotificationsOn] = useState<boolean>(notificationService.isEnabled());
  const [reminderTime, setReminderTime] = useState<string>(notificationService.getReminderTime());
  const [lastBackup, setLastBackup] = useState<string | null>(backupService.getLastBackupDate());
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [checkingUpdate, setCheckingUpdate] = useState<boolean>(false);
  const [updateStatus, setUpdateStatus] = useState<'idle' | 'up-to-date' | 'available' | 'error'>('idle');
  const [remoteVersion, setRemoteVersion] = useState<string | null>(null);
  const [showResetAlert, setShowResetAlert] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const unsub = storageService.subscribe(setProgress);
    return unsub;
  }, []);

  const showNotice = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 4000);
  };

  const allBadges: BadgeItem[] = [
    { id: 'welcome-tester', title: 'Bienvenida al QA', desc: 'Iniciaste el camino oficial de ISTQB', icon: '🎯' },
    { id: 'first-lesson', title: 'Primera Lección', desc: 'Completaste tu primer módulo con éxito', icon: '⚡' },
    { id: 'perfect-score', title: 'Precisión 100%', desc: 'Lograste una lección sin ningún error', icon: '⭐' },
    { id: 'qa-apprentice', title: 'Aprendiz de QA', desc: 'Acumulaste más de 500 XP en ejercicios', icon: '🐛' },
    { id: 'qa-master', title: 'Maestro del Testing', desc: 'Superaste 1,500 XP en el syllabus', icon: '👑' },
    { id: 'certified-ready', title: 'ISTQB Certified Ready', desc: 'Aprobaste el simulacro de examen oficial (≥65%)', icon: '🎓' },
  ];

  const completedLessonsCount = Object.keys(progress.completedLessons || {}).length;
  const passedExamsCount = (progress.examAttempts || []).filter(e => e.passed).length;

  const handleToggleDarkMode = () => {
    soundService.playClick();
    storageService.toggleDarkMode();
  };

  const handleToggleNotifications = async (checked: boolean) => {
    soundService.playClick();
    if (checked) {
      const ok = await notificationService.scheduleDailyReminder(reminderTime);
      setNotificationsOn(ok);
      showNotice(ok ? `Recordatorio diario activado a las ${reminderTime}.` : 'Permiso de notificaciones denegado.');
    } else {
      await notificationService.cancelDailyReminder();
      setNotificationsOn(false);
      showNotice('Recordatorios diarios desactivados.');
    }
  };

  const handleTimeChange = async (newTime: string) => {
    setReminderTime(newTime);
    if (notificationsOn) {
      await notificationService.scheduleDailyReminder(newTime);
      showNotice(`Hora del recordatorio actualizada a ${newTime}.`);
    }
  };

  const handleTestNotification = async () => {
    soundService.playClick();
    const sent = await notificationService.sendTestNotification();
    showNotice(sent ? 'Notificación de prueba enviada.' : 'No se pudo enviar (verifica permisos de notificación).');
  };

  const handleExportBackup = async () => {
    soundService.playClick();
    try {
      const result = await backupService.exportToDriveOrShare();
      setLastBackup(backupService.getLastBackupDate());
      showNotice(
        result.shared
          ? `Respaldo "${result.fileName}" compartido correctamente.`
          : `Archivo "${result.fileName}" descargado.`
      );
    } catch {
      showNotice('No se pudo exportar el respaldo.');
    }
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        backupService.importBackupData(parsed);
        setLastBackup(backupService.getLastBackupDate());
        soundService.playLevelUp();
        showNotice('¡Progreso restaurado con éxito!');
      } catch (err) {
        soundService.playWrong();
        showNotice(err instanceof Error ? err.message : 'Archivo de respaldo inválido.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const confirmReset = () => {
    storageService.resetProgress();
    soundService.playWrong();
    setShowResetAlert(false);
    showNotice('Progreso reiniciado. ¡Empiezas con 50 💎!');
  };

  const handleRefillHeartsWithGems = () => {
    if (progress.hearts >= progress.maxHearts) {
      showNotice('Ya tienes todas tus vidas al máximo (5/5).');
      return;
    }
    const ok = storageService.refillHearts(50);
    if (ok) {
      soundService.playLevelUp();
      showNotice('¡Vidas recargadas al máximo (5/5) por 50 💎!');
    } else {
      soundService.playWrong();
      showNotice(`Necesitas 50 💎 para recargar vidas (tienes ${progress.gems} 💎).`);
    }
  };

  const isNewerVersion = (remote: string, current: string): boolean => {
    const r = remote.split('.').map(n => parseInt(n, 10) || 0);
    const c = current.split('.').map(n => parseInt(n, 10) || 0);
    for (let i = 0; i < Math.max(r.length, c.length); i++) {
      const rv = r[i] || 0;
      const cv = c[i] || 0;
      if (rv > cv) return true;
      if (rv < cv) return false;
    }
    return false;
  };

  const handleDownloadApk = (targetVersion: string = pkg.version) => {
    soundService.playClick();
    const apkUrl = `https://github.com/joestark96/istqbGo/raw/main/releases/istqbgo-v${targetVersion}.apk`;
    const link = document.createElement('a');
    link.href = apkUrl;
    link.setAttribute('download', `istqbgo-v${targetVersion}.apk`);
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => {
      window.location.href = apkUrl;
    }, 300);
  };

  const handleCheckUpdate = async () => {
    soundService.playClick();
    setCheckingUpdate(true);
    setUpdateStatus('idle');
    try {
      const res = await fetch(
        `https://raw.githubusercontent.com/joestark96/istqbGo/main/package.json?t=${Date.now()}`,
        { cache: 'no-store' }
      );
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();
      const latest = String(data.version || pkg.version);
      setRemoteVersion(latest);
      if (isNewerVersion(latest, pkg.version)) {
        setUpdateStatus('available');
        soundService.playLevelUp();
      } else {
        setUpdateStatus('up-to-date');
        soundService.playCorrect();
      }
    } catch {
      setUpdateStatus('error');
      soundService.playWrong();
    } finally {
      setCheckingUpdate(false);
    }
  };

  return (
    <IonPage>
      <HeaderBar />
      <IonContent style={{ '--background': 'var(--app-bg)' } as React.CSSProperties}>
        <div style={{ maxWidth: '640px', margin: '0 auto', padding: '16px 16px 100px' }}>
          {statusMessage && (
            <div
              style={{
                background: '#58CC02',
                color: '#FFFFFF',
                padding: '12px 16px',
                borderRadius: '14px',
                fontWeight: 800,
                fontSize: '13.5px',
                marginBottom: '16px',
                textAlign: 'center',
                boxShadow: '0 4px 0 #46A302',
                animation: 'popIn 0.2s ease',
              }}
            >
              {statusMessage}
            </div>
          )}

          {/* Header del Perfil */}
          <div
            className="app-card"
            style={{
              background: 'var(--app-surface)',
              border: '2px solid var(--app-border)',
              borderRadius: '24px',
              padding: '24px',
              boxShadow: '0 4px 0 var(--app-border)',
              textAlign: 'center',
              marginBottom: '24px',
            }}
          >
            <TestyMascot mood="happy" size={110} />

            <h1 style={{ fontSize: '24px', fontWeight: 900, color: 'var(--app-text)', margin: '14px 0 4px' }}>
              Futura Tester ISTQB®
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--app-text-muted)', margin: '0 0 16px', fontWeight: 600 }}>
              Preparando certificación Certified Tester Foundation Level (CTFL v4.0)
            </p>

            <span
              style={{
                background: 'rgba(28, 176, 246, 0.14)',
                color: '#1CB0F6',
                border: '1.5px solid rgba(28, 176, 246, 0.35)',
                padding: '6px 14px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 800,
                textTransform: 'uppercase',
              }}
            >
              Liga {progress.currentLeague} 🏆
            </span>
          </div>

          {/* Estadísticas Cuadrícula */}
          <h2 style={{ fontSize: '18px', fontWeight: 900, color: 'var(--app-text)', margin: '0 0 12px' }}>
            Estadísticas
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '24px' }}>
            <div
              className="app-card"
              style={{
                background: 'var(--app-surface)',
                border: '2px solid var(--app-border)',
                borderRadius: '16px',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <IonIcon icon={flame} style={{ fontSize: '28px', color: '#FF9600' }} />
              <div>
                <div style={{ fontSize: '18px', fontWeight: 900, color: 'var(--app-text)' }}>
                  {progress.streakDays} días
                </div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--app-text-muted)', textTransform: 'uppercase' }}>
                  Racha activa
                </div>
              </div>
            </div>

            <div
              className="app-card"
              style={{
                background: 'var(--app-surface)',
                border: '2px solid var(--app-border)',
                borderRadius: '16px',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <IonIcon icon={trophy} style={{ fontSize: '28px', color: '#FFC800' }} />
              <div>
                <div style={{ fontSize: '18px', fontWeight: 900, color: 'var(--app-text)' }}>
                  {progress.xp} XP
                </div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--app-text-muted)', textTransform: 'uppercase' }}>
                  Experiencia Total
                </div>
              </div>
            </div>

            <div
              className="app-card"
              style={{
                background: 'var(--app-surface)',
                border: '2px solid var(--app-border)',
                borderRadius: '16px',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <IonIcon icon={bookOutline} style={{ fontSize: '28px', color: '#58CC02' }} />
              <div>
                <div style={{ fontSize: '18px', fontWeight: 900, color: 'var(--app-text)' }}>
                  {completedLessonsCount}
                </div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--app-text-muted)', textTransform: 'uppercase' }}>
                  Lecciones Completas
                </div>
              </div>
            </div>

            <div
              className="app-card"
              style={{
                background: 'var(--app-surface)',
                border: '2px solid var(--app-border)',
                borderRadius: '16px',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <IonIcon icon={ribbon} style={{ fontSize: '28px', color: '#CE82FF' }} />
              <div>
                <div style={{ fontSize: '18px', fontWeight: 900, color: 'var(--app-text)' }}>
                  {passedExamsCount}
                </div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--app-text-muted)', textTransform: 'uppercase' }}>
                  Simulacros Aprobados
                </div>
              </div>
            </div>
          </div>

          {/* Configuración: Modo Oscuro y Recordatorios */}
          <h2 style={{ fontSize: '18px', fontWeight: 900, color: 'var(--app-text)', margin: '0 0 12px' }}>
            Preferencias y Recordatorios
          </h2>

          <div
            className="app-card"
            style={{
              background: 'var(--app-surface)',
              border: '2px solid var(--app-border)',
              borderRadius: '20px',
              padding: '16px',
              marginBottom: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            {/* Dark Mode */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <IonIcon icon={moonOutline} style={{ fontSize: '24px', color: '#CE82FF' }} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: '15px', color: 'var(--app-text)' }}>Modo Oscuro</div>
                  <div style={{ fontSize: '12px', color: 'var(--app-text-muted)' }}>Descansa la vista estudiando de noche</div>
                </div>
              </div>
              <IonToggle
                checked={!!progress.darkMode}
                onIonChange={handleToggleDarkMode}
                color="success"
              />
            </div>

            <div style={{ height: '1px', background: 'var(--app-border)' }} />

            {/* Recordatorios Diarios */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <IonIcon icon={notificationsOutline} style={{ fontSize: '24px', color: '#FF9600' }} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: '15px', color: 'var(--app-text)' }}>Recordatorio Diario</div>
                  <div style={{ fontSize: '12px', color: 'var(--app-text-muted)' }}>Notificación para mantener tu racha</div>
                </div>
              </div>
              <IonToggle
                checked={notificationsOn}
                onIonChange={e => handleToggleNotifications(e.detail.checked)}
                color="warning"
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
              <label style={{ fontSize: '13px', fontWeight: 700, color: 'var(--app-text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Hora:
                <input
                  type="time"
                  value={reminderTime}
                  onChange={e => handleTimeChange(e.target.value)}
                  style={{
                    background: 'var(--app-surface-alt)',
                    border: '1.5px solid var(--app-border)',
                    borderRadius: '10px',
                    padding: '6px 10px',
                    color: 'var(--app-text)',
                    fontWeight: 800,
                  }}
                />
              </label>

              <button
                onClick={handleTestNotification}
                className="duo-btn duo-btn-secondary"
                style={{ padding: '8px 14px', fontSize: '12.5px' }}
              >
                Probar Notificación
              </button>
            </div>
          </div>

          {/* Respaldo de Progreso */}
          <h2 style={{ fontSize: '18px', fontWeight: 900, color: 'var(--app-text)', margin: '0 0 12px' }}>
            Respaldo de Progreso
          </h2>

          <div
            className="app-card"
            style={{
              background: 'var(--app-surface)',
              border: '2px solid var(--app-border)',
              borderRadius: '20px',
              padding: '16px',
              marginBottom: '24px',
            }}
          >
            <p style={{ margin: '0 0 12px', fontSize: '13px', color: 'var(--app-text-muted)', lineHeight: '1.45' }}>
              Exporta tu progreso en un archivo JSON para guardarlo en Drive o restaurarlo si cambias de teléfono o actualizas el APK.
            </p>
            {lastBackup && (
              <p style={{ margin: '0 0 12px', fontSize: '12px', fontWeight: 700, color: '#58CC02' }}>
                Último respaldo: {new Date(lastBackup).toLocaleString()}
              </p>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <button
                onClick={handleExportBackup}
                className="duo-btn duo-btn-primary"
                style={{ padding: '12px', fontSize: '13px', gap: '6px' }}
              >
                <IonIcon icon={cloudDownloadOutline} style={{ fontSize: '18px' }} />
                Exportar
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="duo-btn duo-btn-secondary"
                style={{ padding: '12px', fontSize: '13px', gap: '6px' }}
              >
                <IonIcon icon={cloudUploadOutline} style={{ fontSize: '18px' }} />
                Importar
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              style={{ display: 'none' }}
            />
          </div>

          {/* Logros / Medallas */}
          <h2 style={{ fontSize: '18px', fontWeight: 900, color: 'var(--app-text)', margin: '0 0 12px' }}>
            Logros de Certificación
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
            {allBadges.map(badge => {
              const isUnlocked = (progress.badges || []).includes(badge.id);

              return (
                <div
                  key={badge.id}
                  className="app-card"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '14px 16px',
                    borderRadius: '16px',
                    background: isUnlocked ? 'var(--app-surface)' : 'var(--app-surface-alt)',
                    border: '2px solid var(--app-border)',
                    opacity: isUnlocked ? 1 : 0.6,
                  }}
                >
                  <span style={{ fontSize: '28px' }}>{badge.icon}</span>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--app-text)', margin: '0 0 2px' }}>
                      {badge.title}
                    </h4>
                    <p style={{ fontSize: '12.5px', color: 'var(--app-text-muted)', margin: 0 }}>
                      {badge.desc}
                    </p>
                  </div>
                  {isUnlocked && (
                    <IonIcon icon={checkmarkCircle} style={{ color: '#58CC02', fontSize: '22px' }} />
                  )}
                </div>
              );
            })}
          </div>

          {/* Información de Versión y Actualizaciones */}
          <div
            className="app-card"
            style={{
              background: 'var(--app-surface)',
              border: '2px solid var(--app-border)',
              borderRadius: '18px',
              padding: '16px',
              marginBottom: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <IonIcon icon={informationCircleOutline} style={{ fontSize: '24px', color: '#1CB0F6' }} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: '14.5px', color: 'var(--app-text)' }}>
                    istqbGo • Versión {pkg.version}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--app-text-muted)' }}>
                    Syllabus ISTQB® CTFL v4.0 • Compilación estable
                  </div>
                </div>
              </div>
              <span
                style={{
                  background: 'rgba(88, 204, 2, 0.15)',
                  color: '#58CC02',
                  fontWeight: 900,
                  fontSize: '12px',
                  padding: '4px 10px',
                  borderRadius: '10px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  flexShrink: 0,
                }}
              >
                <IonIcon icon={sparklesOutline} /> v{pkg.version}
              </span>
            </div>

            {updateStatus === 'up-to-date' && (
              <div
                style={{
                  background: 'rgba(88, 204, 2, 0.12)',
                  border: '1.5px solid rgba(88, 204, 2, 0.35)',
                  borderRadius: '12px',
                  padding: '10px 12px',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  color: '#58CC02',
                }}
              >
                ✅ Tienes la última versión instalada (actual: v{pkg.version} / GitHub: v{remoteVersion}).
              </div>
            )}

            {updateStatus === 'available' && (
              <div
                style={{
                  background: 'rgba(28, 176, 246, 0.12)',
                  border: '1.5px solid rgba(28, 176, 246, 0.4)',
                  borderRadius: '12px',
                  padding: '12px',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--app-text)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <span>
                  🚀 ¡Nueva versión disponible! Actual: <strong>v{pkg.version}</strong> → Nueva: <strong>v{remoteVersion}</strong>
                </span>
                <button
                  onClick={() => handleDownloadApk(remoteVersion || pkg.version)}
                  className="duo-btn duo-btn-primary"
                  style={{ padding: '10px 14px', fontSize: '13px', gap: '6px' }}
                >
                  <IonIcon icon={downloadOutline} style={{ fontSize: '17px' }} />
                  Descargar nuevo APK (v{remoteVersion})
                </button>
              </div>
            )}

            {updateStatus === 'error' && (
              <div
                style={{
                  background: 'rgba(255, 75, 75, 0.12)',
                  border: '1.5px solid rgba(255, 75, 75, 0.35)',
                  borderRadius: '12px',
                  padding: '10px 12px',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  color: '#FF4B4B',
                }}
              >
                ⚠️ No se pudo verificar en GitHub. Revisa tu conexión a internet.
              </div>
            )}

            <button
              onClick={handleCheckUpdate}
              disabled={checkingUpdate}
              className="duo-btn duo-btn-secondary"
              style={{
                width: '100%',
                padding: '11px 14px',
                fontSize: '13.5px',
                gap: '8px',
                opacity: checkingUpdate ? 0.6 : 1,
              }}
            >
              <IonIcon icon={refreshOutline} style={{ fontSize: '18px' }} />
              {checkingUpdate ? 'Verificando versión...' : 'Verificar si hay nueva versión'}
            </button>
          </div>

          {/* Opciones de Reinicio y Ajustes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button
              onClick={handleRefillHeartsWithGems}
              disabled={progress.hearts >= progress.maxHearts || progress.gems < 50}
              className="duo-btn duo-btn-secondary"
              style={{
                padding: '12px',
                fontSize: '14px',
                opacity: progress.hearts >= progress.maxHearts || progress.gems < 50 ? 0.5 : 1,
              }}
            >
              ❤️ Rellenar Vidas al Máximo (50 💎)
            </button>

            <button
              onClick={() => {
                soundService.playClick();
                setShowResetAlert(true);
              }}
              className="duo-btn duo-btn-ghost"
              style={{ padding: '12px', fontSize: '14px', color: '#FF4B4B' }}
            >
              Reiniciar Todo el Progreso
            </button>
          </div>
        </div>

        <IonAlert
          isOpen={showResetAlert}
          onDidDismiss={() => setShowResetAlert(false)}
          header="¿Reiniciar todo el progreso?"
          message="Se borrarán tus XP, lecciones completadas, racha de días (volverá a 0), medallas e historial. Tus gemas iniciarán en 50 💎. Esta acción no se puede deshacer."
          buttons={[
            {
              text: 'Cancelar',
              role: 'cancel',
            },
            {
              text: 'Sí, reiniciar',
              role: 'destructive',
              handler: confirmReset,
            },
          ]}
        />
      </IonContent>
    </IonPage>
  );
};
export default ProfilePage;
