import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import ContentGallery from './pages/ContentGallery';
import FormWorkflow from './pages/FormWorkflow';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/gallery" element={<ContentGallery />} />
        <Route path="/forms" element={<FormWorkflow />} />
      </Routes>
    </Layout>
  );
}

export default App;
