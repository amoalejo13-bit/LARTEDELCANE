import React, { useState } from 'react';
import { X, Search, Plus, Calendar, DollarSign, Tag, Check, User, Briefcase, MapPin } from 'lucide-react';
import { mockTransactions, mockClients, mockSuppliers } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Transaction, Client, Supplier, TransactionType, PaymentMethod } from '../types';

interface NewTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function NewTransactionModal({ isOpen, onClose, onSuccess }: NewTransactionModalProps) {
  const [step, setStep] = useState<'typeSelection' | 'details' | 'newSupplier' | 'newClient'>('typeSelection');
  const [type, setType] = useState<TransactionType>('Ingreso');
  
  // Transaction Details
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [method, setMethod] = useState<PaymentMethod>('Efectivo');
  const [notes, setNotes] = useState('');
  
  // Entity Search (Client for Ingreso, Supplier for Egreso)
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEntity, setSelectedEntity] = useState<Client | Supplier | null>(null);

  // New Supplier Form
  const [newSupplierName, setNewSupplierName] = useState('');
  const [newSupplierAddress, setNewSupplierAddress] = useState('');
  const [newSupplierService, setNewSupplierService] = useState('');

  const resetState = () => {
    setStep('typeSelection');
    setType('Ingreso');
    setAmount('');
    setCategory('');
    setDate(new Date().toISOString().split('T')[0]);
    setMethod('Efectivo');
    setNotes('');
    setSearchQuery('');
    setSelectedEntity(null);
    setNewSupplierName('');
    setNewSupplierAddress('');
    setNewSupplierService('');
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleSelectType = (selectedType: TransactionType) => {
    setType(selectedType);
    setCategory(selectedType === 'Ingreso' ? 'Servicios' : 'Insumos');
    setStep('details');
  };

  const filteredClients = mockClients.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSuppliers = mockSuppliers.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSaveTransaction = () => {
    let finalClientId = type === 'Ingreso' ? (selectedEntity as Client)?.id : undefined;
    let finalSupplierId = type === 'Egreso' ? (selectedEntity as Supplier)?.id : undefined;

    if (step === 'newSupplier' && type === 'Egreso') {
      const newSupplierId = `s${mockSuppliers.length + 1}`;
      mockSuppliers.push({
        id: newSupplierId,
        name: newSupplierName,
        address: newSupplierAddress,
        serviceType: newSupplierService,
        notes: ''
      });
      finalSupplierId = newSupplierId;
    }

    const newTransaction: Transaction = {
      id: `t${mockTransactions.length + 1}`,
      date,
      type,
      category: category || (type === 'Ingreso' ? 'Servicios' : 'Insumos'),
      amount: parseFloat(amount) || 0,
      method,
      notes,
      clientId: finalClientId,
      supplierId: finalSupplierId
    };
    
    mockTransactions.unshift(newTransaction);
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
              {step === 'typeSelection' && 'Nuevo Movimiento'}
              {step === 'details' && (type === 'Ingreso' ? 'Nuevo Ingreso' : 'Nuevo Egreso')}
              {step === 'newSupplier' && 'Nuevo Proveedor'}
            </h2>
            <button onClick={handleClose} className="p-2 bg-ios-bg rounded-full text-ios-text-muted hover:text-ios-text transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="overflow-y-auto p-5">
            {step === 'typeSelection' && (
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => handleSelectType('Ingreso')}
                  className="flex flex-col items-center justify-center p-6 bg-ios-green/10 rounded-3xl border border-transparent hover:border-ios-green/30 transition-all"
                >
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-ios-green shadow-sm mb-4">
                    <Plus size={32} />
                  </div>
                  <span className="font-bold text-lg text-ios-green">Ingreso</span>
                  <span className="text-xs font-medium text-ios-green/70 mt-1">Ventas, Servicios</span>
                </button>
                <button 
                  onClick={() => handleSelectType('Egreso')}
                  className="flex flex-col items-center justify-center p-6 bg-ios-red/10 rounded-3xl border border-transparent hover:border-ios-red/30 transition-all"
                >
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-ios-red shadow-sm mb-4">
                    <DollarSign size={32} />
                  </div>
                  <span className="font-bold text-lg text-ios-red">Egreso</span>
                  <span className="text-xs font-medium text-ios-red/70 mt-1">Compras, Gastos</span>
                </button>
              </div>
            )}

            {step === 'details' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Monto ($)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <DollarSign size={18} className="text-ios-text-muted" />
                      </div>
                      <input 
                        type="number" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00" 
                        className="w-full bg-ios-bg border border-transparent text-ios-text text-lg font-bold rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm"
                      />
                    </div>
                  </div>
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
                        className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Categoría</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Tag size={18} className="text-ios-text-muted" />
                      </div>
                      <input 
                        type="text" 
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        placeholder={type === 'Ingreso' ? 'Servicios' : 'Insumos'} 
                        className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Método</label>
                    <select 
                      value={method}
                      onChange={(e) => setMethod(e.target.value as PaymentMethod)}
                      className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl px-4 py-3.5 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm appearance-none"
                    >
                      <option value="Efectivo">Efectivo</option>
                      <option value="Tarjeta">Tarjeta</option>
                      <option value="Transferencia">Transferencia</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Notas</label>
                  <input 
                    type="text" 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Descripción del movimiento..." 
                    className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl px-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm"
                  />
                </div>

                <div className="pt-2 border-t border-ios-border/50">
                  <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">
                    Relacionar con {type === 'Ingreso' ? 'Cliente' : 'Proveedor'}
                  </label>
                  {!selectedEntity ? (
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={18} className="text-ios-text-muted" />
                      </div>
                      <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={`Buscar ${type === 'Ingreso' ? 'cliente' : 'proveedor'}...`} 
                        className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-3 bg-ios-bg rounded-2xl border border-ios-border/50">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-ios-blue mr-3 shadow-sm">
                          {type === 'Ingreso' ? <User size={18} /> : <Briefcase size={18} />}
                        </div>
                        <span className="font-semibold text-ios-text">{selectedEntity.name}</span>
                      </div>
                      <button 
                        onClick={() => setSelectedEntity(null)}
                        className="p-1 text-ios-text-muted hover:text-ios-text"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}

                  {!selectedEntity && searchQuery.trim() !== '' && (
                    <div className="mt-2 space-y-1">
                      {type === 'Ingreso' ? (
                        filteredClients.length > 0 ? (
                          filteredClients.map(client => (
                            <div 
                              key={client.id}
                              onClick={() => { setSelectedEntity(client); setSearchQuery(''); }}
                              className="p-3 bg-ios-bg hover:bg-white rounded-2xl cursor-pointer transition-colors"
                            >
                              <p className="font-semibold text-ios-text text-sm">{client.name}</p>
                            </div>
                          ))
                        ) : (
                          <p className="text-sm text-ios-text-muted py-2 px-1">No se encontraron clientes.</p>
                        )
                      ) : (
                        filteredSuppliers.length > 0 ? (
                          filteredSuppliers.map(supplier => (
                            <div 
                              key={supplier.id}
                              onClick={() => { setSelectedEntity(supplier); setSearchQuery(''); }}
                              className="p-3 bg-ios-bg hover:bg-white rounded-2xl cursor-pointer transition-colors"
                            >
                              <p className="font-semibold text-ios-text text-sm">{supplier.name}</p>
                            </div>
                          ))
                        ) : (
                          <div className="py-2">
                            <button 
                              onClick={() => setStep('newSupplier')}
                              className="text-sm font-semibold text-ios-blue flex items-center"
                            >
                              <Plus size={16} className="mr-1" /> Crear nuevo proveedor
                            </button>
                          </div>
                        )
                      )}
                    </div>
                  )}
                  {!selectedEntity && searchQuery.trim() === '' && type === 'Egreso' && (
                    <div className="mt-3">
                      <button 
                        onClick={() => setStep('newSupplier')}
                        className="text-sm font-semibold text-ios-blue flex items-center"
                      >
                        <Plus size={16} className="mr-1" /> Crear nuevo proveedor
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex space-x-3 pt-4 border-t border-ios-border/50 mt-4">
                  <button 
                    onClick={() => setStep('typeSelection')}
                    className="flex-1 bg-ios-bg text-ios-text py-3.5 rounded-2xl font-semibold hover:bg-gray-200 transition-colors"
                  >
                    Volver
                  </button>
                  <button 
                    onClick={handleSaveTransaction}
                    disabled={!amount}
                    className={`flex-1 text-white py-3.5 rounded-2xl font-semibold disabled:opacity-50 hover:opacity-90 transition-opacity flex items-center justify-center space-x-2 shadow-sm ${
                      type === 'Ingreso' ? 'bg-ios-green' : 'bg-ios-red'
                    }`}
                  >
                    <Check size={20} />
                    <span>Guardar Movimiento</span>
                  </button>
                </div>
              </div>
            )}

            {step === 'newSupplier' && (
              <div className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-ios-text-muted mb-1 uppercase tracking-wider ml-1">Nombre de la Empresa</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Briefcase size={18} className="text-ios-text-muted" />
                      </div>
                      <input 
                        type="text" 
                        value={newSupplierName}
                        onChange={(e) => setNewSupplierName(e.target.value)}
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
                        value={newSupplierAddress}
                        onChange={(e) => setNewSupplierAddress(e.target.value)}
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
                        value={newSupplierService}
                        onChange={(e) => setNewSupplierService(e.target.value)}
                        placeholder="Ej. Shampoos, Alimento" 
                        className="w-full bg-ios-bg border border-transparent text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:bg-white transition-all shadow-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3 pt-4 border-t border-ios-border/50 mt-4">
                  <button 
                    onClick={() => setStep('details')}
                    className="flex-1 bg-ios-bg text-ios-text py-3.5 rounded-2xl font-semibold hover:bg-gray-200 transition-colors"
                  >
                    Volver
                  </button>
                  <button 
                    onClick={handleSaveTransaction}
                    disabled={!newSupplierName || !amount}
                    className="flex-1 bg-ios-red text-white py-3.5 rounded-2xl font-semibold disabled:opacity-50 hover:opacity-90 transition-opacity flex items-center justify-center space-x-2 shadow-sm"
                  >
                    <Check size={20} />
                    <span>Guardar y Finalizar</span>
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
