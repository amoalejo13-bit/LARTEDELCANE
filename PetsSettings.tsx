import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Loader2, Save } from 'lucide-react';

export function AppearanceSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [formData, setFormData] = useState({
    theme: 'light',
    primary_color: 'bg-blue-500',
    font_size: 'normal',
    language: 'es'
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    const { data } = await supabase.from('appearance_settings').select('*').eq('id', 1).single();
    if (data) {
      setFormData({
        theme: data.theme || 'light',
        primary_color: data.primary_color || 'bg-blue-500',
        font_size: data.font_size || 'normal',
        language: data.language || 'es'
      });
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    const { error } = await supabase.from('appearance_settings').update({
      ...formData, updated_at: new Date().toISOString()
    }).eq('id', 1);
    
    if (!error) {
      setSuccessMsg('¡Cambios guardados!');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
    setSaving(false);
  };

  if (loading) return <div className="flex justify-center p-10"><Loader2 className="animate-spin text-ios-blue" size={32} /></div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-ios-text">Apariencia</h3>
        <button onClick={handleSave} disabled={saving} className="flex items-center bg-ios-blue text-white px-5 py-2.5 rounded-full font-semibold hover:opacity-90 transition-opacity">
          {saving ? <Loader2 size={18} className="animate-spin mr-2" /> : <Save size={18} className="mr-2" />}
          Guardar
        </button>
      </div>
      {successMsg && <div className="bg-ios-green/10 text-ios-green p-3 rounded-xl border border-ios-green/20 text-sm font-semibold">{successMsg}</div>}

      <div>
        <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-3">Tema Visual</label>
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => setFormData({...formData, theme: 'light'})}
            className={`flex flex-col items-center justify-center p-6 bg-white border-2 rounded-2xl shadow-sm ${formData.theme === 'light' ? 'border-ios-blue' : 'border-transparent'}`}
          >
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-2 shadow-inner text-2xl">☀️</div>
            <span className="font-bold text-gray-900">Tema Claro</span>
          </button>
          <button 
            onClick={() => setFormData({...formData, theme: 'dark'})}
            className={`flex flex-col items-center justify-center p-6 bg-gray-900 border-2 rounded-2xl shadow-sm ${formData.theme === 'dark' ? 'border-ios-blue' : 'border-transparent'}`}
          >
            <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center mb-2 shadow-inner text-2xl">🌙</div>
            <span className="font-bold text-white">Tema Oscuro</span>
          </button>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-3">Color Principal (Acento)</label>
        <div className="flex space-x-4">
          {['bg-blue-500', 'bg-emerald-500', 'bg-purple-500', 'bg-pink-500', 'bg-orange-500'].map((color, idx) => (
            <button 
              key={idx} 
              onClick={() => setFormData({...formData, primary_color: color})}
              className={`w-12 h-12 rounded-full ${color} ${formData.primary_color === color ? 'ring-4 ring-offset-2 ring-gray-400' : ''} shadow-md`}
            ></button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-3">Idioma</label>
        <select 
          value={formData.language} 
          onChange={(e) => setFormData({...formData, language: e.target.value})}
          className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue appearance-none"
        >
          <option value="es">Español</option>
          <option value="en">English</option>
        </select>
      </div>
      
      <div>
        <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-3">Tamaño de Letra</label>
        <input 
          type="range" min="1" max="3" 
          value={formData.font_size === 'small' ? 1 : formData.font_size === 'normal' ? 2 : 3} 
          onChange={(e) => setFormData({...formData, font_size: e.target.value === '1' ? 'small' : e.target.value === '2' ? 'normal' : 'large'})}
          className="w-full" 
        />
        <div className="flex justify-between text-xs text-ios-text-muted font-medium mt-2">
          <span>Pequeña</span>
          <span>Normal</span>
          <span>Grande</span>
        </div>
      </div>
    </div>
  );
}
