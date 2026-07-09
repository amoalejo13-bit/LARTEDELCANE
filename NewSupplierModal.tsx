import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Plus, TrendingUp, TrendingDown, Filter, Briefcase, MapPin, ChevronRight } from 'lucide-react';
import { mockTransactions, mockSuppliers } from '../data';
import { TransactionTypeBadge } from '../components/Badges';
import { NewTransactionModal } from '../components/NewTransactionModal';
import { NewSupplierModal } from '../components/NewSupplierModal';
import { BalanceDetailsModal } from '../components/BalanceDetailsModal';

export default function Accounting() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSupplierModalOpen, setIsSupplierModalOpen] = useState(false);
  const [isBalanceModalOpen, setIsBalanceModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'movimientos' | 'proveedores'>('movimientos');
  const [triggerRender, setTriggerRender] = useState(0);

  const handleSuccess = () => {
    setTriggerRender(prev => prev + 1);
  };

  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const filteredTransactions = mockTransactions.filter(t => {
    const tDate = new Date(t.date + 'T12:00:00Z'); 
    return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
  });

  const income = filteredTransactions.filter(t => t.type === 'Ingreso').reduce((acc, t) => acc + t.amount, 0);
  const expense = filteredTransactions.filter(t => t.type === 'Egreso').reduce((acc, t) => acc + t.amount, 0);
  const balance = income - expense;

  const supplierStats = mockSuppliers.map(supplier => {
    const totalPaid = mockTransactions
      .filter(t => t.type === 'Egreso' && t.supplierId === supplier.id)
      .reduce((sum, t) => sum + t.amount, 0);
    return { ...supplier, totalPaid };
  }).sort((a, b) => b.totalPaid - a.totalPaid);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="pb-24 pt-8 px-4 md:px-8 max-w-6xl mx-auto h-full"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-ios-text">Contabilidad</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-10 h-10 rounded-full bg-ios-text text-white flex items-center justify-center shadow-sm hover:opacity-90 transition-opacity"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Main Balance Card */}
      <div 
        onClick={() => setIsBalanceModalOpen(true)}
        className="bg-ios-text rounded-3xl p-6 shadow-md text-white mb-6 cursor-pointer hover:opacity-95 transition-opacity relative overflow-hidden group"
      >
        <div className="flex justify-between items-start mb-1">
          <p className="text-ios-text-muted text-sm font-medium">Balance Actual (Mes)</p>
          <ChevronRight size={20} className="text-ios-text-muted opacity-50 group-hover:opacity-100 transition-opacity" />
        </div>
        <h2 className="text-4xl font-bold tracking-tight mb-6">${balance.toLocaleString()}</h2>
        
        <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
           <div>
              <div className="flex items-center text-ios-green mb-1">
                 <TrendingUp size={16} className="mr-1" />
                 <span className="text-xs font-semibold uppercase tracking-wider">Ingresos</span>
              </div>
              <p className="text-xl font-semibold">${income.toLocaleString()}</p>
           </div>
           <div>
              <div className="flex items-center text-ios-red mb-1">
                 <TrendingDown size={16} className="mr-1" />
                 <span className="text-xs font-semibold uppercase tracking-wider">Egresos</span>
              </div>
              <p className="text-xl font-semibold">${expense.toLocaleString()}</p>
           </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex p-1 bg-ios-bg rounded-xl mb-6 shadow-inner border border-ios-border/50">
        <button 
          onClick={() => setActiveTab('movimientos')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'movimientos' ? 'bg-ios-card shadow-sm text-ios-text' : 'text-ios-text-muted hover:text-ios-text'}`}
        >
          Movimientos
        </button>
        <button 
          onClick={() => setActiveTab('proveedores')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'proveedores' ? 'bg-ios-card shadow-sm text-ios-text' : 'text-ios-text-muted hover:text-ios-text'}`}
        >
          Proveedores
        </button>
      </div>

      {activeTab === 'movimientos' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          {/* Transactions Header */}
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-ios-text">Movimientos Recientes</h3>
            <button className="p-2 text-ios-text-muted hover:bg-ios-card rounded-full transition-colors">
              <Filter size={20} />
            </button>
          </div>

          {/* Transactions List */}
          <div className="space-y-3">
            {filteredTransactions.map(transaction => {
              const isIncome = transaction.type === 'Ingreso';
              return (
                <div key={transaction.id} className="bg-ios-card rounded-2xl p-4 shadow-sm border border-ios-border/50 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 ${isIncome ? 'bg-ios-green/10 text-ios-green' : 'bg-ios-red/10 text-ios-red'}`}>
                      {isIncome ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
                    </div>
                    <div>
                      <h4 className="font-semibold text-ios-text">{transaction.category}</h4>
                      <p className="text-xs text-ios-text-muted">{transaction.notes || transaction.method}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${isIncome ? 'text-ios-green' : 'text-ios-text'}`}>
                      {isIncome ? '+' : '-'}${transaction.amount.toLocaleString()}
                    </p>
                    <TransactionTypeBadge type={transaction.type} />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {activeTab === 'proveedores' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-ios-text">Estadísticas de Proveedores</h3>
            <button 
              onClick={() => setIsSupplierModalOpen(true)}
              className="flex items-center text-sm font-semibold text-ios-blue bg-ios-blue/10 px-3 py-1.5 rounded-full hover:bg-ios-blue/20 transition-colors"
            >
              <Plus size={16} className="mr-1" />
              Nuevo
            </button>
          </div>
          <div className="space-y-4">
            {supplierStats.map(supplier => (
              <div key={supplier.id} className="bg-ios-card rounded-2xl p-5 shadow-sm border border-ios-border/50">
                <div className="flex justify-between items-start mb-3 border-b border-ios-border/50 pb-3">
                  <div>
                    <h4 className="font-bold text-lg text-ios-text">{supplier.name}</h4>
                    <p className="text-sm font-medium text-ios-text-muted">{supplier.serviceType}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-ios-text-muted uppercase tracking-wider mb-0.5">Total Pagado</p>
                    <p className="text-xl font-bold text-ios-red">${supplier.totalPaid.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center text-sm text-ios-text-muted">
                  <MapPin size={16} className="mr-1.5" />
                  <span>{supplier.address || 'Sin dirección registrada'}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <NewTransactionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleSuccess}
      />

      <NewSupplierModal 
        isOpen={isSupplierModalOpen}
        onClose={() => setIsSupplierModalOpen(false)}
        onSuccess={handleSuccess}
      />
      
      <BalanceDetailsModal 
        isOpen={isBalanceModalOpen}
        onClose={() => setIsBalanceModalOpen(false)}
        transactions={mockTransactions}
      />
    </motion.div>
  );
}
