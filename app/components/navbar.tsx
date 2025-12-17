import React from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Calendar, Home, Headphones, User, Image, Mail } from "lucide-react";
import { ASSETS } from "@/app/constants/constants";

export const NAV_ITEMS = [
    { label: "Início", id: "inicio", icon: Home },
    { label: "Músicas", id: "musicas", icon: Headphones },
    { label: "Sobre", id: "sobre", icon: User },
    { label: "Agenda", id: "agenda", icon: Calendar },
    { label: "Galeria", id: "galeria", icon: Image },
    { label: "Contato", id: "contato", icon: Mail },
];

interface NavbarProps {
    scrolled: boolean;
    isMenuOpen: boolean;
    setIsMenuOpen: (isOpen: boolean) => void;
    scrollToSection: (id: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled, isMenuOpen, setIsMenuOpen, scrollToSection }) => {
    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
                scrolled ? "bg-black/95 backdrop-blur-md py-3 border-neutral-800" : "bg-transparent py-6 border-transparent"
            }`}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                <div
                    className="flex items-center gap-3 cursor-pointer group"
                    onClick={() => scrollToSection("inicio")}
                >
                    <img
                        src={ASSETS.logo}
                        alt="Logo"
                        className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-neutral-600 grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                    <div className="flex flex-col leading-none">
                        <span className="text-2xl font-oswald font-bold text-white tracking-tighter group-hover:text-red-600 transition-colors uppercase">
                            MÉDIA <span className="text-neutral-400">6</span>
                        </span>
                        <span className="text-[0.6rem] font-mono tracking-[0.3em] text-neutral-500 uppercase">
                            Rock Band
                        </span>
                    </div>
                </div>

                <div className="hidden lg:flex items-center gap-6 font-oswald tracking-widest uppercase text-sm">
                    {NAV_ITEMS.map((item) => (
                        <button
                            key={item.label}
                            onClick={() => scrollToSection(item.id)}
                            className="text-neutral-400 hover:text-white transition-colors relative group py-2 flex items-center gap-2"
                            aria-label={item.label}
                        >
                            <item.icon size={16} className="text-neutral-600 group-hover:text-white transition-colors" />
                            <span className="relative z-10">{item.label}</span>
                            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-red-600 group-hover:w-full transition-all duration-300"></span>
                        </button>
                    ))}
                    <button
                        onClick={() => scrollToSection("agenda")}
                        className="btn bg-red-600 text-white px-6 py-3 font-bold font-oswald shadow-lg flex items-center gap-2 transform hover:scale-105 transition-transform"
                    >
                        <Calendar size={18} />
                        AGENDA DE SHOWS
                    </button>
                </div>

                <button
                    className="lg:hidden text-white p-2 hover:bg-neutral-800 rounded-md transition-colors"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Menu"
                >
                    {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
                </button>
            </div>

            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center lg:hidden"
                    >
                        <div className="flex flex-col gap-6 w-full px-8">
                            {NAV_ITEMS.map((item) => (
                                <button
                                    key={item.label}
                                    onClick={() => {
                                        scrollToSection(item.id);
                                        setIsMenuOpen(false);
                                    }}
                                    className="text-neutral-400 hover:text-white transition-colors flex items-center gap-4 text-2xl font-oswald uppercase tracking-wider p-4 border-b border-neutral-900"
                                >
                                    <item.icon size={28} className="text-neutral-600" />
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;