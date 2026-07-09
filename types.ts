import { useState } from 'react';
import { Navigation } from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Agenda from './pages/Agenda';
import Clients from './pages/Clients';
import Accounting from './pages/Accounting';
import Settings from './pages/Settings';
import { NewAppointmentModal } from './components/NewAppointmentModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [triggerRender, setTriggerRender] = useState(0);

  const handleSuccess = () => {
    setTriggerRender(prev => prev + 1);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onOpenModal={() => setIsModalOpen(true)} triggerRender={triggerRender} />;
      case 'agenda':
        return <Agenda onOpenModal={() => setIsModalOpen(true)} triggerRender={triggerRender} />;
      case 'clients':
        return <Clients />;
      case 'accounting':
        return <Accounting />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard onOpenModal={() => setIsModalOpen(true)} triggerRender={triggerRender} />;
    }
  };

  return (
    <div className="min-h-screen bg-ios-bg md:pl-64 transition-all duration-300">
      <main className="min-h-screen">
        {renderContent()}
      </main>
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <NewAppointmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={handleSuccess}
      />
    </div>
  );
}

