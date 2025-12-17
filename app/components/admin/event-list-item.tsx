import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, MapPin } from 'lucide-react';
import { ShowEvent } from '@/app/types/event';

interface EventListItemProps {
    event: ShowEvent;
    index: number;
    onDelete: (id: string) => Promise<void>;
    formatDate: (dateString: string) => string;
}

export const EventListItem: React.FC<EventListItemProps> = ({ event, index, onDelete, formatDate }) => (
    <motion.div
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        key={event.id}
        className="bg-[#0f0f0f] p-4 flex flex-col md:flex-row items-start md:items-center gap-4 border border-neutral-800 hover:border-[#f1c40f] transition-all group relative overflow-hidden"
    >
        <div className="absolute top-0 left-0 w-1 h-full bg-[#333] group-hover:bg-[#f1c40f] transition-colors"></div>

        <div className="font-mono text-neutral-700 text-xl font-bold group-hover:text-[#f1c40f] transition-colors pl-2">
            {String(index + 1).padStart(2, '0')}
        </div>

        <div className="flex-1 w-full">
            <div className="flex flex-col md:flex-row md:items-baseline gap-2">
                <h4 className="text-white text-lg font-bold uppercase tracking-wide truncate max-w-md">{event.title}</h4>
                <span className="text-neutral-500 font-mono text-xs group-hover:text-white transition-colors">
                    {formatDate(event.date)}
                </span>
            </div>
            <div className="flex items-center gap-2 text-neutral-500 text-xs font-mono uppercase mt-1">
                <MapPin size={10} /> {event.location}
            </div>
            {event.description && (
                <p className="text-neutral-600 text-sm mt-2 line-clamp-1">{event.description}</p>
            )}
        </div>

        <div className="flex justify-end w-full md:w-auto mt-2 md:mt-0">
            <button
                onClick={() => onDelete(event.id)}
                className="w-10 h-10 flex items-center justify-center bg-neutral-900 text-neutral-500 hover:bg-red-900/20 hover:text-red-500 transition-colors rounded-sm border border-neutral-800 hover:border-red-900"
                title="Remover Evento"
            >
                <Trash2 size={16} />
            </button>
        </div>
    </motion.div>
);