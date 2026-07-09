export type AppointmentStatus = 'Confirmada' | 'Pendiente' | 'En proceso' | 'Finalizada' | 'Cancelada';
export type TransactionType = 'Ingreso' | 'Egreso';
export type PaymentMethod = 'Efectivo' | 'Tarjeta' | 'Transferencia';

export interface ClientNote {
  id: string;
  date: string;
  content: string;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  whatsapp: string;
  address: string;
  notes: string;
  coverPhotoUrl?: string;
  notesList?: ClientNote[];
  galleryImages?: string[];
}

export interface Pet {
  id: string;
  clientId: string;
  name: string;
  breed: string;
  species: string;
  sex: 'Macho' | 'Hembra';
  age: string;
  photoUrl?: string;
  notes: string;
}

export interface Appointment {
  id: string;
  clientId: string;
  petId: string;
  service: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  duration: number; // in minutes
  status: AppointmentStatus;
  notes: string;
  price: number;
}

export interface Supplier {
  id: string;
  name: string;
  address: string;
  serviceType: string;
  notes: string;
}

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  type: TransactionType;
  category: string;
  amount: number;
  method: PaymentMethod;
  notes: string;
  clientId?: string;
  supplierId?: string;
  time?: string;
  status?: 'Completado' | 'Pendiente' | 'Anulado';
}
