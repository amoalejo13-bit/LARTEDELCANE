import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Loader2, Save } from 'lucide-react';

export function NotificationSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [formData, setFormData] = useState({
    whatsapp_enabled: true,
    push_enabled: true,
    email_enabled: true,
    whatsapp_events: [] as string[]
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    const { data } = await supabase.from('notifications_settings').select('*').eq('id', 1).single();
    if (data) {
      setFormData({
        whatsapp_enabled: data.whatsapp_enabled,
        push_enabled: data.push_enabled,
        email_enabled: data.email_enabled,
        whatsapp_events: data.whatsapp_events || []
      });
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    const { error } = await supabase.from('notifications_settings').update({
      ...formData, updated_at: new Date().toISOString()
    }).eq('id', 1);
    
    if (!error) {
      setSuccessMsg('¡Cambios guardados!');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
    setSaving(false);
  };

  const toggleEvent = (event: string) => {
    setFormData(prev => ({
      ...prev,
      whatsapp_events: prev.whatsapp_events.includes(event)
        ? prev.whatsapp_events.filter(e => e !== event)
        : [...prev.whatsapp_events, event]
    }));
  };

  if (loading) return <div className="flex justify-center p-10"><Loader2 className="animate-spin text-ios-blue" size={32} /></div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-ios-text">Notificaciones</h3>
        <button onClick={handleSave} disabled={saving} className="flex items-center bg-ios-blue text-white px-5 py-2.5 rounded-full font-semibold hover:opacity-90 transition-opacity">
          {saving ? <Loader2 size={18} className="animate-spin mr-2" /> : <Save size={18} className="mr-2" />}
          Guardar
        </button>
      </div>
      {successMsg && <div className="bg-ios-green/10 text-ios-green p-3 rounded-xl border border-ios-green/20 text-sm font-semibold">{successMsg}</div>}

      <div className="space-y-4">
        {/* Main Toggles */}
        <div className="flex items-center justify-between p-4 bg-ios-bg rounded-2xl border border-ios-border/50">
          <div>
            <h4 className="font-bold text-ios-text">WhatsApp Automático</h4>
            <p className="text-sm font-medium text-ios-text-muted">Enviar mensajes a través de WhatsApp</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={formData.whatsapp_enabled} onChange={(e) => setFormData({...formData, whatsapp_enabled: e.target.checked})} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-ios-green"></div>
          </label>
        </div>

        {formData.whatsapp_enabled && (
          <div className="pl-6 space-y-3 border-l-2 border-ios-border/50 ml-4">
            {['Confirmación de cita', 'Recordatorio 24 horas antes', 'Recordatorio 2 horas antes', 'Cancelación', 'Reprogramación', 'Agradecimiento por la visita'].map(event => (
              <label key={event} className="flex items-center space-x-3 cursor-pointer">
                <input type="checkbox" checked={formData.whatsapp_events.includes(event)} onChange={() => toggleEvent(event)} className="w-5 h-5 rounded text-ios-blue" />
                <span className="text-sm font-medium text-ios-text">{event}</span>
              </label>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between p-4 bg-ios-bg rounded-2xl border border-ios-border/50">
          <div>
            <h4 className="font-bold text-ios-text">Notificaciones Push</h4>
            <p className="text-sm font-medium text-ios-text-muted">Recibir alertas en la aplicación web/móvil</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={formData.push_enabled} onChange={(e) => setFormData({...formData, push_enabled: e.target.checked})} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-ios-green"></div>
          </label>
        </div>

        <div className="flex items-center justify-between p-4 bg-ios-bg rounded-2xl border border-ios-border/50">
          <div>
            <h4 className="font-bold text-ios-text">Correos electrónicos</h4>
            <p className="text-sm font-medium text-ios-text-muted">Enviar confirmaciones y recibos por correo</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={formData.email_enabled} onChange={(e) => setFormData({...formData, email_enabled: e.target.checked})} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-ios-green"></div>
          </label>
        </div>
      </div>
    </div>
  );
}
