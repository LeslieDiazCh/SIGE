import { useContext } from 'react';
import { ToastContext } from '../context/contextos';

export function useToast() {
  const contexto = useContext(ToastContext);
  if (!contexto) {
    throw new Error('useToast debe utilizarse dentro de ToastProvider');
  }
  return contexto;
}
