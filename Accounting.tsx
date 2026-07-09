import React from 'react';
import { AppointmentStatus, TransactionType } from '../types';

export function AppointmentStatusBadge({ status }: { status: AppointmentStatus }) {
  const getStyles = () => {
    switch (status) {
      case 'Confirmada': return 'bg-ios-green/15 text-ios-green';
      case 'Pendiente': return 'bg-ios-orange/15 text-ios-orange';
      case 'En proceso': return 'bg-ios-blue/15 text-ios-blue';
      case 'Finalizada': return 'bg-ios-text/10 text-ios-text';
      case 'Cancelada': return 'bg-ios-red/15 text-ios-red';
      default: return 'bg-gray-100 text-gray-500';
    }
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStyles()}`}>
      {status}
    </span>
  );
}

export function TransactionTypeBadge({ type }: { type: TransactionType }) {
  const isIncome = type === 'Ingreso';
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
      isIncome ? 'bg-ios-green/15 text-ios-green' : 'bg-ios-red/15 text-ios-red'
    }`}>
      {type}
    </span>
  );
}
