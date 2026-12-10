import { storageService } from './storageService';
import { UserProgress } from '../types/istqb';
import pkg from '../../package.json';

export interface IstqbGoBackupPayload {
  appName: 'istqbGo';
  version: string;
  exportedAt: string;
  progress: UserProgress;
}

const BACKUP_TIMESTAMP_KEY = 'istqbgo_last_backup_at';

export const backupService = {
  getLastBackupDate(): string | null {
    try {
      return localStorage.getItem(BACKUP_TIMESTAMP_KEY);
    } catch {
      return null;
    }
  },

  exportBackupData(): IstqbGoBackupPayload {
    const nowIso = new Date().toISOString();
    try {
      localStorage.setItem(BACKUP_TIMESTAMP_KEY, nowIso);
    } catch {
      // ignore
    }

    return {
      appName: 'istqbGo',
      version: pkg.version,
      exportedAt: nowIso,
      progress: storageService.getProgress(),
    };
  },

  downloadBackupFile(jsonString: string, fileName: string): void {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },

  async exportToDriveOrShare(): Promise<{ shared: boolean; fileName: string }> {
    const payload = this.exportBackupData();
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const datePart = `${yyyy}-${mm}-${dd}`;
    const fileName = `istqbgo-respaldo-${datePart}.json`;
    const jsonString = JSON.stringify(payload, null, 2);
    const file = new File([jsonString], fileName, { type: 'application/json' });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        title: `Respaldo istqbGo (${datePart})`,
        text: 'Guarda este archivo para respaldar tu progreso de estudio ISTQB en istqbGo.',
        files: [file],
      });
      return { shared: true, fileName };
    } else {
      this.downloadBackupFile(jsonString, fileName);
      return { shared: false, fileName };
    }
  },

  importBackupData(payload: Partial<IstqbGoBackupPayload>): boolean {
    if (!payload || typeof payload !== 'object') {
      throw new Error('El archivo de respaldo no es válido.');
    }

    if (payload.appName !== 'istqbGo' || !payload.progress) {
      throw new Error('El archivo seleccionado no pertenece a un respaldo válido de istqbGo.');
    }

    storageService.importProgress(payload.progress);
    try {
      localStorage.setItem(BACKUP_TIMESTAMP_KEY, new Date().toISOString());
    } catch {
      // ignore
    }
    return true;
  },
};
