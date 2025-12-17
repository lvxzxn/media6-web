// components/admin/EventList.tsx
import React from 'react';
import { Settings, AlertTriangle, Activity } from 'lucide-react';
import { ShowEvent } from '@/app/types/event';
import { EventListItem } from './event-list-item';
import { Dispatch, SetStateAction } from 'react';

interface EventListProps {
    events: ShowEvent[];
    onDelete: (id: string) => Promise<void>;
    isLoadingEvents: boolean;
    error: string | null;
    setIsAdding: Dispatch<SetStateAction<boolean>>;
    formatDate: (dateString: string) => string;
}

export const EventList: React.FC<EventListProps> = ({ 
    events, 
    onDelete, 
    isLoadingEvents, 
    error, 
    setIsAdding,
    formatDate
}) => (
    <div className="lg:col-span-3 bg-[#111] border border-neutral-800 p-6 min-h-[500px]">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-6">
            <h3 className="text-xl text-neutral-400 uppercase tracking-widest font-mono">Agenda de Shows</h3>
            <div className="flex items-center gap-2">
                <Settings size={18} className="text-neutral-600" />
            </div>
        </div>
        
        {error && (
            <div className="bg-red-900/20 border border-red-800 p-4 mb-6 text-red-500 font-mono text-sm uppercase flex items-center gap-2">
                <AlertTriangle size={16} /> Erro ao carregar dados: {error}
            </div>
        )}

        <div className="space-y-3">
            {isLoadingEvents && (
                <div className="flex flex-col items-center justify-center py-16 text-neutral-500 space-y-4">
                    <div className="w-8 h-8 border-4 border-[#f1c40f] border-t-transparent rounded-full animate-spin"></div>
                    <span className="font-mono text-sm uppercase tracking-widest">Carregando Agenda...</span>
                </div>
            )}

            {!isLoadingEvents && events.length > 0 && events.map((event, idx) => (
                <EventListItem 
                    key={event.id}
                    event={event}
                    index={idx}
                    onDelete={onDelete}
                    formatDate={formatDate}
                />
            ))}
            
            {!isLoadingEvents && !error && events.length === 0 && (
                <div className="text-center py-16 border-2 border-dashed border-neutral-800">
                    <div className="text-neutral-600 mb-2">
                        <Activity size={48} className="mx-auto opacity-20" />
                    </div>
                    <p className="text-neutral-500 font-mono uppercase tracking-widest text-sm">Nenhum show agendado.</p>
                    <button 
                        onClick={() => setIsAdding(true)} 
                        className="mt-4 text-[#f1c40f] underline underline-offset-4 font-oswald uppercase text-sm hover:text-white transition-colors"
                    >
                        Criar primeiro evento
                    </button>
                </div>
            )}
        </div>
    </div>
);