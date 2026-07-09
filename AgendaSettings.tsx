import React, { useState, useEffect } from 'react';
import { Building2, Save, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export function BusinessSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    whatsapp: '',
    email: '',
    address: '',
    city: '',
    website: '',
    social_facebook: '',
    social_instagram: '',
    schedule: '',
    description: ''
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('business_profile')
        .select('*')
        .eq('id', 1)
        .single();
        
      if (data) {
        setFormData({
          name: data.name || '',
          phone: data.phone || '',
          whatsapp: data.whatsapp || '',
          email: data.email || '',
          address: data.address || '',
          city: data.city || '',
          website: data.website || '',
          social_facebook: data.social_facebook || '',
          social_instagram: data.social_instagram || '',
          schedule: data.schedule || '',
          description: data.description || ''
        });
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    setSuccessMsg('');
    try {
      const { error } = await supabase
        .from('business_profile')
        .update({
          name: formData.name,
          phone: formData.phone,
          whatsapp: formData.whatsapp,
          email: formData.email,
          address: formData.address,
          city: formData.city,
          website: formData.website,
          social_facebook: formData.social_facebook,
          social_instagram: formData.social_instagram,
          schedule: formData.schedule,
          description: formData.description,
          updated_at: new Date().toISOString(),
        })
        .eq('id', 1);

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

  if (loading) {
    return <div className="flex justify-center p-10"><Loader2 className="animate-spin text-ios-blue" size={32} /></div>;
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-ios-text">Perfil del negocio</h3>
        <button 
          onClick={handleSave}
          disabled={saving}
          className="flex items-center bg-ios-blue text-white px-5 py-2.5 rounded-full font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {saving ? <Loader2 size={18} className="animate-spin mr-2" /> : <Save size={18} className="mr-2" />}
          Guardar Cambios
        </button>
      </div>

      {successMsg && (
        <div className="bg-ios-green/10 text-ios-green p-3 rounded-xl border border-ios-green/20 text-sm font-semibold">
          {successMsg}
        </div>
      )}

      <div className="flex flex-col items-center justify-center p-6 bg-ios-bg rounded-2xl border border-ios-border/50 border-dashed mb-6">
        <div className="w-24 h-24 bg-gray-200 rounded-full mb-3 flex items-center justify-center overflow-hidden">
          <Building2 size={32} className="text-gray-400" />
        </div>
        <button className="text-sm font-semibold text-ios-blue">Cambiar Logo</button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Nombre de la Empresa</label>
          <input name="name" value={formData.name} onChange={handleChange} type="text" className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Teléfono</label>
          <input name="phone" value={formData.phone} onChange={handleChange} type="text" className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">WhatsApp</label>
          <input name="whatsapp" value={formData.whatsapp} onChange={handleChange} type="text" className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Correo Electrónico</label>
          <input name="email" value={formData.email} onChange={handleChange} type="email" className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Dirección</label>
          <input name="address" value={formData.address} onChange={handleChange} type="text" className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Ciudad</label>
          <input name="city" value={formData.city} onChange={handleChange} type="text" className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Sitio Web</label>
          <input name="website" value={formData.website} onChange={handleChange} type="text" className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Redes Sociales</label>
          <input name="social_instagram" value={formData.social_instagram} onChange={handleChange} type="text" className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue mb-2" placeholder="Instagram (@usuario)" />
          <input name="social_facebook" value={formData.social_facebook} onChange={handleChange} type="text" className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue" placeholder="Facebook" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Horario de Atención</label>
          <input name="schedule" value={formData.schedule} onChange={handleChange} type="text" className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Descripción del Negocio</label>
          <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 text-ios-text focus:outline-none focus:border-ios-blue"></textarea>
        </div>
      </div>
    </div>
  );
}
