import { X, Lock, Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from "framer-motion";

import { useAdmin } from "@/app/hooks/use-admin";
import { ASSETS } from "@/app/constants/constants";

const Management: React.FC = () => {
    const { isAdmin, login, logout } = useAdmin();
    const navigate = useNavigate();

    const [passwordInput, setPasswordInput] = useState("");
    const [loginError, setLoginError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (isAdmin) {
            navigate('/management/dashboard', { replace: true });
        }
    }, [isAdmin, navigate]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        if (isLoading) return;

        setIsLoading(true);
        setLoginError(false);

        const login_request = await login(passwordInput);

        if (!login_request) {
            setLoginError(true);
            setIsLoading(false);
            setPasswordInput("");
            return;
        }

        setIsLoading(false);
        navigate('/management/dashboard');
    };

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
                    <h3 className="font-oswald text-2xl text-white text-center mb-6 uppercase tracking-widest flex items-center justify-center gap-2">
                        <Lock size={20} className="text-neutral-500" /> Acesso Restrito
                    </h3>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <input
                            type="password"
                            value={passwordInput}
                            onChange={(e) => setPasswordInput(e.target.value)}
                            className={`w-full bg-black border p-3 text-white font-bold text-center text-xl outline-none transition-colors 
                                ${loginError ? 'border-red-600 focus:border-red-600' : 'border-neutral-700 focus:border-white'}`}
                            placeholder="Senha"
                            aria-required="true"
                            disabled={isLoading}
                        />
                        <AnimatePresence>
                            {loginError && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="bg-red-900/20 border border-red-800 p-2"
                                >
                                    <p
                                        className="text-red-400 text-xs font-bold text-center uppercase flex items-center justify-center gap-2"
                                        aria-live="assertive"
                                    >
                                        <Lock size={14} /> Acesso Negado: Senha Inválida
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            type="submit"
                            className="w-full bg-white text-black font-bold py-3 font-oswald uppercase hover:bg-[#f1c40f] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    VERIFICANDO...
                                </>
                            ) : (
                                'ENTRAR'
                            )}
                        </button>
                    </form>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default Management;