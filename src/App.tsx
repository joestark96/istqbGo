import React from 'react';
import { IonApp, IonRouterOutlet, IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route, Navigate } from 'react-router-dom';
import { school, ribbon, book, trophy, person, library } from 'ionicons/icons';

/* Core CSS required for Ionic components */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Custom Theme */
import './theme/variables.css';
import './theme/duolingo.css';

/* Pages */
import PathPage from './pages/PathPage';
import TheoryPage from './pages/TheoryPage';
import LessonPage from './pages/LessonPage';
import SimulatorPage from './pages/SimulatorPage';
import GlossaryPage from './pages/GlossaryPage';
import LeaderboardPage from './pages/LeaderboardPage';
import ProfilePage from './pages/ProfilePage';

setupIonicReact();

const MainTabs: React.FC = () => (
  <IonTabs>
    <IonRouterOutlet>
      <Route path="/path" element={<PathPage />} />
      <Route path="/theory" element={<TheoryPage />} />
      <Route path="/simulator" element={<SimulatorPage />} />
      <Route path="/glossary" element={<GlossaryPage />} />
      <Route path="/leaderboard" element={<LeaderboardPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/home" element={<Navigate to="/path" replace />} />
      <Route path="/" element={<Navigate to="/path" replace />} />
      <Route path="*" element={<Navigate to="/path" replace />} />
    </IonRouterOutlet>

    <IonTabBar slot="bottom">
      <IonTabButton tab="path" href="/path">
        <IonIcon icon={school} />
        <IonLabel>Aprender</IonLabel>
      </IonTabButton>

      <IonTabButton tab="theory" href="/theory">
        <IonIcon icon={library} />
        <IonLabel>Teoría</IonLabel>
      </IonTabButton>

      <IonTabButton tab="simulator" href="/simulator">
        <IonIcon icon={ribbon} />
        <IonLabel>Simulador</IonLabel>
      </IonTabButton>

      <IonTabButton tab="glossary" href="/glossary">
        <IonIcon icon={book} />
        <IonLabel>Glosario</IonLabel>
      </IonTabButton>

      <IonTabButton tab="leaderboard" href="/leaderboard">
        <IonIcon icon={trophy} />
        <IonLabel>Ligas</IonLabel>
      </IonTabButton>

      <IonTabButton tab="profile" href="/profile">
        <IonIcon icon={person} />
        <IonLabel>Perfil</IonLabel>
      </IonTabButton>
    </IonTabBar>
  </IonTabs>
);

const routerBasename =
  typeof window !== 'undefined' && window.location.pathname.startsWith('/istqbGo/app')
    ? '/istqbGo/app'
    : undefined;

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter basename={routerBasename}>
      <IonRouterOutlet>
        {/* Fullscreen lesson route (without bottom tabs) */}
        <Route path="/lesson/:lessonId" element={<LessonPage />} />
        {/* Main Tabbed view */}
        <Route path="/*" element={<MainTabs />} />
      </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);

export default App;
