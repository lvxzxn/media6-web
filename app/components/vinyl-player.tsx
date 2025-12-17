import React from 'react';
import { motion } from 'framer-motion';

interface VinylPlayerProps {
    isPlaying: boolean;
}

const VinylPlayer: React.FC<VinylPlayerProps> = ({ isPlaying }) => {
    return (
        <div className="xl:col-span-1
        flex
        justify-center
        w-full
        max-w-sm
        xl:max-w-none
        mx-auto">
            <motion.div
                className="relative w-full aspect-square flex-shrink-0"
                animate={isPlaying ? { scale: [1, 1.01, 1] } : { scale: 1 }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
            >
                <div
                    className={`w-full h-full rounded-full bg-[#101010] shadow-[0_10px_60px_rgba(0,0,0,0.8)] border-4 border-[#222] flex items-center justify-center overflow-hidden relative z-10 ${isPlaying ? 'spin-slow' : ''} transition-all duration-1000`}
                >
                    <div className="absolute inset-0 bg-[repeating-radial-gradient(#181818_0,#181818_2px,#050505_4px)] opacity-80 pointer-events-none"></div>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-full pointer-events-none z-20"></div>

                    <div className="w-[33%] h-[33%] rounded-full bg-black border-4 border-[#b91c1c] overflow-hidden relative z-30 flex items-center justify-center">
                        <img
                            src="/logo.png"
                            className="w-full h-full object-cover opacity-80"
                            alt="Vinyl Label"
                        />
                        {isPlaying && (
                            <div className="absolute inset-0 flex items-center justify-center gap-[2px] md:gap-1 bg-black/50">
                                {[...Array(5)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="w-[3px] md:w-1 bg-[#b91c1c] rounded-sm"
                                        animate={{ height: [5, 25, 5] }}
                                        transition={{
                                            duration: 0.4,
                                            repeat: Infinity,
                                            delay: i * 0.1,
                                            repeatType: "reverse"
                                        }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                {isPlaying && (
                    <>
                        {[...Array(3)].map((_, i) => (
                            <motion.div
                                key={`wave-${i}`}
                                className="absolute inset-0 rounded-full border border-[#b91c1c]/30"
                                initial={{ scale: 1, opacity: 1 }}
                                animate={{ scale: 1.5 + (i * 0.1), opacity: 0 }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    delay: i * 0.5,
                                    ease: "easeOut"
                                }}
                            />
                        ))}
                    </>
                )}
                <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[105%] h-[105%] bg-[#b91c1c] blur-[120px] rounded-full -z-10 transition-all duration-1000 ${isPlaying ? 'opacity-40 scale-110' : 'opacity-5 scale-100'}`}></div>
            </motion.div>
        </div>
    );
};

export default VinylPlayer;