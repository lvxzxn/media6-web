import { motion } from "framer-motion";
import React from "react";

interface AnimatedLogoProps {
    isPlaying: boolean;
    logoSrc: string;
}

const AnimatedRockLogo: React.FC<AnimatedLogoProps> = ({ isPlaying, logoSrc }) => {
    const containerAnimation = isPlaying
        ? {
            scale: [1, 1.01, 1],
            rotate: [0, 1, 0, -1, 0]
        }
        : { scale: 1, rotate: 0 };


    const vinylRotation = {
        rotate: isPlaying ? 360 : 0,
    };

    const vinylTransition = {
        duration: 5,
        repeat: isPlaying ? Infinity : 0,
        ease: "linear" as const,
    };

    const glowPulse = {
        scale: [1, 1.05, 1],
        opacity: [0.3, 0.6, 0.3],
    };

    return (
        <motion.div
            className={`relative w-64 h-64 md:w-80 md:h-80 flex-shrink-0`}
            animate={containerAnimation}
        >
            <motion.div
                className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-red-700/50 blur-3xl rounded-full -z-10`}
                animate={isPlaying ? glowPulse : { opacity: 0, scale: 0.9 }}
            />
            <motion.div
                className="w-full h-full rounded-full bg-black border-4 border-red-800 shadow-xl shadow-red-900/50 flex items-center justify-center overflow-hidden relative z-10"
                animate={vinylRotation}
                transition={vinylTransition}
            >
                <div className="absolute inset-0 bg-[repeating-radial-gradient(#151515_0,#151515_1px,#000000_2px)] opacity-80 pointer-events-none"></div>
                <div className="w-3/3 h-1/3 rounded-full bg-[#080808] border-4 border-red-600 overflow-hidden relative z-20 flex items-center justify-center shadow-inner shadow-black/80 my-">
                    <img
                        src={logoSrc}
                        alt="Logo"
                        className={`w-full h-full object-contain p-1 ${isPlaying ? 'filter contrast-150 saturate-150' : ''} transition-all duration-300`}
                    />
                    {isPlaying && (
                        <motion.div
                            className="absolute inset-0 rounded-full border border-white/40"
                            animate={{ opacity: [0.4, 1, 0] }}
                            transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
                        />
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
};

export {
    AnimatedRockLogo,
};