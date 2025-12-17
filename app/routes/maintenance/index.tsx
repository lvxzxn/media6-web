import { X, Lock, Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from "framer-motion";

import { useAdmin } from "@/app/hooks/use-admin";
import { ASSETS } from "@/app/constants/constants";

const Maintenance: React.FC = () => {
    const { isAdmin } = useAdmin();
    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (isAdmin) {
            navigate('/management/dashboard', { replace: true });
        }
    }, [isAdmin, navigate]);

    const handleClose = () => {
        navigate('/');
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
            >
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 50, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-[#111] border border-neutral-700 p-8 w-full max-w-md relative shadow-2xl"
                >
                    <button
                        onClick={handleClose}
                        className="absolute top-2 right-2 text-neutral-500 hover:text-white transition-colors"
                        aria-label="Fechar Acesso Restrito"
                        disabled={isLoading}
                    >
                        <X />
                    </button>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="mb-10 relative"
                    >
                        <motion.div
                            animate={{ scale: [1, 1.03, 1] }}
                            transition={{
                                duration: 1.2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="px-8 mt-8"
                        >
                            <img
                                src={ASSETS.logo}
                                alt="Média 6 Logo"
                                className="w-full h-full object-contain"
                            />
                        </motion.div>
                    </motion.div>
                    <h3 className="font-oswald text-3xl text-white text-center mb-6 uppercase tracking-widest flex items-center justify-center">
                    EM MANUTENÇÃO TEMPORARIAMENTE
                    </h3>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default Maintenance;