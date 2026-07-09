import React, { useState } from 'react';
import { X, Briefcase, MapPin, Tag, Check } from 'lucide-react';
import { mockSuppliers } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Supplier } from '../types';

interface NewSupplierModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function NewSupplierModal({ isOpen, onClose, onSuccess }: NewSupplierModalProps) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [notes, setNotes] = useState('');

  const resetState = () => {
    setName('');
    setAddress('');
    setServiceType('');
    setNotes('');
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleSave = () => {
    const newSupplierId = `s${mockSuppliers.length + 1}`;
    const newSupplier: Supplier = {
      id: newSupplierId,
      name,
      address,
      serviceType,
      notes
    };
    
    mockSuppliers.push(newSupplier);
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
            <h2 className="text-xl font-bold text-ios-text">Nuevo Proveedor</h2>
            <button onClick={handleClose} className="p-2 bg-ios-bg rounded-full text-ios-text-muted hover:text-ios-text transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="overflow-y-auto p-5">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Nombre de la Empresa</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Briefcase size={18} className="text-ios-text-muted" />
                  </div>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Distribuidora Canina S.A." 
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
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Ej. Av. Principal #456" 
                    className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Tipo de Servicio o Insumo</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Tag size={18} className="text-ios-text-muted" />
                  </div>
                  <input 
                    type="text" 
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    placeholder="Ej. Shampoos, Alimento" 
                    className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Notas (Opcional)</label>
                <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Información adicional..." 
                  className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl p-4 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm resize-none"
                  rows={3}
                />
              </div>

              <div className="flex space-x-3 pt-4 border-t border-ios-border/50 mt-4">
                <button 
                  onClick={handleClose}
                  className="flex-1 bg-ios-bg text-ios-text py-3.5 rounded-2xl font-semibold hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSave}
                  disabled={!name || !serviceType}
                  className="flex-1 bg-ios-blue text-white py-3.5 rounded-2xl font-semibold disabled:opacity-50 hover:opacity-90 transition-opacity flex items-center justify-center space-x-2 shadow-sm"
                >
                  <Check size={20} />
                  <span>Guardar</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
