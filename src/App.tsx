import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { BenchmarkPage } from './pages/BenchmarkPage';
import { AboutPage } from './pages/AboutPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';

import { WorkspaceLayout } from './components/layout/WorkspaceLayout';
import { DashboardPage } from './pages/DashboardPage';
import { ManuscriptsPage } from './pages/ManuscriptsPage';
import { UploadPage } from './pages/UploadPage';
import { EvaluationPage } from './pages/EvaluationPage';
import { ContextIntelligencePage } from './pages/ContextIntelligencePage';
import { FigureAnalysisPage } from './pages/FigureAnalysisPage';
import { ResultsPage } from './pages/ResultsPage';
import { ReviewerPanelPage } from './pages/ReviewerPanelPage';
import { ReadinessPage } from './pages/ReadinessPage';
import { BenchmarkLabPage } from './pages/BenchmarkLabPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';

// REVISAI PRIVATE SESSIONS (New Major Feature)
import { PrivateSessionConfigPage } from './pages/PrivateSessionConfigPage';
import { PrivateSessionWorkspacePage } from './pages/PrivateSessionWorkspacePage';

export const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Public Website Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/benchmark" element={<BenchmarkPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* REVISAI PRIVATE SESSION ROUTES (Isolated Ephemeral Evaluation) */}
        <Route path="/private/configure" element={<PrivateSessionConfigPage />} />
        <Route path="/private/session/:token" element={<PrivateSessionWorkspacePage />} />

        {/* Authenticated Research Workspace Routes (Standard Evaluation) */}
        <Route path="/workspace" element={<WorkspaceLayout />}>
          <Route index element={<Navigate to="/workspace/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="manuscripts" element={<ManuscriptsPage />} />
          <Route path="upload" element={<UploadPage />} />
          
          {/* Manuscript Specific Evaluation Sub-routes */}
          <Route path="evaluation/:id" element={<EvaluationPage />} />
          <Route path="evaluation/:id/context" element={<ContextIntelligencePage />} />
          <Route path="evaluation/:id/figures" element={<FigureAnalysisPage />} />
          <Route path="evaluation/:id/results" element={<ResultsPage />} />
          <Route path="evaluation/:id/reviewers" element={<ReviewerPanelPage />} />
          <Route path="evaluation/:id/readiness" element={<ReadinessPage />} />

          {/* Primary Track 02 Core Innovation */}
          <Route path="benchmark-lab" element={<BenchmarkLabPage />} />
          
          {/* Deliverables & Configurations */}
          <Route path="reports" element={<ReportsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* Catch-all Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
