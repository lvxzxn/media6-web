import React, { Dispatch, SetStateAction } from 'react';
import { ShowEvent } from '@/app/types/event';

import { Plus, X } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

import { DashboardHeader } from './header';
import { EventList } from './event-list';
import { EventForm } from './add-event-form';

const formatDate = (dateString: string): string => {
   try {
      const date = new Date(dateString);
      return date.toLocaleDateString('pt-BR', {
         year: 'numeric',
         month: 'short',
         day: 'numeric',
         hour: '2-digit',
         minute: '2-digit'
      }).replace(/\./g, '');
   } catch {
      return "Data Inválida";
   }
}

interface AdminDashboardProps {
   events: ShowEvent[];
   onLogout: () => void;

   newEvent: Partial<ShowEvent>;
   setNewEvent: Dispatch<SetStateAction<Partial<ShowEvent>>>;
   isAdding: boolean;
   setIsAdding: Dispatch<SetStateAction<boolean>>;

   handleAddEvent: () => Promise<void>;
   onDelete: (id: string) => Promise<void>;

   isLoadingEvents: boolean;
   isSubmitting: boolean;
   error: string | null;
   submissionError: string | null;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
   events,
   onLogout,
   newEvent,
   setNewEvent,
   isAdding,
   setIsAdding,
   handleAddEvent,
   onDelete,
   isLoadingEvents,
   isSubmitting,
   error,
   submissionError
}) => {
   return (
      <div className="min-h-screen bg-[#0a0a0a] text-white pt-10 px-4 pb-12 font-oswald relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
         <div className="max-w-7xl mx-auto relative z-10">
            <DashboardHeader isLoadingEvents={isLoadingEvents} onLogout={onLogout} />
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
               <div className="lg:col-span-1 space-y-4">
                  <div className="bg-[#111] p-4 border-l-2 border-white/20 hover:border-[#f1c40f] transition-colors group">
                     <div className="flex justify-between text-neutral-400 text-xs font-mono mb-1 uppercase group-hover:text-white">
                        <span>Total de Eventos</span>
                     </div>
                     <div className="text-2xl font-bold font-oswald">{events.length}</div>
                  </div>
                  <div className="mt-8">
                     <button
                        onClick={() => setIsAdding(!isAdding)}
                        disabled={isSubmitting}
                        className={`w-full font-bold py-4 uppercase tracking-widest transition-all flex items-center justify-center gap-2 disabled:opacity-50 ${isAdding
                              ? 'bg-neutral-800 text-white hover:bg-red-900/50'
                              : 'bg-white text-black hover:bg-[#f1c40f]'
                           }`}
                     >
                        {isAdding ? <X size={20} /> : <Plus size={20} />}
                        {isAdding ? 'Cancelar' : 'Adicionar Evento'}
                     </button>
                  </div>
               </div>
               <div className="lg:col-span-3">
                  <AnimatePresence>
                     {isAdding && (
                        <EventForm
                           newEvent={newEvent}
                           setNewEvent={setNewEvent}
                           handleAddEvent={handleAddEvent}
                           isSubmitting={isSubmitting}
                           submissionError={submissionError}
                        />
                     )}
                  </AnimatePresence>
                  <EventList
                     events={events}
                     onDelete={onDelete}
                     isLoadingEvents={isLoadingEvents}
                     error={error}
                     setIsAdding={setIsAdding}
                     formatDate={formatDate}
                  />
               </div>
            </div>
         </div>
      </div>
   );
};