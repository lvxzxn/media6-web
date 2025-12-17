import React from 'react';
import { Power, Activity } from 'lucide-react';

interface DashboardHeaderProps {
    isLoadingEvents: boolean;
    onLogout: () => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ isLoadingEvents, onLogout }) => (
    <div className="bg-[#151515] border border-neutral-800 p-6 mb-8 flex justify-between items-end shadow-xl rounded-sm">
        <div>
            <div className="flex items-center gap-2 text-neutral-500 mb-1">
                <div className={`w-2 h-2 ${isLoadingEvents ? 'bg-yellow-500' : 'bg-green-500'} rounded-full animate-pulse`}></div>
                <span className="text-xs font-mono uppercase">Sistema Online {isLoadingEvents && '(Sincronizando...)'}</span>
            </div>
            <h1 className="text-4xl md:text-5xl text-white uppercase font-bold tracking-tight">
                Média 6 <span className="text-[#f1c40f]">Gestão</span>
            </h1>
        </div>
        <button 
            onClick={onLogout}
            className="bg-neutral-900 border border-neutral-700 text-neutral-400 px-4 py-2 hover:bg-white hover:text-black transition-colors uppercase text-sm font-mono flex items-center gap-2"
        >
            <Power size={14} /> Sair
        </button>
    </div>
);