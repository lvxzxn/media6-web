import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useEvents } from '@/app/hooks/use-events';
import { useAdmin } from '@/app/hooks/use-admin';

import { AdminDashboard } from '@/app/components/admin/dashboard';
import DeleteEventModal from '@/app/components/admin/delete-event-modal';

import { ShowEvent } from '@/app/types/event';
import { X, Lock } from 'lucide-react';
import { createEventSchema } from '@/app/schemas/event.schema';

const defaultNewEventState = { title: '', location: '', date: '', description: '' };

export const ManagementDashboardPage: React.FC = () => {
    const { isAdmin, checked, logout } = useAdmin();
    const { events, isLoading, error, createEvent, deleteEvent } = useEvents();

    const [newEvent, setNewEvent] = useState<Partial<ShowEvent>>(defaultNewEventState);
    const [isAdding, setIsAdding] = useState(false);
    const [submissionError, setSubmissionError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [eventToDelete, setEventToDelete] = useState<ShowEvent | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    const navigate = useNavigate();

    const handleRedirect = () => {
        navigate('/');
    };

    const handleAddEvent = async () => {
        setSubmissionError(null);

        const parsed = createEventSchema.safeParse(newEvent as unknown);

        if (!parsed.success) {
            setSubmissionError(parsed.error.issues[0]?.message);
            return;
        }

        setIsSubmitting(true);

        const result = await createEvent(parsed.data);

        if (result.success) {
            setNewEvent(defaultNewEventState);
            setIsAdding(false);
        } else {
            setSubmissionError(result.errorMessage || 'Erro ao salvar evento.');
        }

        setIsSubmitting(false);
    };

    const handleConfirmDelete = async (id: string) => {
        const event = events.find(e => e.id === id);
        if (event) {
            setEventToDelete(event);
            setDeleteError(null);
        }
    };

    const handleDelete = async (id: string) => {
        if (!eventToDelete) return;

        setIsDeleting(true);
        setDeleteError(null);

        const result = await deleteEvent(id);

        if (result.success) {
            setEventToDelete(null);
        } else {
            setDeleteError(result.errorMessage || "Erro desconhecido ao deletar.");
        }
        setIsDeleting(false);
    };

    const handleCloseModal = () => {
        setEventToDelete(null);
        setDeleteError(null);
    };

    if (!checked) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-[#f1c40f] border-t-transparent rounded-full animate-spin mr-3"></div>
                Verificando Autenticação...
            </div>
        );
    }

    if (!isAdmin) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center font-oswald text-center">
                <Lock size={64} className="text-red-600 mb-4 opacity-70" />
                <h2 className="text-4xl text-red-500 uppercase font-bold tracking-widest">Acesso Negado</h2>
                <p className="text-neutral-500 mt-2 font-mono text-sm">Usuário não autenticado como administrador.</p>
                <button
                    onClick={handleRedirect}
                    className="mt-6 text-[#f1c40f] underline uppercase hover:text-white transition-colors"
                >
                    Voltar para a página principal
                </button>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-[#f1c40f] border-t-transparent rounded-full animate-spin mr-3"></div>
                Carregando Agenda...
            </div>
        );
    }

    return (
        <>
            {eventToDelete && (
                <DeleteEventModal
                    event={eventToDelete}
                    onClose={handleCloseModal}
                    onConfirm={handleDelete}
                    isDeleting={isDeleting}
                />
            )}
            <AdminDashboard
                events={events}
                newEvent={newEvent}
                setNewEvent={setNewEvent}
                isAdding={isAdding}
                setIsAdding={setIsAdding}
                handleAddEvent={handleAddEvent}
                submissionError={submissionError}
                isSubmitting={isSubmitting}
                isLoadingEvents={isLoading}
                error={error}
                onLogout={logout}
                onDelete={handleConfirmDelete}
            />
            {deleteError && (
                <div className="fixed bottom-4 right-4 bg-red-900/80 border border-red-700 p-3 text-red-200 text-sm font-mono z-50">
                    Erro de Exclusão: {deleteError}
                </div>
            )}
        </>
    );
};

export default ManagementDashboardPage;