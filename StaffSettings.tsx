import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, DollarSign, Scissors, Users, CalendarDays, 
  UserCog, Dog, Bell, Palette, Shield, Database, Info,
  ChevronRight, Menu
} from 'lucide-react';

import { BusinessSettings } from './BusinessSettings';
import { FinancialSettings } from './FinancialSettings';
import { ServicesSettings } from './ServicesSettings';
import { StaffSettings } from './StaffSettings';
import { AgendaSettings } from './AgendaSettings';
import { ClientSettings } from './ClientSettings';
import { PetsSettings } from './PetsSettings';
import { NotificationSettings } from './NotificationSettings';
import { AppearanceSettings } from './AppearanceSettings';
import { SecuritySettings } from './SecuritySettings';
import { DatabaseSettings } from './DatabaseSettings';
import { AboutSettings } from './AboutSettings';

const SETTINGS_CATEGORIES = [
  { id: 'business', name: 'Perfil del negocio', icon: Building2 },
  { id: 'financial', name: 'Información financiera', icon: DollarSign },
  { id: 'services', name: 'Servicios', icon: Scissors },
  { id: 'staff', name: 'Personal', icon: Users },
  { id: 'agenda', name: 'Agenda', icon: CalendarDays },
  { id: 'clients', name: 'Clientes', icon: UserCog },
  { id: 'pets', name: 'Mascotas', icon: Dog },
  { id: 'notifications', name: 'Notificaciones', icon: Bell },
  { id: 'appearance', name: 'Apariencia', icon: Palette },
  { id: 'security', name: 'Seguridad', icon: Shield },
  { id: 'database', name: 'Base de datos', icon: Database },
  { id: 'about', name: 'Acerca de', icon: Info },
];

export default function Settings() {
  const [activeCategory, setActiveCategory] = useState(SETTINGS_CATEGORIES[0].id);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeCategory) {
      case 'business': return <BusinessSettings />;
      case 'financial': return <FinancialSettings />;
      case 'services': return <ServicesSettings />;
      case 'staff': return <StaffSettings />;
      case 'agenda': return <AgendaSettings />;
      case 'clients': return <ClientSettings />;
      case 'pets': return <PetsSettings />;
      case 'notifications': return <NotificationSettings />;
      case 'appearance': return <AppearanceSettings />;
      case 'security': return <SecuritySettings />;
      case 'database': return <DatabaseSettings />;
      case 'about': return <AboutSettings />;
      default: return <BusinessSettings />;
    }
  };

  const activeCategoryName = SETTINGS_CATEGORIES.find(c => c.id === activeCategory)?.name;

  return (
    <div className="flex flex-col md:flex-row h-screen pb-20 md:pb-0 bg-ios-bg">
      <div className="hidden md:flex flex-col w-72 bg-ios-card border-r border-ios-border/50 h-full overflow-y-auto">
        <div className="p-6 pb-2 sticky top-0 bg-ios-card/95 backdrop-blur-sm z-10">
          <h1 className="text-2xl font-bold text-ios-text">Ajustes</h1>
        </div>
        <div className="p-4 space-y-1">
          {SETTINGS_CATEGORIES.map(category => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`w-full flex items-center px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                  isActive ? 'bg-ios-blue text-white shadow-md' : 'text-ios-text hover:bg-ios-bg'
                }`}
              >
                <Icon size={20} className="mr-3" />
                {category.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="md:hidden flex items-center justify-between p-4 bg-ios-card border-b border-ios-border/50 sticky top-0 z-20">
        <h1 className="text-xl font-bold text-ios-text">Ajustes</h1>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 bg-ios-bg rounded-full text-ios-text">
          <Menu size={20} />
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-16 left-0 right-0 bg-ios-card border-b border-ios-border/50 z-20 overflow-hidden shadow-lg"
          >
            <div className="p-2 max-h-[60vh] overflow-y-auto grid grid-cols-1 gap-1">
              {SETTINGS_CATEGORIES.map(category => {
                const Icon = category.icon;
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => {
                      setActiveCategory(category.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                      isActive ? 'bg-ios-blue/10 text-ios-blue' : 'text-ios-text hover:bg-ios-bg'
                    }`}
                  >
                    <div className="flex items-center">
                      <Icon size={18} className="mr-3" />
                      {category.name}
                    </div>
                    {isActive && <ChevronRight size={16} />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        <motion.div 
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="max-w-3xl mx-auto pb-10"
        >
          <div className="bg-ios-card rounded-3xl p-6 shadow-sm border border-ios-border/50 min-h-[60vh]">
            {renderContent()}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
