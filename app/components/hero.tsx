import React from 'react';
import { motion } from "framer-motion";
import { ASSETS } from "@/app/constants/constants";

interface HeroSectionProps {
    scrollToSection: (id: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ scrollToSection }) => {
    return (
        <section
            id="inicio"
            className="relative h-screen flex items-center justify-center overflow-hidden bg-black"
        >
            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
                <div className="absolute inset-0 bg-black/40 z-10"></div>
                <motion.div
                    className="w-full h-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 2 }}
                >
                    <img
                        src={ASSETS.groupPhoto}
                        alt="Média 6 Band"
                        className="w-full h-full object-cover mask-radial-faded ken-burns grayscale contrast-125 opacity-70"
                    />
                </motion.div>
            </div>
            <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
                <div
                    className="spotlight-ray"
                    style={{
                        animation: "pulse 15s infinite ease-in-out",
                        transform: "rotate(15deg)",
                        left: "40%",
                    }}
                ></div>
                <div
                    className="spotlight-ray"
                    style={{
                        animation: "pulse 20s infinite ease-in-out reverse",
                        transform: "rotate(-15deg)",
                        left: "60%",
                    }}
                ></div>
            </div>
            <div className="fog-container">
                <div className="fog-img"></div>
                <div className="fog-img-2"></div>
            </div>
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full pointer-events-none z-10"
                    style={{
                        background: Math.random() > 0.5 ? "#f1c40f" : "#ff4444",
                        width: Math.random() * 3 + "px",
                        height: Math.random() * 3 + "px",
                        boxShadow: "0 0 5px rgba(255,100,0,0.5)",
                    }}
                    initial={{ y: "110vh", x: Math.random() * 100 + "vw", opacity: 0 }}
                    animate={{
                        y: "-20vh",
                        x: (Math.random() - 0.5) * 30 + "vw",
                        opacity: [0, 0.8, 0],
                    }}
                    transition={{
                        duration: Math.random() * 10 + 15,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 5,
                    }}
                />
            ))}
            
            <div className="relative z-20 text-center px-10 max-w-7xl w-full flex flex-col items-center justify-center h-full">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="mb-12 relative"
                >
                    <motion.div
                        animate={{ scale: [1, 1.03, 1] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                        className="px-8 mt-8 max-w-sm mx-auto"
                    >
                        <img
                            src={ASSETS.logo}
                            alt="Média 6 Logo"
                            className="w-full h-full object-contain mask-radial-faded ken-burns grayscale contrast-125 opacity-70" />
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="flex flex-col md:flex-row gap-8"
                >
                    <button
                        onClick={() => scrollToSection("agenda")}
                        className="btn bg-red-600 px-12 py-5 font-oswald font-bold text-2xl uppercase tracking-widest text-white transform hover:-translate-y-1 transition-transform shadow-[0_10px_30px_rgba(241,196,15,0.2)]"
                    >
                        Próximos Shows
                    </button>
                    <motion.button
                        onClick={() => scrollToSection("musicas")}
                        className="
                            px-8 py-3
                            font-oswald font-bold text-xl uppercase
                            tracking-widest
                            bg-transparent text-white border-2 border-white
                            transition-all duration-300 ease-in-out
                            transform hover:scale-[1.02]
                            hover:bg-white hover:text-black hover:border-black
                            shadow-none
                        "
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <span className="flex items-center justify-center gap-3">
                            OUVIR MÚSICAS
                        </span>
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;