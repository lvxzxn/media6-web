import { ShowEvent } from "@/app/types/event";
import { AnimatePresence, motion } from "framer-motion";
import { X, AlertTriangle } from "lucide-react";

interface DeleteEventModalProps {
    event: ShowEvent;
    onClose: () => void;
    onConfirm: (id: string) => Promise<void>; 
    isDeleting: boolean;
}

const DeleteEventModal: React.FC<DeleteEventModalProps> = ({
    event,
    onClose,
    onConfirm,
    isDeleting
}) => {
    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 50, opacity: 0 }}
                    className="bg-[#1a1a1a] border border-red-900/50 max-w-md w-full p-8 shadow-2xl relative"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button onClick={onClose} className="absolute top-3 right-3 text-neutral-500 hover:text-white transition-colors">
                        <X size={20} />
                    </button>

                    <div className="flex items-center text-red-500 mb-4 border-b border-red-900/50 pb-3">
                        <AlertTriangle size={24} className="mr-3" />
                        <h3 className="text-xl font-bold uppercase tracking-widest">Confirmação</h3>
                    </div>

                    <p className="text-neutral-300 mb-6 font-mono text-sm">
                        Você tem certeza que deseja **DELETAR** permanentemente o evento:
                        <br />
                        <span className="text-white font-bold mt-1 block truncate">"{event.title}"</span>
                        <span className="text-neutral-500 text-xs"> (ID: {event.id})</span>
                    </p>

                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            onClick={onClose}
                            disabled={isDeleting}
                            className="bg-neutral-800 text-white font-bold py-2 px-4 uppercase text-xs hover:bg-neutral-700 transition-colors disabled:opacity-50"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={() => onConfirm(event.id)}
                            disabled={isDeleting}
                            className="bg-red-700 text-white font-bold py-2 px-4 uppercase text-xs hover:bg-red-600 transition-colors flex items-center gap-2 disabled:opacity-50"
                        >
                            {isDeleting ? (
                                <>
                                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                    Excluindo...
                                </>
                            ) : (
                                'Deletar'
                            )}
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default DeleteEventModal;