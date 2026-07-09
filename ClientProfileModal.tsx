import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon } from 'lucide-react';
import { mockAppointments, mockPets, mockClients } from '../data';
import { AppointmentStatusBadge } from '../components/Badges';
import { Appointment } from '../types';

interface AgendaProps {
  onOpenModal: () => void;
  triggerRender: number;
}

const FILTERS = ['Todas', 'Confirmadas', 'Pendientes', 'En proceso'];

export default function Agenda({ onOpenModal, triggerRender }: AgendaProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeFilter, setActiveFilter] = useState('Todas');
  const [showCalendar, setShowCalendar] = useState(false);
  
  const getPetName = (petId: string) => mockPets.find(p => p.id === petId)?.name || 'Mascota';
  const getClientName = (clientId: string) => mockClients.find(c => c.id === clientId)?.name || 'Cliente';

  const navigateDay = (direction: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + direction);
    setCurrentDate(newDate);
  };

  const formattedCurrentDate = currentDate.toISOString().split('T')[0];

  const filteredAppointments = useMemo(() => {
    return mockAppointments.filter(app => {
      // 1. Filter by date
      if (app.date !== formattedCurrentDate) return false;
      // 2. Filter by status
      if (activeFilter !== 'Todas' && app.status !== activeFilter) return false;
      return true;
    }).sort((a, b) => a.time.localeCompare(b.time));
  }, [formattedCurrentDate, activeFilter, triggerRender]);

  // Calendar logic
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  
  const renderCalendarDays = () => {
    const days = [];
    const today = new Date().toISOString().split('T')[0];
    
    // Empty cells for days before the 1st
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="w-8 h-8"></div>);
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      const isSelected = dateStr === formattedCurrentDate;
      const isToday = dateStr === today;
      const hasAppointments = mockAppointments.some(a => a.date === dateStr);
      
      days.push(
        <button
          key={i}
          onClick={() => {
            const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
            setCurrentDate(newDate);
            setShowCalendar(false);
          }}
          className={`w-10 h-10 rounded-full flex flex-col items-center justify-center relative transition-colors ${
            isSelected ? 'bg-ios-text text-white' : 
            isToday ? 'text-ios-blue font-bold bg-ios-blue/10' : 'text-ios-text hover:bg-ios-bg'
          }`}
        >
          <span>{i}</span>
          {hasAppointments && !isSelected && (
            <span className="w-1 h-1 rounded-full bg-ios-blue absolute bottom-1.5"></span>
          )}
        </button>
      );
    }
    return days;
  };

  const isToday = formattedCurrentDate === new Date().toISOString().split('T')[0];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="pb-24 pt-8 px-4 md:px-8 max-w-6xl mx-auto h-full"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-ios-text">Agenda</h1>
        <button 
          onClick={onOpenModal}
          className="w-10 h-10 rounded-full bg-ios-text text-white flex items-center justify-center shadow-sm"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Date Selector */}
      <div className="relative mb-6">
        <div className="flex items-center justify-between bg-ios-card rounded-3xl p-2 shadow-sm border border-ios-border/50 relative z-20">
          <button onClick={() => navigateDay(-1)} className="p-2 text-ios-text-muted hover:text-ios-text hover:bg-ios-bg rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={() => setShowCalendar(!showCalendar)}
            className="flex-1 text-center py-2 hover:bg-ios-bg rounded-2xl transition-colors mx-2"
          >
            <p className="text-sm font-semibold text-ios-text flex items-center justify-center gap-1">
              {isToday ? 'Hoy' : 'Día Seleccionado'}
              <CalendarIcon size={14} className="text-ios-text-muted" />
            </p>
            <p className="text-xs text-ios-text-muted capitalize">
              {currentDate.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
          </button>
          <button onClick={() => navigateDay(1)} className="p-2 text-ios-text-muted hover:text-ios-text hover:bg-ios-bg rounded-full transition-colors">
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Dropdown Calendar */}
        <AnimatePresence>
          {showCalendar && (
            <motion.div
              initial={{ opacity: 0, y: -20, scaleY: 0.95 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              exit={{ opacity: 0, y: -20, scaleY: 0.95 }}
              className="absolute top-16 left-0 right-0 bg-ios-card rounded-3xl p-4 shadow-lg border border-ios-border/50 z-10 origin-top"
            >
              <div className="flex justify-between items-center mb-4 px-2">
                <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))} className="p-1">
                  <ChevronLeft size={20} className="text-ios-text-muted" />
                </button>
                <span className="font-semibold text-ios-text capitalize">
                  {currentDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
                </span>
                <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))} className="p-1">
                  <ChevronRight size={20} className="text-ios-text-muted" />
                </button>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {['D', 'L', 'M', 'Mi', 'J', 'V', 'S'].map((d, index) => (
                  <div key={index} className="text-xs font-semibold text-ios-text-muted">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1 place-items-center">
                {renderCalendarDays()}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        {FILTERS.map((filter) => (
          <button 
            key={filter} 
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeFilter === filter ? 'bg-ios-text text-white' : 'bg-ios-card text-ios-text-muted border border-ios-border/50'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Agenda List */}
      <div className="space-y-4">
        {filteredAppointments.length > 0 ? (
          filteredAppointments.map(appointment => (
            <div key={appointment.id} className="bg-ios-card rounded-3xl p-5 shadow-sm border border-ios-border/50">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-3">
                  <div className="text-lg font-bold text-ios-text w-14">
                    {appointment.time}
                  </div>
                  <div>
                    <h3 className="font-bold text-ios-text">{getPetName(appointment.petId)}</h3>
                    <p className="text-sm text-ios-text-muted">{getClientName(appointment.clientId)}</p>
                  </div>
                </div>
                <AppointmentStatusBadge status={appointment.status} />
              </div>
              
              <div className="ml-17 pt-2 border-t border-ios-border/50">
                 <p className="text-sm font-medium text-ios-text mb-1">{appointment.service}</p>
                 <div className="flex items-center justify-between text-xs text-ios-text-muted">
                   <span>Duración: {appointment.duration} min</span>
                   <span className="font-semibold text-ios-text">${appointment.price}</span>
                 </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-ios-card/50 rounded-3xl border border-ios-border/50 border-dashed">
            <CalendarIcon size={48} className="mx-auto text-ios-text-muted mb-4 opacity-50" />
            <p className="text-ios-text-muted font-medium">No hay citas para mostrar</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
