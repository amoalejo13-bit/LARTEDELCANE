import { Calendar, LayoutDashboard, Settings, Users, Wallet } from 'lucide-react';
import React from 'react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Inicio' },
    { id: 'agenda', icon: Calendar, label: 'Agenda' },
    { id: 'clients', icon: Users, label: 'Clientes' },
    { id: 'accounting', icon: Wallet, label: 'Cuentas' },
    { id: 'settings', icon: Settings, label: 'Ajustes' },
  ];

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-ios-card/90 backdrop-blur-xl border-t border-ios-border pb-safe z-40">
        <div className="flex justify-around items-center h-16 px-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors ${
                activeTab === item.id ? 'text-ios-blue' : 'text-ios-text-muted hover:text-ios-text'
              }`}
            >
              <item.icon size={24} strokeWidth={activeTab === item.id ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Desktop Sidebar Navigation */}
      <nav className="hidden md:flex flex-col w-64 bg-ios-card border-r border-ios-border h-screen fixed top-0 left-0 z-40">
        <div className="p-6">
          <h1 className="text-xl font-bold tracking-tight text-ios-text">L'Artedelcane</h1>
        </div>
        <div className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center w-full px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-ios-blue/10 text-ios-blue font-semibold' 
                  : 'text-ios-text-muted hover:bg-ios-bg hover:text-ios-text font-medium'
              }`}
            >
              <item.icon size={22} className="mr-3" strokeWidth={activeTab === item.id ? 2.5 : 2} />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </div>
        <div className="p-6 border-t border-ios-border">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-ios-bg flex items-center justify-center overflow-hidden">
              <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" alt="Admin" className="w-full h-full object-cover" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-semibold text-ios-text">Admin</p>
              <p className="text-xs text-ios-text-muted">Propietario</p>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
