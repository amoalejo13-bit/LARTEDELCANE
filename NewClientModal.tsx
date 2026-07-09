import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, CalendarClock, DollarSign, Plus } from 'lucide-react';
import { mockAppointments, mockTransactions } from '../data';
import { AppointmentStatusBadge } from '../components/Badges';

interface DashboardProps {
  onOpenModal: () => void;
  triggerRender: number;
}

export default function Dashboard({ onOpenModal, triggerRender }: DashboardProps) {
  const income = mockTransactions.filter(t => t.type === 'Ingreso').reduce((acc, t) => acc + t.amount, 0);
  const expense = mockTransactions.filter(t => t.type === 'Egreso').reduce((acc, t) => acc + t.amount, 0);
  const balance = income - expense;

  // Sort appointments by time (naive sort for mockup)
  const sortedAppointments = [...mockAppointments].sort((a, b) => a.time.localeCompare(b.time));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="pb-24 pt-8 px-4 md:px-8 max-w-6xl mx-auto"
    >
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-ios-text">Resumen</h1>
        <div className="w-10 h-10 rounded-full bg-ios-card shadow-sm flex items-center justify-center md:hidden">
           <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" alt="Admin" className="w-full h-full object-cover rounded-full" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-ios-card rounded-3xl p-4 shadow-sm border border-ios-border/50">
          <div className="flex items-center text-ios-text-muted mb-2">
            <DollarSign size={18} className="mr-1" />
            <span className="text-sm font-medium">Balance</span>
          </div>
          <p className="text-2xl font-bold text-ios-text">${balance}</p>
        </div>
        <div className="bg-ios-card rounded-3xl p-4 shadow-sm border border-ios-border/50">
          <div className="flex items-center text-ios-green mb-2">
            <ArrowUpRight size={18} className="mr-1" />
            <span className="text-sm font-medium">Ingresos</span>
          </div>
          <p className="text-2xl font-bold text-ios-text">${income}</p>
        </div>
        <div className="bg-ios-card rounded-3xl p-4 shadow-sm border border-ios-border/50">
          <div className="flex items-center text-ios-red mb-2">
            <ArrowDownRight size={18} className="mr-1" />
            <span className="text-sm font-medium">Egresos</span>
          </div>
          <p className="text-2xl font-bold text-ios-text">${expense}</p>
        </div>
        <div className="bg-ios-card rounded-3xl p-4 shadow-sm border border-ios-border/50">
          <div className="flex items-center text-ios-blue mb-2">
            <CalendarClock size={18} className="mr-1" />
            <span className="text-sm font-medium">Citas Hoy</span>
          </div>
          <p className="text-2xl font-bold text-ios-text">{mockAppointments.length}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
         <h2 className="text-xl font-bold text-ios-text mb-4">Acciones Rápidas</h2>
         <div className="flex space-x-4 overflow-x-auto pb-2">
            <button 
              onClick={onOpenModal}
              className="flex-shrink-0 bg-ios-text text-white rounded-3xl px-6 py-4 flex items-center justify-center shadow-sm hover:opacity-90 transition-opacity"
            >
               <Plus size={20} className="mr-2" />
               <span className="text-sm font-medium">Nueva Cita en Agenda</span>
            </button>
         </div>
      </div>

      {/* Next Appointments */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-ios-text">Citas de Hoy</h2>
          <button className="text-ios-blue text-sm font-semibold flex items-center">
            Ver todas
          </button>
        </div>
        
        <div className="space-y-3">
          {sortedAppointments.map(appointment => (
            <div key={appointment.id} className="bg-ios-card rounded-3xl p-4 shadow-sm border border-ios-border/50 flex flex-row items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-2xl bg-ios-bg flex items-center justify-center font-bold text-ios-blue mr-4">
                  {appointment.time}
                </div>
                <div>
                  <h3 className="font-semibold text-ios-text text-base">{appointment.service}</h3>
                  <p className="text-sm text-ios-text-muted">ID Mascota: {appointment.petId} • ID Cliente: {appointment.clientId}</p>
                </div>
              </div>
              <div>
                <AppointmentStatusBadge status={appointment.status} />
              </div>
            </div>
          ))}
          {sortedAppointments.length === 0 && (
            <p className="text-sm text-ios-text-muted">No hay citas para hoy.</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
