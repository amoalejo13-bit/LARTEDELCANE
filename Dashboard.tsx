import { Appointment, Client, Pet, Transaction, Supplier } from './types';

export const mockClients: Client[] = [
  { id: 'c1', name: 'Ana Sofía Garza', phone: '555-0101', whatsapp: '555-0101', address: 'Colonia Roma, CDMX', notes: 'Cliente VIP' },
  { id: 'c2', name: 'Carlos Mendoza', phone: '555-0102', whatsapp: '555-0102', address: 'Polanco, CDMX', notes: 'Prefiere horarios por la mañana' },
];

export const mockPets: Pet[] = [
  { id: 'p1', clientId: 'c1', name: 'Luna', breed: 'Pomerania', species: 'Perro', sex: 'Hembra', age: '2 años', notes: 'Piel sensible, usar champú especial', photoUrl: 'https://images.unsplash.com/photo-1605639744473-1996504a9193?w=400&q=80' },
  { id: 'p2', clientId: 'c2', name: 'Max', breed: 'Golden Retriever', species: 'Perro', sex: 'Macho', age: '4 años', notes: 'Muy amigable, le gusta el agua', photoUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80' },
];

const today = new Date().toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

export const mockAppointments: Appointment[] = [
  { id: 'a1', clientId: 'c1', petId: 'p1', service: 'Baño y Corte Estilo Osito', date: today, time: '09:00', duration: 90, status: 'Confirmada', notes: 'Corte a tijera', price: 650 },
  { id: 'a2', clientId: 'c2', petId: 'p2', service: 'Baño SPA y Deslanado', date: today, time: '11:00', duration: 120, status: 'En proceso', notes: 'Secado sin calor excesivo', price: 800 },
  { id: 'a3', clientId: 'c1', petId: 'p1', service: 'Corte de Uñas', date: today, time: '14:00', duration: 30, status: 'Pendiente', notes: '', price: 150 },
  { id: 'a4', clientId: 'c1', petId: 'p1', service: 'Baño Básico', date: yesterday, time: '10:00', duration: 60, status: 'Finalizada', notes: '', price: 350 },
];

export const mockSuppliers: Supplier[] = [
  { id: 's1', name: 'Distribuidora Canina S.A.', address: 'Av. Industrial 456', serviceType: 'Alimentos y Shampoos', notes: 'Entrega los martes' },
  { id: 's2', name: 'Mantenimiento Clima Perfect', address: 'Calle 10 #12', serviceType: 'Mantenimiento de A/C', notes: '' },
];

export const mockTransactions: Transaction[] = [
  { id: 't1', date: today, type: 'Ingreso', category: 'Servicios', amount: 800, method: 'Tarjeta', notes: 'Baño SPA Max', clientId: 'c2' },
  { id: 't2', date: today, type: 'Egreso', category: 'Insumos', amount: 350, method: 'Efectivo', notes: 'Compra de champú hipoalergénico', supplierId: 's1' },
  { id: 't3', date: today, type: 'Ingreso', category: 'Servicios', amount: 650, method: 'Transferencia', notes: 'Corte Luna', clientId: 'c1' },
];
