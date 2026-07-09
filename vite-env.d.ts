import React from 'react';
import { Key, Shield, Users, ChevronRight } from 'lucide-react';

export function SecuritySettings() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-ios-text">Seguridad</h3>
      </div>
      <button className="w-full flex items-center justify-between p-4 bg-ios-bg rounded-2xl border border-ios-border/50 hover:bg-gray-100 transition-colors">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-ios-card rounded-full flex items-center justify-center mr-4 shadow-sm text-ios-text">
            <Key size={18} />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-ios-text">Cambiar Contraseña</h4>
            <p className="text-sm font-medium text-ios-text-muted">Actualiza tu clave de acceso</p>
          </div>
        </div>
        <ChevronRight size={20} className="text-ios-text-muted" />
      </button>

      <button className="w-full flex items-center justify-between p-4 bg-ios-bg rounded-2xl border border-ios-border/50 hover:bg-gray-100 transition-colors">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-ios-card rounded-full flex items-center justify-center mr-4 shadow-sm text-ios-text">
            <Shield size={18} />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-ios-text">Autenticación en Dos Pasos (2FA)</h4>
            <p className="text-sm font-medium text-ios-text-muted">Añade una capa extra de seguridad</p>
          </div>
        </div>
        <div className="text-xs font-bold bg-ios-text text-white px-2 py-1 rounded-md">Desactivado</div>
      </button>

      <div className="pt-6 mt-6 border-t border-ios-border/50 space-y-3">
        <button className="w-full py-4 text-ios-text font-bold bg-ios-bg border border-ios-border/50 rounded-2xl hover:bg-gray-100 transition-colors">
          Cerrar Sesión en todos los dispositivos
        </button>
        <button className="w-full py-4 text-ios-red font-bold bg-ios-red/10 rounded-2xl hover:bg-ios-red/20 transition-colors">
          Cerrar Sesión
        </button>
        <button className="w-full py-4 text-ios-red font-bold bg-transparent border border-ios-red rounded-2xl hover:bg-ios-red/10 transition-colors">
          Eliminar Cuenta
        </button>
      </div>
    </div>
  );
}
