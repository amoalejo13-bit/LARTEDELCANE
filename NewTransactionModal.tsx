import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Search, Phone, Calendar as CalendarIcon, ChevronRight, User } from 'lucide-react';
import { mockClients, mockPets, mockAppointments } from '../data';
import { NewClientModal } from '../components/NewClientModal';
import { ClientProfileModal } from '../components/ClientProfileModal';
import { Client } from '../types';

export default function Clients() {
  const [isNewClientModalOpen, setIsNewClientModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [triggerRender, setTriggerRender] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Local state for clients to allow updates in UI
  const [clients, setClients] = useState<Client[]>(mockClients);

  const handleSuccess = () => {
    setClients([...mockClients]); // Refresh from mock array
    setTriggerRender(prev => prev + 1);
  };

  const handleUpdateClient = (updatedClient: Client) => {
    // Update local state
    setClients(clients.map(c => c.id === updatedClient.id ? updatedClient : c));
    
    // Update mock data array so changes persist across navigations
    const index = mockClients.findIndex(c => c.id === updatedClient.id);
    if (index !== -1) {
      mockClients[index] = updatedClient;
    }
    
    // Update selected client
    setSelectedClient(updatedClient);
  };

  const openProfile = (client: Client) => {
    setSelectedClient(client);
    setIsProfileModalOpen(true);
  };

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.phone.includes(searchQuery)
  );

  const getLastServiceDate = (clientId: string) => {
    const clientAppointments = mockAppointments.filter(a => a.clientId === clientId && a.status === 'Finalizada');
    if (clientAppointments.length === 0) return 'Sin servicios previos';
    
    // Sort by date descending
    clientAppointments.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const lastDate = new Date(clientAppointments[0].date);
    return `Último servicio: ${lastDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="pb-24 pt-8 px-4 md:px-8 max-w-6xl mx-auto h-full"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-ios-text">Clientes</h1>
        <button 
          onClick={() => setIsNewClientModalOpen(true)}
          className="w-10 h-10 rounded-full bg-ios-text text-white flex items-center justify-center shadow-sm"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={20} className="text-ios-text-muted" />
        </div>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar cliente o mascota..." 
          className="w-full bg-ios-card border border-ios-border/50 text-ios-text text-base rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-ios-blue/50 focus:ring-2 focus:ring-ios-blue/20 transition-all shadow-sm"
        />
      </div>

      {/* Clients List */}
      <div className="space-y-4">
        {filteredClients.map(client => {
          const clientPets = mockPets.filter(p => p.clientId === client.id);
          const lastServiceText = getLastServiceDate(client.id);
          
          return (
            <div key={client.id} className="bg-ios-card rounded-3xl p-5 shadow-sm border border-ios-border/50">
              <div 
                className="flex justify-between items-start mb-4 border-b border-ios-border/50 pb-4 cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => openProfile(client)}
              >
                <div>
                  <h3 className="font-bold text-lg text-ios-text mb-1">{client.name}</h3>
                  <div className="flex items-center text-sm text-ios-text-muted space-x-4">
                    <span className="flex items-center">
                      <Phone size={14} className="mr-1" />
                      {client.phone}
                    </span>
                  </div>
                </div>
                <button className="text-ios-text-muted hover:text-ios-blue transition-colors bg-ios-bg p-2 rounded-full">
                  <ChevronRight size={20} />
                </button>
              </div>
              
              {/* Pets for this client */}
              <div className="space-y-3">
                {clientPets.map(pet => (
                  <div key={pet.id} className="flex items-center justify-between group cursor-pointer hover:bg-ios-bg p-2 rounded-2xl transition-colors -mx-2">
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-2xl overflow-hidden bg-ios-bg mr-3 flex items-center justify-center text-xl shadow-sm border border-ios-border/30">
                        {pet.photoUrl ? (
                           <img src={pet.photoUrl} alt={pet.name} className="w-full h-full object-cover" />
                        ) : (
                           <span>🐾</span>
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-ios-text text-base">{pet.name}</p>
                        <p className="text-xs text-ios-text-muted font-medium">{pet.breed}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-xs text-ios-text-muted justify-end">
                        <CalendarIcon size={12} className="mr-1" />
                        {lastServiceText}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        {filteredClients.length === 0 && (
          <div className="text-center py-12 bg-ios-card/50 rounded-3xl border border-ios-border/50 border-dashed">
            <User size={48} className="mx-auto text-ios-text-muted mb-4 opacity-50" />
            <p className="text-ios-text-muted font-medium">No se encontraron clientes</p>
          </div>
        )}
      </div>

      <NewClientModal
        isOpen={isNewClientModalOpen}
        onClose={() => setIsNewClientModalOpen(false)}
        onSuccess={handleSuccess}
      />
      
      <ClientProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        client={selectedClient}
        onUpdateClient={handleUpdateClient}
      />
    </motion.div>
  );
}
