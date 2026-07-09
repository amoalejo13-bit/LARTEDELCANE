import React, { useState } from 'react';
import { X, Search, Plus, Calendar, Clock, User, Phone, MapPin, Scissors, Check } from 'lucide-react';
import { mockClients, mockPets, mockAppointments } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Client, Pet, Appointment } from '../types';

interface NewAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function NewAppointmentModal({ isOpen, onClose, onSuccess }: NewAppointmentModalProps) {
  const [step, setStep] = useState<'search' | 'newClient' | 'appointmentDetails'>('search');
  const [searchQuery, setSearchQuery] = useState('');
  
  // New Client Form State
  const [newClientName, setNewClientName] = useState('');
  const [newClientPhone, setNewClientPhone] = useState('');
  const [newClientAddress, setNewClientAddress] = useState('');
  const [newPetName, setNewPetName] = useState('');

  // Selected Client/Pet State
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);

  // Appointment Details State
  const [service, setService] = useState('Baño y Corte');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('09:00');

  const filteredClients = mockClients.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.phone.includes(searchQuery)
  );

  const resetState = () => {
    setStep('search');
    setSearchQuery('');
    setNewClientName('');
    setNewClientPhone('');
    setNewClientAddress('');
    setNewPetName('');
    setSelectedClient(null);
    setSelectedPet(null);
    setService('Baño y Corte');
    setDate(new Date().toISOString().split('T')[0]);
    setTime('09:00');
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleSelectClient = (client: Client) => {
    setSelectedClient(client);
    const clientPets = mockPets.filter(p => p.clientId === client.id);
    if (clientPets.length > 0) {
      setSelectedPet(clientPets[0]);
    }
    setStep('appointmentDetails');
  };

  const handleSaveAppointment = () => {
    let finalClientId = selectedClient?.id;
    let finalPetId = selectedPet?.id;

    // Simulate creating a new client and pet if we are in newClient flow
    if (step === 'newClient') {
      const newClientId = `c${mockClients.length + 1}`;
      const newPetId = `p${mockPets.length + 1}`;
      
      mockClients.push({
        id: newClientId,
        name: newClientName,
        phone: newClientPhone,
        whatsapp: newClientPhone,
        address: newClientAddress,
        notes: ''
      });
      
      mockPets.push({
        id: newPetId,
        clientId: newClientId,
        name: newPetName,
        breed: 'Mestizo', // Default for now
        species: 'Perro',
        sex: 'Macho', // Default
        age: '1 año',
        notes: ''
      });

      finalClientId = newClientId;
      finalPetId = newPetId;
    }

    if (finalClientId && finalPetId) {
      const newAppointment: Appointment = {
        id: `a${mockAppointments.length + 1}`,
        clientId: finalClientId,
        petId: finalPetId,
        service,
        date,
        time,
        duration: 90,
        status: 'Confirmada',
        notes: '',
        price: 500 // Default estimated price
      };
      
      mockAppointments.unshift(newAppointment);
    }
    
    onSuccess();
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={handleClose}
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-ios-card w-full max-w-lg rounded-3xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="flex justify-between items-center p-5 border-b border-ios-border/50 bg-ios-card sticky top-0 z-10">
            <h2 className="text-xl font-bold text-ios-text">
              {step === 'search' && 'Nueva Cita'}
              {step === 'newClient' && 'Nuevo Cliente'}
              {step === 'appointmentDetails' && 'Detalles de la Cita'}
            </h2>
            <button onClick={handleClose} className="p-2 bg-ios-bg rounded-full text-ios-text-muted hover:text-ios-text transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="overflow-y-auto p-5">
            {step === 'search' && (
              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search size={20} className="text-ios-text-muted" />
                  </div>
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar cliente existente por nombre o teléfono..." 
                    className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm"
                  />
                </div>

                {searchQuery.trim() !== '' && (
                  <div className="space-y-2 mt-4">
                    <p className="text-xs font-semibold text-ios-text-muted uppercase tracking-wider ml-1">Resultados</p>
                    {filteredClients.length > 0 ? (
                      filteredClients.map(client => (
                        <div 
                          key={client.id}
                          onClick={() => handleSelectClient(client)}
                          className="flex justify-between items-center p-4 bg-ios-bg rounded-2xl cursor-pointer hover:bg-ios-blue/5 transition-colors border border-transparent hover:border-ios-blue/20"
                        >
                          <div>
                            <p className="font-semibold text-ios-text">{client.name}</p>
                            <p className="text-sm text-ios-text-muted">{client.phone}</p>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-ios-blue shadow-sm">
                            <Plus size={18} />
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-ios-text-muted text-center py-4">No se encontraron clientes.</p>
                    )}
                  </div>
                )}

                <div className="pt-4 border-t border-ios-border/50 mt-6">
                  <button 
                    onClick={() => setStep('newClient')}
                    className="w-full flex items-center justify-center space-x-2 bg-ios-blue text-white py-3.5 rounded-2xl font-semibold shadow-sm hover:opacity-90 transition-opacity"
                  >
                    <Plus size={20} />
                    <span>Añadir Nuevo Cliente</span>
                  </button>
                </div>
              </div>
            )}

            {step === 'newClient' && (
              <div className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Nombre Completo del Dueño</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User size={18} className="text-ios-text-muted" />
                      </div>
                      <input 
                        type="text" 
                        value={newClientName}
                        onChange={(e) => setNewClientName(e.target.value)}
                        placeholder="Ej. Juan Pérez" 
                        className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Teléfono</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone size={18} className="text-ios-text-muted" />
                      </div>
                      <input 
                        type="tel" 
                        value={newClientPhone}
                        onChange={(e) => setNewClientPhone(e.target.value)}
                        placeholder="Ej. 555-0192" 
                        className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Dirección</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPin size={18} className="text-ios-text-muted" />
                      </div>
                      <input 
                        type="text" 
                        value={newClientAddress}
                        onChange={(e) => setNewClientAddress(e.target.value)}
                        placeholder="Ej. Calle Principal #123" 
                        className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Nombre de la Mascota</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-xl">🐾</span>
                      </div>
                      <input 
                        type="text" 
                        value={newPetName}
                        onChange={(e) => setNewPetName(e.target.value)}
                        placeholder="Ej. Max" 
                        className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3 pt-4 border-t border-ios-border/50 mt-4">
                  <button 
                    onClick={() => setStep('search')}
                    className="flex-1 bg-ios-bg text-ios-text py-3.5 rounded-2xl font-semibold hover:bg-gray-200 transition-colors"
                  >
                    Volver
                  </button>
                  <button 
                    onClick={() => setStep('appointmentDetails')}
                    disabled={!newClientName || !newPetName || !newClientPhone}
                    className="flex-1 bg-ios-blue text-white py-3.5 rounded-2xl font-semibold disabled:opacity-50 hover:opacity-90 transition-opacity"
                  >
                    Siguiente
                  </button>
                </div>
              </div>
            )}

            {step === 'appointmentDetails' && (
              <div className="space-y-4">
                <div className="bg-ios-bg p-4 rounded-2xl mb-2 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-ios-text">
                      {step === 'newClient' ? newClientName : selectedClient?.name}
                    </p>
                    <p className="text-xs text-ios-text-muted">
                      Mascota: {step === 'newClient' ? newPetName : selectedPet?.name}
                    </p>
                  </div>
                  <div className="w-8 h-8 bg-ios-green/10 text-ios-green rounded-full flex items-center justify-center">
                    <Check size={16} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Servicio</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Scissors size={18} className="text-ios-text-muted" />
                    </div>
                    <select 
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all appearance-none"
                    >
                      <option value="Baño y Corte">Baño y Corte</option>
                      <option value="Baño SPA y Deslanado">Baño SPA y Deslanado</option>
                      <option value="Corte de Uñas">Corte de Uñas</option>
                      <option value="Limpieza Dental">Limpieza Dental</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Fecha</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Calendar size={18} className="text-ios-text-muted" />
                      </div>
                      <input 
                        type="date" 
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Hora</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Clock size={18} className="text-ios-text-muted" />
                      </div>
                      <input 
                        type="time" 
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3 pt-4 border-t border-ios-border/50 mt-4">
                  <button 
                    onClick={() => setStep(selectedClient ? 'search' : 'newClient')}
                    className="flex-1 bg-ios-bg text-ios-text py-3.5 rounded-2xl font-semibold hover:bg-gray-200 transition-colors"
                  >
                    Volver
                  </button>
                  <button 
                    onClick={handleSaveAppointment}
                    className="flex-1 bg-ios-text text-white py-3.5 rounded-2xl font-semibold hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
                  >
                    <Check size={20} />
                    <span>Agendar Cita</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
