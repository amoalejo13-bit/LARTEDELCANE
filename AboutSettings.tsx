import React, { useState, useEffect } from 'react';
import { Save, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export function FinancialSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  
  const [formData, setFormData] = useState({
    currency: 'COP ($)',
    tax_percentage: 19,
    accepted_payment_methods: [] as string[],
    bank_account: '',
    income_categories: [] as string[],
    expense_categories: [] as string[]
  });

  const paymentMethods = ['Efectivo', 'Tarjeta de Crédito', 'Tarjeta de Débito', 'Transferencia', 'Nequi', 'DaviPlata'];

  useEffect(() => {
    fetchFinancials();
  }, []);

  const fetchFinancials = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('financial_settings').select('*').eq('id', 1).single();
      if (data) {
        setFormData({
          currency: data.currency || 'COP ($)',
          tax_percentage: data.tax_percentage || 0,
          accepted_payment_methods: data.accepted_payment_methods || [],
          bank_account: data.bank_account || '',
          income_categories: data.income_categories || [],
          expense_categories: data.expense_categories || []
        });
      }
    } catch (error) {
      console.error('Error fetching financial settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setSuccessMsg('');
    try {
      const { error } = await supabase.from('financial_settings').update({
        currency: formData.currency,
        tax_percentage: formData.tax_percentage,
        accepted_payment_methods: formData.accepted_payment_methods,
        bank_account: formData.bank_account,
        income_categories: formData.income_categories,
        expense_categories: formData.expense_categories,
        updated_at: new Date().toISOString(),
      }).eq('id', 1);

      if (error) throw error;
      setSuccessMsg('¡Cambios guardados con éxito!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (error) {
      console.error('Error saving:', error);
      alert('Error al guardar los cambios.');
    } finally {
      setSaving(false);
    }
  };

  const togglePaymentMethod = (method: string) => {
    setFormData(prev => ({
      ...prev,
      accepted_payment_methods: prev.accepted_payment_methods.includes(method)
        ? prev.accepted_payment_methods.filter(m => m !== method)
        : [...prev.accepted_payment_methods, method]
    }));
  };

  if (loading) {
    return <div className="flex justify-center p-10"><Loader2 className="animate-spin text-ios-blue" size={32} /></div>;
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-ios-text">Información financiera</h3>
        <button onClick={handleSave} disabled={saving} className="flex items-center bg-ios-blue text-white px-5 py-2.5 rounded-full font-semibold hover:opacity-90 transition-opacity disabled:opacity-50">
          {saving ? <Loader2 size={18} className="animate-spin mr-2" /> : <Save size={18} className="mr-2" />}
          Guardar
        </button>
      </div>
      
      {successMsg && (
        <div className="bg-ios-green/10 text-ios-green p-3 rounded-xl border border-ios-green/20 text-sm font-semibold">
          {successMsg}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Moneda</label>
          <select 
            value={formData.currency}
            onChange={(e) => setFormData({...formData, currency: e.target.value})}
            className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue appearance-none"
          >
            <option>COP ($)</option>
            <option>MXN ($)</option>
            <option>USD ($)</option>
            <option>EUR (€)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">IVA / Impuestos (%)</label>
          <input 
            type="number" 
            value={formData.tax_percentage}
            onChange={(e) => setFormData({...formData, tax_percentage: Number(e.target.value)})}
            className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue" 
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-2">Métodos de Pago Aceptados</label>
          <div className="flex flex-wrap gap-3">
            {paymentMethods.map(method => (
              <label key={method} className="flex items-center space-x-2 bg-ios-bg px-4 py-2 rounded-full border border-ios-border/50 cursor-pointer hover:bg-gray-100 transition-colors">
                <input 
                  type="checkbox" 
                  checked={formData.accepted_payment_methods.includes(method)} 
                  onChange={() => togglePaymentMethod(method)}
                  className="rounded text-ios-blue focus:ring-ios-blue w-4 h-4" 
                />
                <span className="text-sm font-medium text-ios-text">{method}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Cuenta Bancaria Principal / Transferencias</label>
          <input 
            type="text" 
            value={formData.bank_account}
            onChange={(e) => setFormData({...formData, bank_account: e.target.value})}
            placeholder="Ej: Bancolombia - Ahorros 123456789"
            className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue" 
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Categorías de Ingresos</label>
          <input 
            type="text" 
            value={formData.income_categories.join(', ')}
            onChange={(e) => setFormData({...formData, income_categories: e.target.value.split(',').map(s => s.trim())})}
            className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue" 
          />
          <p className="text-xs text-ios-text-muted mt-1">Separadas por coma</p>
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Categorías de Egresos</label>
          <input 
            type="text" 
            value={formData.expense_categories.join(', ')}
            onChange={(e) => setFormData({...formData, expense_categories: e.target.value.split(',').map(s => s.trim())})}
            className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue" 
          />
          <p className="text-xs text-ios-text-muted mt-1">Separadas por coma</p>
        </div>
      </div>
    </div>
  );
}
