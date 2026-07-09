import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Loader2, Plus, Edit2, Trash2, X } from 'lucide-react';

export function ServicesSettings() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    duration: '60 min',
    category: 'General',
    color: 'bg-blue-500',
    description: ''
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const { data } = await supabase.from('services').select('*').order('created_at', { ascending: true });
      if (data) setServices(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const deleteService = async (id: string) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este servicio?')) return;
    try {
      await supabase.from('services').delete().eq('id', id);
      setServices(services.filter(s => s.id !== id));
    } catch (e) {
      console.error(e);
      alert('Error al eliminar');
    }
  };

  const openModal = (service: any = null) => {
    if (service) {
      setEditingId(service.id);
      setFormData({
        name: service.name,
        price: service.price.toString(),
        duration: service.duration,
        category: service.category,
        color: service.color || 'bg-blue-500',
        description: service.description || ''
      });
    } else {
      setEditingId(null);
      setFormData({
        name: '',
        price: '',
        duration: '60 min',
        category: 'General',
        color: 'bg-blue-500',
        description: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: formData.name,
        price: Number(formData.price),
        duration: formData.duration,
        category: formData.category,
        color: formData.color,
        description: formData.description
      };

      if (editingId) {
        await supabase.from('services').update(payload).eq('id', editingId);
      } else {
        await supabase.from('services').insert([payload]);
      }
      await fetchServices();
      setIsModalOpen(false);
    } catch (error) {
      console.error(error);
      alert('Error al guardar el servicio');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center p-10"><Loader2 className="animate-spin text-ios-blue" size={32} /></div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-ios-text">Catálogo de Servicios</h3>
        <button onClick={() => openModal()} className="flex items-center text-sm font-semibold text-ios-blue bg-ios-blue/10 px-4 py-2 rounded-full hover:bg-ios-blue/20 transition-colors">
          <Plus size={16} className="mr-1" />
          Crear Servicio
        </button>
      </div>
      
      {services.length === 0 && (
        <div className="text-center text-ios-text-muted py-10 border border-dashed border-ios-border/50 rounded-2xl">
          No hay servicios configurados.
        </div>
      )}

      {services.map((service) => (
        <div key={service.id} className="flex items-center justify-between p-4 bg-ios-bg rounded-2xl border border-ios-border/50 hover:shadow-sm transition-shadow">
          <div className="flex items-center space-x-4">
            <div className={`w-4 h-12 rounded-full ${service.color || 'bg-gray-400'}`}></div>
            <div>
              <h4 className="font-bold text-ios-text">{service.name}</h4>
              <p className="text-sm font-medium text-ios-text-muted">{service.duration} • {service.category || 'General'}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-bold text-lg text-ios-text">${Number(service.price).toLocaleString()}</p>
            <div className="flex space-x-3 mt-1 justify-end">
              <button onClick={() => openModal(service)} className="text-ios-blue hover:opacity-80 transition-opacity">
                <Edit2 size={16} />
              </button>
              <button onClick={() => deleteService(service.id)} className="text-ios-red hover:opacity-80 transition-opacity">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      ))}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-ios-card w-full max-w-md rounded-3xl shadow-xl overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-ios-border/50">
              <h3 className="font-bold text-lg">{editingId ? 'Editar Servicio' : 'Nuevo Servicio'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 bg-ios-bg rounded-full text-ios-text-muted">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Nombre</label>
                <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} type="text" className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 focus:border-ios-blue focus:outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Precio</label>
                  <input required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} type="number" className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 focus:border-ios-blue focus:outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Duración</label>
                  <input required value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} type="text" placeholder="Ej: 60 min" className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 focus:border-ios-blue focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Categoría</label>
                <input value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} type="text" className="w-full bg-ios-bg border border-ios-border/50 rounded-xl px-4 py-3 focus:border-ios-blue focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ios-text-muted uppercase mb-1">Color Identificador</label>
                <div className="flex gap-2">
                  {['bg-blue-500', 'bg-emerald-500', 'bg-purple-500', 'bg-pink-500', 'bg-orange-500', 'bg-red-500', 'bg-gray-500'].map(c => (
                    <button type="button" key={c} onClick={() => setFormData({...formData, color: c})} className={`w-8 h-8 rounded-full ${c} ${formData.color === c ? 'ring-2 ring-offset-2 ring-gray-400' : ''}`} />
                  ))}
                </div>
              </div>
              <button type="submit" disabled={saving} className="w-full py-4 mt-2 bg-ios-blue text-white rounded-xl font-bold flex justify-center items-center">
                {saving ? <Loader2 className="animate-spin" size={20} /> : 'Guardar Servicio'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
