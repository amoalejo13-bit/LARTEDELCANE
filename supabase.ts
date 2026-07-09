import React, { useState } from 'react';
import { X, User, Phone, MapPin, Check } from 'lucide-react';
import { mockClients, mockPets } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface NewClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function NewClientModal({ isOpen, onClose, onSuccess }: NewClientModalProps) {
  const [newClientName, setNewClientName] = useState('');
  const [newClientPhone, setNewClientPhone] = useState('');
  const [newClientAddress, setNewClientAddress] = useState('');
  const [newPetName, setNewPetName] = useState('');

  const resetState = () => {
    setNewClientName('');
    setNewClientPhone('');
    setNewClientAddress('');
    setNewPetName('');
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleSaveClient = () => {
    const newClientId = `c${mockClients.length + 1}`;
    const newPetId = `p${mockPets.length + 1}`;
    
    mockClients.unshift({
      id: newClientId,
      name: newClientName,
      phone: newClientPhone,
      whatsapp: newClientPhone,
      address: newClientAddress,
      notes: ''
    });
    
    mockPets.unshift({
      id: newPetId,
      clientId: newClientId,
      name: newPetName,
      breed: 'Mestizo',
      species: 'Perro',
      sex: 'Macho',
      age: '1 año',
      notes: ''
    });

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
            <h2 className="text-xl font-bold text-ios-text">Nuevo Cliente</h2>
            <button onClick={handleClose} className="p-2 bg-ios-bg rounded-full text-ios-text-muted hover:text-ios-text transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="overflow-y-auto p-5">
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
                      className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm"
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
                      className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm"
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
                      className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm"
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
                      className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-ios-border/50 mt-4">
                <button 
                  onClick={handleSaveClient}
                  disabled={!newClientName || !newPetName || !newClientPhone}
                  className="w-full bg-ios-text text-white py-3.5 rounded-2xl font-semibold disabled:opacity-50 hover:opacity-90 transition-opacity flex items-center justify-center space-x-2 shadow-sm"
                >
                  <Check size={20} />
                  <span>Guardar Cliente</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
