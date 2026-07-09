import React, { useState, useMemo } from 'react';
import { X, Calendar as CalendarIcon, TrendingUp, TrendingDown, Clock, Search, User, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Transaction, Client, Supplier } from '../types';
import { TransactionTypeBadge } from './Badges';
import { mockClients, mockSuppliers } from '../data';

interface BalanceDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactions: Transaction[];
}

type DateFilterType = 'hoy' | 'ayer' | 'semana' | 'mes' | 'especifico' | 'rango';

export function BalanceDetailsModal({ isOpen, onClose, transactions }: BalanceDetailsModalProps) {
  const [filterType, setFilterType] = useState<DateFilterType>('mes');
  const [specificDate, setSpecificDate] = useState(new Date().toISOString().split('T')[0]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const filteredTransactions = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return transactions.filter(t => {
      const tDate = new Date(t.date + 'T12:00:00Z');
      tDate.setHours(0, 0, 0, 0);

      switch (filterType) {
        case 'hoy':
          return tDate.getTime() === today.getTime();
        case 'ayer': {
          const yesterday = new Date(today);
          yesterday.setDate(yesterday.getDate() - 1);
          return tDate.getTime() === yesterday.getTime();
        }
        case 'semana': {
          const firstDay = new Date(today);
          firstDay.setDate(today.getDate() - today.getDay());
          const lastDay = new Date(firstDay);
          lastDay.setDate(lastDay.getDate() + 6);
          return tDate >= firstDay && tDate <= lastDay;
        }
        case 'mes':
          return tDate.getMonth() === today.getMonth() && tDate.getFullYear() === today.getFullYear();
        case 'especifico': {
          if (!specificDate) return true;
          const sDate = new Date(specificDate + 'T12:00:00Z');
          sDate.setHours(0,0,0,0);
          return tDate.getTime() === sDate.getTime();
        }
        case 'rango': {
          if (!startDate || !endDate) return true;
          const start = new Date(startDate + 'T12:00:00Z');
          start.setHours(0,0,0,0);
          const end = new Date(endDate + 'T12:00:00Z');
          end.setHours(0,0,0,0);
          return tDate >= start && tDate <= end;
        }
        default:
          return true;
      }
    }).sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.time || '00:00'}:00Z`).getTime();
      const dateB = new Date(`${b.date}T${b.time || '00:00'}:00Z`).getTime();
      return dateB - dateA;
    });
  }, [transactions, filterType, specificDate, startDate, endDate]);

  const incomes = filteredTransactions.filter(t => t.type === 'Ingreso').reduce((acc, t) => acc + t.amount, 0);
  const expenses = filteredTransactions.filter(t => t.type === 'Egreso').reduce((acc, t) => acc + t.amount, 0);
  const balance = incomes - expenses;
  const numTransactions = filteredTransactions.length;

  const getEntityName = (t: Transaction) => {
    if (t.clientId) {
      const client = mockClients.find(c => c.id === t.clientId);
      return client ? client.name : 'Cliente no encontrado';
    }
    if (t.supplierId) {
      const supplier = mockSuppliers.find(s => s.id === t.supplierId);
      return supplier ? supplier.name : 'Proveedor no encontrado';
    }
    return 'Sin asignar';
  };

  const getEntityIcon = (t: Transaction) => {
    if (t.clientId) return <User size={14} className="mr-1" />;
    if (t.supplierId) return <Briefcase size={14} className="mr-1" />;
    return null;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div 
          initial={{ opacity: 0, y: '100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative bg-ios-bg w-full sm:max-w-2xl rounded-t-[2rem] sm:rounded-3xl shadow-xl overflow-hidden flex flex-col h-[92vh] sm:h-[85vh] sm:max-h-[800px]"
        >
          {/* Header */}
          <div className="flex justify-between items-center p-5 sticky top-0 z-10 bg-ios-card border-b border-ios-border/50">
            <h2 className="text-xl font-bold text-ios-text flex items-center">
              <CalendarIcon size={24} className="mr-2 text-ios-blue" />
              Detalles de Balance
            </h2>
            <button onClick={onClose} className="p-2 bg-ios-bg rounded-full text-ios-text-muted hover:text-ios-text transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="overflow-y-auto pb-safe flex-1">
            <div className="p-5 space-y-6">
              
              {/* Date Filter */}
              <div className="bg-ios-card p-4 rounded-2xl shadow-sm border border-ios-border/50">
                <label className="block text-sm font-bold text-ios-text mb-3">Filtrar por Fecha</label>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {(['hoy', 'ayer', 'semana', 'mes', 'especifico', 'rango'] as DateFilterType[]).map(type => (
                    <button
                      key={type}
                      onClick={() => setFilterType(type)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors capitalize ${
                        filterType === type 
                          ? 'bg-ios-text text-white' 
                          : 'bg-ios-bg text-ios-text-muted hover:bg-gray-200'
                      }`}
                    >
                      {type === 'hoy' ? 'Hoy' :
                       type === 'ayer' ? 'Ayer' :
                       type === 'semana' ? 'Esta Semana' :
                       type === 'mes' ? 'Este Mes' :
                       type === 'especifico' ? 'Día Específico' : 'Rango'}
                    </button>
                  ))}
                </div>

                {filterType === 'especifico' && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex items-center space-x-3">
                    <input 
                      type="date" 
                      value={specificDate}
                      onChange={(e) => setSpecificDate(e.target.value)}
                      className="bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-2.5 text-ios-text text-sm focus:outline-none focus:border-ios-blue"
                    />
                  </motion.div>
                )}

                {filterType === 'rango' && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex items-center space-x-3">
                    <input 
                      type="date" 
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-2.5 text-ios-text text-sm focus:outline-none focus:border-ios-blue flex-1"
                    />
                    <span className="text-ios-text-muted font-medium">hasta</span>
                    <input 
                      type="date" 
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-2.5 text-ios-text text-sm focus:outline-none focus:border-ios-blue flex-1"
                    />
                  </motion.div>
                )}
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-ios-card p-4 rounded-2xl shadow-sm border border-ios-border/50 col-span-2 sm:col-span-1">
                  <p className="text-xs font-semibold text-ios-text-muted uppercase mb-1">Balance</p>
                  <p className={`text-xl font-bold ${balance >= 0 ? 'text-ios-text' : 'text-ios-red'}`}>
                    ${balance.toLocaleString()}
                  </p>
                </div>
                <div className="bg-ios-card p-4 rounded-2xl shadow-sm border border-ios-border/50">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-semibold text-ios-text-muted uppercase">Ingresos</p>
                    <TrendingUp size={14} className="text-ios-green" />
                  </div>
                  <p className="text-xl font-bold text-ios-green">${incomes.toLocaleString()}</p>
                </div>
                <div className="bg-ios-card p-4 rounded-2xl shadow-sm border border-ios-border/50">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-semibold text-ios-text-muted uppercase">Egresos</p>
                    <TrendingDown size={14} className="text-ios-red" />
                  </div>
                  <p className="text-xl font-bold text-ios-red">${expenses.toLocaleString()}</p>
                </div>
                <div className="bg-ios-card p-4 rounded-2xl shadow-sm border border-ios-border/50">
                  <p className="text-xs font-semibold text-ios-text-muted uppercase mb-1">Transacciones</p>
                  <p className="text-xl font-bold text-ios-text">{numTransactions}</p>
                </div>
              </div>

              {/* Transactions List */}
              <div>
                <h3 className="font-bold text-lg text-ios-text mb-4">Movimientos del Período</h3>
                
                {filteredTransactions.length > 0 ? (
                  <div className="space-y-3">
                    {filteredTransactions.map(transaction => {
                      const isIncome = transaction.type === 'Ingreso';
                      const status = transaction.status || 'Completado';
                      
                      return (
                        <div key={transaction.id} className="bg-ios-card rounded-2xl p-4 shadow-sm border border-ios-border/50">
                          <div className="flex justify-between items-start mb-3 border-b border-ios-border/50 pb-3">
                            <div className="flex items-center">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 shrink-0 ${isIncome ? 'bg-ios-green/10 text-ios-green' : 'bg-ios-red/10 text-ios-red'}`}>
                                {isIncome ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                              </div>
                              <div>
                                <h4 className="font-bold text-base text-ios-text">{transaction.category}</h4>
                                <div className="flex items-center text-xs text-ios-text-muted font-medium mt-0.5">
                                  {transaction.time && (
                                    <>
                                      <Clock size={12} className="mr-1" />
                                      <span className="mr-3">{transaction.time}</span>
                                    </>
                                  )}
                                  <span className="capitalize">{new Date(transaction.date + 'T12:00:00Z').toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className={`font-bold text-lg ${isIncome ? 'text-ios-green' : 'text-ios-text'}`}>
                                {isIncome ? '+' : '-'}${transaction.amount.toLocaleString()}
                              </p>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                                status === 'Completado' ? 'bg-ios-green/10 text-ios-green' : 
                                status === 'Pendiente' ? 'bg-yellow-100 text-yellow-700' : 
                                'bg-ios-red/10 text-ios-red'
                              }`}>
                                {status}
                              </span>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <div>
                              <p className="text-xs text-ios-text-muted font-semibold uppercase">Concepto</p>
                              <p className="text-ios-text font-medium truncate">{transaction.notes || 'Sin detalles'}</p>
                            </div>
                            <div>
                              <p className="text-xs text-ios-text-muted font-semibold uppercase">Entidad Relacionada</p>
                              <p className="text-ios-text font-medium truncate flex items-center">
                                {getEntityIcon(transaction)}
                                {getEntityName(transaction)}
                              </p>
                            </div>
                            <div className="col-span-2 pt-2 border-t border-ios-border/30 mt-1">
                              <p className="text-xs text-ios-text-muted font-semibold uppercase">Método de Pago</p>
                              <p className="text-ios-text font-medium">{transaction.method}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-ios-card/50 rounded-3xl border border-ios-border/50 border-dashed">
                    <Search size={48} className="mx-auto text-ios-text-muted mb-4 opacity-50" />
                    <p className="text-ios-text-muted font-medium">No se encontraron movimientos en este período</p>
                  </div>
                )}
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
