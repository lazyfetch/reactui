import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RoleProvider } from './context/RoleContext';
import { Layout } from './components/layout/Layout';
import { HRPage } from './pages/HRPage';
import { FinanceManagerPage } from './pages/FinanceManagerPage';
import { BusinessHeadPage } from './pages/BusinessHeadPage';
import { ExocommPage } from './pages/ExocommPage';
import { AdminPage } from './pages/AdminPage';
import { UsersPage } from './pages/UsersPage';

function App() {
  return (
    <RoleProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/hr" replace />} />
            <Route path="hr" element={<HRPage />} />
            <Route path="finance-manager" element={<FinanceManagerPage />} />
            <Route path="business-head" element={<BusinessHeadPage />} />
            <Route path="exocomm" element={<ExocommPage />} />
            <Route path="admin" element={<AdminPage />} />
            <Route path="users" element={<UsersPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </RoleProvider>
  );
}

export default App;