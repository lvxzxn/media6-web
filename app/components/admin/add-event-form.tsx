import React, { Dispatch, SetStateAction } from 'react';
import { motion } from 'framer-motion';
import { Plus, AlertTriangle, Save } from 'lucide-react';
import { ShowEvent } from '@/app/types/event';

interface EventFormProps {
    newEvent: Partial<ShowEvent>;
    setNewEvent: Dispatch<SetStateAction<Partial<ShowEvent>>>;
    handleAddEvent: () => Promise<void>;
    isSubmitting: boolean;
    submissionError: string | null;
}

export const EventForm: React.FC<EventFormProps> = ({
    newEvent,
    setNewEvent,
    handleAddEvent,
    isSubmitting,
    submissionError
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setNewEvent(prev => ({ ...prev, [name]: value }));
    };
    return (
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-[#1a1a1a] p-6 border border-neutral-700 mb-8 shadow-[0_0_20px_rgba(0,0,0,0.5)] relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 p-2 opacity-10"><Plus size={100} /></div>

            <h4 className="text-[#f1c40f] font-mono mb-6 text-sm uppercase font-bold tracking-wider border-b border-white/10 pb-2">
                Nova Entrada de Turnê
            </h4>
            
            {submissionError && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mb-6 text-red-400 text-xs font-mono uppercase bg-red-900/20 p-3 border border-red-900 flex items-center gap-2"
                >
                    <AlertTriangle size={14} /> {submissionError}
                </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                <input 
                    type="text" 
                    name="title"
                    placeholder="TÍTULO DO SHOW *" 
                    value={newEvent.title || ''}
                    onChange={handleChange}
                    className="bg-black border border-neutral-700 text-white p-4 font-mono focus:border-[#f1c40f] outline-none transition-colors placeholder-neutral-600" 
                />
                <input 
                    type="datetime-local" 
                    name="date"
                    value={newEvent.date || ''}
                    onChange={handleChange}
                    className="bg-black border border-neutral-700 text-white p-4 font-mono focus:border-[#f1c40f] outline-none [color-scheme:dark] transition-colors" 
                />
                <input 
                    type="text" 
                    name="location"
                    placeholder="LOCALIZAÇÃO *" 
                    value={newEvent.location || ''}
                    onChange={handleChange}
                    className="bg-black border border-neutral-700 text-white p-4 font-mono focus:border-[#f1c40f] outline-none md:col-span-2 transition-colors placeholder-neutral-600" 
                />
                <textarea 
                    name="description"
                    placeholder="DESCRIÇÃO (Opcional)" 
                    value={newEvent.description || ''}
                    onChange={handleChange}
                    rows={3}
                    className="bg-black border border-neutral-700 text-white p-4 font-mono focus:border-[#f1c40f] outline-none md:col-span-2 transition-colors resize-none placeholder-neutral-600" 
                />
            </div>
            <div className="mt-6 flex justify-end">
                <button 
                    onClick={handleAddEvent} 
                    disabled={isSubmitting}
                    className="bg-[#f1c40f] text-black font-bold uppercase text-sm px-8 py-3 hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg"
                >
                    {isSubmitting ? (
                        <>
                            <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                            Salvando...
                        </>
                    ) : (
                        <>
                            <Save size={16} /> Salvar Evento
                        </>
                    )}
                </button>
            </div>
        </motion.div>
    );
};