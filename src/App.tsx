import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Layouts
import { MainLayout } from './components/layout/MainLayout';

// Pages
import { Dashboard } from './pages/Dashboard';
import { LeadList } from './pages/LeadList';
import { LeadDetail } from './pages/LeadDetail';
import { Pipeline } from './pages/Pipeline';
import { SLAMonitoring } from './pages/SLAMonitoring';
import { Communication } from './pages/Communication';
import { Analytics } from './pages/Analytics';
import { Admin } from './pages/Admin';
import { Audit } from './pages/Audit';

import { CounselorDashboard } from './pages/counselor/Dashboard';
import { CounselorLeadList } from './pages/counselor/LeadList';
import { CounselorLeadDetail } from './pages/counselor/LeadDetail';

import { CounselorTasks } from './pages/counselor/Tasks';
import { CounselorActivity } from './pages/counselor/Activity';

import { ManagerDashboard } from './pages/manager/Dashboard';
import { ManagerPerformance } from './pages/manager/Performance';
import { LeadAssignment } from './pages/manager/Assignment';

import { SLARiskAudit } from './pages/manager/SLARisk';
import { ManagerAudit } from './pages/manager/Audit';


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            
            {/* Common Routes */}
            <Route path="leads" element={<LeadList />} />
            <Route path="lead/:id" element={<LeadDetail />} />
            
            {/* Counselor Module */}
            <Route path="counsellor/dashboard" element={<CounselorDashboard />} />
            <Route path="counsellor/leads" element={<CounselorLeadList />} />
            <Route path="counsellor/lead/:id" element={<CounselorLeadDetail />} />
            <Route path="counsellor/tasks" element={<CounselorTasks />} />
            <Route path="counsellor/activity" element={<CounselorActivity />} />

            {/* Manager Module */}
            <Route path="manager/dashboard" element={<ManagerDashboard />} />
            <Route path="manager/performance" element={<ManagerPerformance />} />
            <Route path="manager/assignment" element={<LeadAssignment />} />
            <Route path="manager/sla-risk" element={<SLARiskAudit />} />
            <Route path="manager/audit" element={<ManagerAudit />} />

            {/* Admin/Legacy Routes */}
            <Route path="pipeline" element={<Pipeline />} />
            <Route path="sla" element={<SLAMonitoring />} />
            <Route path="communication" element={<Communication />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="admin" element={<Admin />} />
            <Route path="audit" element={<Audit />} />
            
            {/* Catch all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
