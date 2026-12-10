import { UserProgress } from '../types/istqb';

const STORAGE_KEY = 'istqb_testingo_user_progress_v1';
const HEART_REGEN_MS = 15 * 60 * 1000; // 15 minutos por corazón

const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  gems: 50,
  hearts: 5,
  maxHearts: 5,
  lastHeartRegen: Date.now(),
  streakDays: 0,
  lastActiveDate: new Date().toISOString().split('T')[0],
  completedLessons: {},
  unlockedUnits: ['unit-1'],
  currentLeague: 'Bronce',
  leaguePoints: 0,
  badges: ['welcome-tester'],
  darkMode: false,
  examAttempts: [],
};

type ProgressListener = (progress: UserProgress) => void;

class StorageService {
  private progress: UserProgress;
  private listeners: ProgressListener[] = [];

  constructor() {
    this.progress = this.loadProgress();
    this.applyDarkMode(!!this.progress.darkMode);
    this.checkHeartRegen();
    this.checkDailyStreak();
  }

  public applyDarkMode(enabled: boolean): void {
    if (typeof document !== 'undefined') {
      if (enabled) {
        document.documentElement.classList.add('dark');
        document.body.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.body.classList.remove('dark');
      }
    }
  }

  public toggleDarkMode(): boolean {
    const next = !this.progress.darkMode;
    this.progress.darkMode = next;
    this.applyDarkMode(next);
    this.saveProgress();
    return next;
  }

  private loadProgress(): UserProgress {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        return { ...DEFAULT_PROGRESS, ...parsed };
      }
    } catch (e) {
      console.error('Error loading progress from storage', e);
    }
    return { ...DEFAULT_PROGRESS };
  }

  public saveProgress(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
      this.notifyListeners();
    } catch (e) {
      console.error('Error saving progress', e);
    }
  }

  public getProgress(): UserProgress {
    this.checkHeartRegen();
    return { ...this.progress };
  }

  public subscribe(fn: ProgressListener): () => void {
    this.listeners.push(fn);
    fn(this.getProgress());
    return () => {
      this.listeners = this.listeners.filter(l => l !== fn);
    };
  }

  private notifyListeners(): void {
    const copy = { ...this.progress };
    this.listeners.forEach(fn => fn(copy));
  }

  private checkDailyStreak(): void {
    const today = new Date().toISOString().split('T')[0];
    const lastActive = this.progress.lastActiveDate;

    if (lastActive === today) {
      return;
    }

    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    if (lastActive === yesterday) {
      this.progress.streakDays += 1;
      this.progress.lastActiveDate = today;
    } else {
      // Perdió la racha si pasaron más de 1 día
      this.progress.streakDays = 1;
      this.progress.lastActiveDate = today;
    }
    this.saveProgress();
  }

  private checkHeartRegen(): void {
    if (this.progress.hearts >= this.progress.maxHearts) {
      this.progress.lastHeartRegen = Date.now();
      return;
    }

    const now = Date.now();
    const elapsed = now - this.progress.lastHeartRegen;
    const heartsToGain = Math.floor(elapsed / HEART_REGEN_MS);

    if (heartsToGain > 0) {
      this.progress.hearts = Math.min(this.progress.maxHearts, this.progress.hearts + heartsToGain);
      this.progress.lastHeartRegen = now - (elapsed % HEART_REGEN_MS);
      this.saveProgress();
    }
  }

  public loseHeart(): boolean {
    this.checkHeartRegen();
    if (this.progress.hearts > 0) {
      this.progress.hearts -= 1;
      if (this.progress.hearts === this.progress.maxHearts - 1) {
        this.progress.lastHeartRegen = Date.now();
      }
      this.saveProgress();
      return true;
    }
    return false;
  }

  public refillHearts(costGems: number = 50): boolean {
    if (this.progress.gems >= costGems) {
      this.progress.gems -= costGems;
      this.progress.hearts = this.progress.maxHearts;
      this.progress.lastHeartRegen = Date.now();
      this.saveProgress();
      return true;
    }
    return false;
  }

  public rewardFreeHeart(): void {
    if (this.progress.hearts < this.progress.maxHearts) {
      this.progress.hearts += 1;
      this.saveProgress();
    }
  }

  public completeLesson(lessonId: string, unitId: string, stars: number, accuracy: number, xp: number, gems: number): void {
    const existing = this.progress.completedLessons[lessonId];
    const prevStars = existing ? existing.stars : 0;
    const prevAccuracy = existing ? existing.highAccuracy : 0;

    this.progress.completedLessons[lessonId] = {
      stars: Math.max(prevStars, stars),
      highAccuracy: Math.max(prevAccuracy, accuracy),
      completedAt: new Date().toISOString(),
    };

    const today = new Date().toISOString().split('T')[0];
    if (this.progress.streakDays === 0 || this.progress.lastActiveDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      if (this.progress.lastActiveDate === yesterday && this.progress.streakDays > 0) {
        this.progress.streakDays += 1;
      } else if (this.progress.streakDays === 0) {
        this.progress.streakDays = 1;
      }
      this.progress.lastActiveDate = today;
    }

    this.progress.xp += xp;
    this.progress.gems += gems;
    this.progress.leaguePoints += xp;

    // Verificar si se desbloquea la siguiente unidad
    // Por simplicidad, desbloqueamos la unidad siguiente si se completaron lecciones
    this.checkUnlockNextUnits();

    // Comprobar logros
    if (Object.keys(this.progress.completedLessons).length >= 1 && !this.progress.badges.includes('first-lesson')) {
      this.progress.badges.push('first-lesson');
    }
    if (accuracy === 100 && !this.progress.badges.includes('perfect-score')) {
      this.progress.badges.push('perfect-score');
    }
    if (this.progress.xp >= 500 && !this.progress.badges.includes('qa-apprentice')) {
      this.progress.badges.push('qa-apprentice');
    }
    if (this.progress.xp >= 1500 && !this.progress.badges.includes('qa-master')) {
      this.progress.badges.push('qa-master');
    }

    this.saveProgress();
  }

  private checkUnlockNextUnits(): void {
    const allUnits = ['unit-1', 'unit-2', 'unit-3', 'unit-4', 'unit-5', 'unit-6', 'unit-7'];
    for (let i = 0; i < allUnits.length - 1; i++) {
      const currentUnit = allUnits[i];
      const nextUnit = allUnits[i + 1];
      if (!this.progress.unlockedUnits.includes(nextUnit)) {
        // Si tiene al menos 2 lecciones completadas de la unidad actual, desbloquea la siguiente
        const completedInCurrent = Object.keys(this.progress.completedLessons).filter(id => id.startsWith(currentUnit));
        if (completedInCurrent.length >= 2) {
          this.progress.unlockedUnits.push(nextUnit);
        }
      }
    }
  }

  public recordExamAttempt(score: number, total: number, durationMinutes: number): boolean {
    const passed = (score / total) >= 0.65; // ISTQB aprueba con >= 65% (26/40)
    this.progress.examAttempts.push({
      date: new Date().toISOString(),
      score,
      total,
      passed,
      durationMinutes,
    });

    const xpReward = score * 10;
    this.progress.xp += xpReward;
    this.progress.gems += passed ? 100 : 25;
    this.progress.leaguePoints += xpReward;

    if (passed && !this.progress.badges.includes('certified-ready')) {
      this.progress.badges.push('certified-ready');
    }

    this.saveProgress();
    return passed;
  }

  public importProgress(incoming: Partial<UserProgress>): void {
    this.progress = {
      ...DEFAULT_PROGRESS,
      ...incoming,
      completedLessons: incoming.completedLessons || {},
      unlockedUnits: incoming.unlockedUnits || ['unit-1'],
      badges: incoming.badges || ['welcome-tester'],
      examAttempts: incoming.examAttempts || [],
    };
    this.applyDarkMode(!!this.progress.darkMode);
    this.saveProgress();
  }

  public resetProgress(): void {
    const keepDarkMode = !!this.progress.darkMode;
    this.progress = {
      ...DEFAULT_PROGRESS,
      lastHeartRegen: Date.now(),
      lastActiveDate: new Date().toISOString().split('T')[0],
      completedLessons: {},
      unlockedUnits: ['unit-1'],
      badges: ['welcome-tester'],
      darkMode: keepDarkMode,
      examAttempts: [],
    };
    this.applyDarkMode(keepDarkMode);
    this.saveProgress();
  }
}

export const storageService = new StorageService();

