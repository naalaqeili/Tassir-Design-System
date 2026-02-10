import { createBrowserRouter } from "react-router";
import { createElement } from 'react';
import { RootLayout } from "./layouts/RootLayout";
import { Dashboard } from "./pages/Dashboard";
import { Analytics } from "./pages/Analytics";
import { Workflows } from "./pages/Workflows";
import { Reports } from "./pages/Reports";
import { Configuration } from "./pages/Configuration";
import { ExecutiveView } from "./pages/ExecutiveView";
import { DataForms } from "./pages/DataForms";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { Preferences } from "./pages/Preferences";
import { LandingDemo } from "./pages/LandingDemo";
import { AllComponents } from './pages/AllComponents';
import { AuditTrail } from './pages/AuditTrail';
import { UserManagement } from './pages/UserManagement';
import { SystemMonitoring } from './pages/SystemMonitoring';
import { SecurityCenter } from './pages/SecurityCenter';
import { AIHub } from './pages/AIHub';
import { ChartsVisualization } from './pages/ChartsVisualization';
import { ProjectManager } from './pages/ProjectManager';
import { NotFound } from './pages/NotFound';
import { ErrorBoundary } from './components/ErrorBoundary';

// Design System Pages
import DesignSystemRoot from './pages/design-system/DesignSystemRoot';
import Home from './pages/design-system/Home';
import FoundationPage from './pages/design-system/FoundationPage';
import FormsPage from './pages/design-system/FormsPage';
import NavigationPage from './pages/design-system/NavigationPage';
import DataDisplayPage from './pages/design-system/DataDisplayPage';
import ChartsPage from './pages/design-system/ChartsPage';
import AIComponentsPage from './pages/design-system/AIComponentsPage';
import CommunicationPage from './pages/design-system/CommunicationPage';
import SchedulingPage from './pages/design-system/SchedulingPage';
import EditorsPage from './pages/design-system/EditorsPage';
import AuthPage from './pages/design-system/AuthPage';
import NotificationsPage from './pages/design-system/NotificationsPage';
import EnterprisePage from './pages/design-system/EnterprisePage';
import LandingPage from './pages/design-system/LandingPage';
import BrandGuidelinesPage from './pages/design-system/BrandGuidelinesPage';
import TemplatesPage from './pages/design-system/TemplatesPage';

export const router = createBrowserRouter([
  {
    path: "/landing",
    Component: Landing,
    ErrorBoundary: ErrorBoundary,
  },
  {
    path: "/landing-demo",
    Component: LandingDemo,
    ErrorBoundary: ErrorBoundary,
  },
  {
    path: "/login",
    Component: Login,
    ErrorBoundary: ErrorBoundary,
  },
  // Design System Routes
  {
    path: "/design-system",
    Component: DesignSystemRoot,
    ErrorBoundary: ErrorBoundary,
    children: [
      { index: true, Component: Home },
      { path: "foundation", Component: FoundationPage },
      { path: "forms", Component: FormsPage },
      { path: "navigation", Component: NavigationPage },
      { path: "data-display", Component: DataDisplayPage },
      { path: "charts", Component: ChartsPage },
      { path: "ai-components", Component: AIComponentsPage },
      { path: "communication", Component: CommunicationPage },
      { path: "scheduling", Component: SchedulingPage },
      { path: "editors", Component: EditorsPage },
      { path: "auth", Component: AuthPage },
      { path: "notifications", Component: NotificationsPage },
      { path: "enterprise", Component: EnterprisePage },
      { path: "landing", Component: LandingPage },
      { path: "brand-guidelines", Component: BrandGuidelinesPage },
      { path: "templates", Component: TemplatesPage },
    ],
  },
  {
    path: "/",
    Component: RootLayout,
    ErrorBoundary: ErrorBoundary,
    children: [
      // Main Application Pages
      { index: true, Component: Dashboard },
      { path: "analytics", Component: Analytics },
      { path: "executive", Component: ExecutiveView },
      
      // Operations
      { path: "workflows", Component: Workflows },
      { path: "reports", Component: Reports },
      { path: "forms", Component: DataForms },
      { path: "projects", Component: ProjectManager },
      
      // AI Intelligence
      { path: "ai", Component: AIHub },
      
      // Visualization
      { path: "charts", Component: ChartsVisualization },
      
      // System & Security
      { path: "configuration", Component: Configuration },
      { path: "user-management", Component: UserManagement },
      { path: "security", Component: SecurityCenter },
      { path: "audit-trail", Component: AuditTrail },
      { path: "monitoring", Component: SystemMonitoring },
      
      // User Settings
      { path: "preferences", Component: Preferences },
      
      // Component Library - Single unified page
      { path: "components", Component: AllComponents },
      
      // 404 Catch-all
      { path: "*", Component: NotFound },
    ],
  },
  // Global 404 catch-all
  {
    path: "*",
    Component: NotFound,
    ErrorBoundary: ErrorBoundary,
  },
]);
