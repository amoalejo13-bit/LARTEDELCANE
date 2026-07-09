import React, { useState, useRef } from 'react';
import { X, Plus, Trash2, Camera, User, Phone, MapPin, ImagePlus } from 'lucide-react';
import { Client, ClientNote } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ClientProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  client: Client | null;
  onUpdateClient: (updatedClient: Client) => void;
}

export function ClientProfileModal({ isOpen, onClose, client, onUpdateClient }: ClientProfileModalProps) {
  const [newNote, setNewNote] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen || !client) return null;

  const notes = client.notesList || [];
  const galleryImages = client.galleryImages || [];

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    
    const note: ClientNote = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      content: newNote.trim()
    };
    
    onUpdateClient({
      ...client,
      notesList: [note, ...notes]
    });
    
    setNewNote('');
    setIsAddingNote(false);
  };

  const handleDeleteNote = (noteId: string) => {
    onUpdateClient({
      ...client,
      notesList: notes.filter(n => n.id !== noteId)
    });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      onUpdateClient({
        ...client,
        coverPhotoUrl: imageUrl
      });
    }
  };

  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      onUpdateClient({
        ...client,
        galleryImages: [imageUrl, ...galleryImages]
      });
    }
  };

  const handleDeleteGalleryImage = (indexToRemove: number) => {
    onUpdateClient({
      ...client,
      galleryImages: galleryImages.filter((_, index) => index !== indexToRemove)
    });
  };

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
          className="relative bg-ios-card w-full sm:max-w-md rounded-t-[2rem] sm:rounded-3xl shadow-xl overflow-hidden flex flex-col h-[90vh] sm:h-[85vh] sm:max-h-[800px]"
        >
          {/* Header */}
          <div className="flex justify-between items-center p-5 sticky top-0 z-10 bg-ios-card border-b border-ios-border/50">
            <h2 className="text-xl font-bold text-ios-text">Perfil del Cliente</h2>
            <button onClick={onClose} className="p-2 bg-ios-bg rounded-full text-ios-text-muted hover:text-ios-text transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="overflow-y-auto pb-safe">
            {/* Cover Photo */}
            <div className="relative h-48 bg-ios-bg">
              {client.coverPhotoUrl ? (
                <img src={client.coverPhotoUrl} alt="Cover" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-ios-text-muted">
                  <User size={48} className="opacity-20 mb-2" />
                  <span className="text-sm font-medium opacity-50">Sin foto de portada</span>
                </div>
              )}
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-4 right-4 bg-ios-card/90 backdrop-blur p-3 rounded-full text-ios-text shadow-sm hover:bg-ios-card transition-colors"
              >
                <Camera size={20} />
              </button>
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handlePhotoUpload}
                accept="image/*"
                className="hidden"
              />
            </div>

            <div className="p-5">
              {/* Personal Info */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-ios-text mb-4">{client.name}</h3>
                
                <div className="space-y-3">
                  <div className="flex items-center text-ios-text-muted">
                    <div className="w-10 h-10 rounded-xl bg-ios-bg flex items-center justify-center mr-3">
                      <Phone size={18} className="text-ios-blue" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider mb-0.5">Teléfono / WhatsApp</p>
                      <p className="text-sm font-medium text-ios-text">{client.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-ios-text-muted">
                    <div className="w-10 h-10 rounded-xl bg-ios-bg flex items-center justify-center mr-3">
                      <MapPin size={18} className="text-ios-blue" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider mb-0.5">Dirección</p>
                      <p className="text-sm font-medium text-ios-text">{client.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes & Gallery Section */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-lg font-bold text-ios-text">Notas e Imágenes</h4>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => setIsAddingNote(true)}
                      className="flex items-center justify-center w-8 h-8 rounded-full text-ios-blue bg-ios-blue/10 hover:bg-ios-blue/20 transition-colors"
                      title="Nueva Nota"
                    >
                      <Plus size={18} />
                    </button>
                    <button 
                      onClick={() => galleryInputRef.current?.click()}
                      className="flex items-center justify-center w-8 h-8 rounded-full text-ios-blue bg-ios-blue/10 hover:bg-ios-blue/20 transition-colors"
                      title="Subir Imagen"
                    >
                      <ImagePlus size={18} />
                    </button>
                    <input 
                      type="file" 
                      ref={galleryInputRef}
                      onChange={handleGalleryUpload}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>
                </div>

                {isAddingNote && (
                  <div className="mb-4 bg-ios-bg p-4 rounded-2xl border border-ios-border/50">
                    <textarea 
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="Escribe una nota..."
                      className="w-full bg-transparent border-none focus:outline-none resize-none text-sm text-ios-text mb-3"
                      rows={3}
                      autoFocus
                    />
                    <div className="flex justify-end space-x-2">
                      <button 
                        onClick={() => {
                          setIsAddingNote(false);
                          setNewNote('');
                        }}
                        className="px-4 py-2 text-sm font-semibold text-ios-text-muted hover:text-ios-text"
                      >
                        Cancelar
                      </button>
                      <button 
                        onClick={handleAddNote}
                        disabled={!newNote.trim()}
                        className="px-4 py-2 text-sm font-semibold bg-ios-blue text-white rounded-full disabled:opacity-50"
                      >
                        Guardar
                      </button>
                    </div>
                  </div>
                )}

                {/* Gallery Preview */}
                {galleryImages.length > 0 && (
                  <div className="mb-4">
                    <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
                      {galleryImages.map((imgUrl, idx) => (
                        <div key={idx} className="relative flex-shrink-0 w-28 h-28 rounded-2xl overflow-hidden bg-ios-bg border border-ios-border/50 group shadow-sm">
                          <img src={imgUrl} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                          <button 
                            onClick={() => handleDeleteGalleryImage(idx)}
                            className="absolute top-1.5 right-1.5 bg-black/40 backdrop-blur-sm p-1.5 rounded-full text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity hover:bg-ios-red/90"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  {notes.length > 0 ? (
                    notes.map(note => (
                      <div key={note.id} className="bg-ios-bg p-4 rounded-2xl group relative shadow-sm border border-ios-border/50">
                        <p className="text-xs text-ios-text-muted font-semibold tracking-wide mb-1">
                          {new Date(note.date).toLocaleDateString('es-ES', { 
                            day: 'numeric', month: 'short', year: 'numeric', 
                            hour: '2-digit', minute: '2-digit' 
                          })}
                        </p>
                        <p className="text-sm text-ios-text whitespace-pre-wrap">{note.content}</p>
                        <button 
                          onClick={() => handleDeleteNote(note.id)}
                          className="absolute top-2 right-2 text-ios-text-muted hover:text-ios-red transition-colors opacity-100 sm:opacity-0 sm:group-hover:opacity-100 p-2 rounded-full hover:bg-ios-card"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-ios-text-muted text-center py-6 bg-ios-card border border-ios-border/50 border-dashed rounded-2xl">
                      No hay notas para este cliente
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
