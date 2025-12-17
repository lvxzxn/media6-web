import React, { ChangeEvent } from 'react';
import { SkipBack, SkipForward, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { Song } from '@/app/types/song'

interface MusicControlsProps {
    currentSong: Song | undefined;
    isPlaying: boolean;
    progress: number;
    duration: number;
    volume: number;
    togglePlayPause: () => void;
    handlePrevTrack: () => void;
    handleNextTrack: () => void;
    handleSeek: (e: ChangeEvent<HTMLInputElement>) => void;
    handleVolumeChange: (e: ChangeEvent<HTMLInputElement>) => void;
    setVolume: (v: number) => void;
    isMobile?: boolean; 
}

const formatSecondsToTime = (seconds: number): string => {
    if (isNaN(seconds) || seconds < 0) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
};

const MusicControls: React.FC<MusicControlsProps> = ({
    currentSong,
    isPlaying,
    progress,
    duration,
    volume,
    togglePlayPause,
    handlePrevTrack,
    handleNextTrack,
    handleSeek,
    handleVolumeChange,
    setVolume,
    isMobile = false
}) => {
    const title = currentSong?.title || "SELECIONE UMA MÚSICA";
    const artist = currentSong?.artist || "Média 6";
    const hiddenClass = isMobile 
        ? 'xl:hidden mt-10 w-full max-w-sm' 
        : 'hidden xl:block mb-8 bg-[#181818] p-4 rounded-lg shadow-inner shadow-black/50 border border-neutral-800';

    if (isMobile) {
        return (
            <div className={hiddenClass}>
                <h3 className="text-white font-oswald text-2xl uppercase tracking-widest text-center truncate leading-tight">
                    {title}
                </h3>
                <p className="text-red-600 font-mono text-xs uppercase tracking-[0.2em] font-bold text-center mb-6">
                    {artist}
                </p>
                <div className="mb-6">
                    <div className="flex justify-between font-mono text-neutral-500 text-xs mb-1">
                        <span>{formatSecondsToTime(progress)}</span>
                        <span>{formatSecondsToTime(duration)}</span>
                    </div>
                    <div className="relative h-2 bg-neutral-800 rounded-full overflow-hidden">
                        <div
                            className="absolute top-0 left-0 h-full bg-[#b91c1c] rounded-full"
                            style={{ width: `${(progress / (duration || 1)) * 100}%` }}
                        ></div>
                        <input
                            type="range"
                            min="0"
                            max={duration || 100}
                            value={progress}
                            onChange={handleSeek}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            aria-label="Progress bar"
                        />
                    </div>
                </div>
                <div className="flex items-center justify-center gap-10">
                    <button
                        onClick={handlePrevTrack}
                        className="text-neutral-400 hover:text-white transition-colors transform hover:scale-110 active:scale-95"
                        aria-label="Previous Track"
                    >
                        <SkipBack size={36} strokeWidth={1.5} />
                    </button>
                    <button
                        onClick={togglePlayPause}
                        className="bg-[#b91c1c] text-white w-20 h-20 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(185,28,28,0.4)] hover:shadow-[0_0_50px_rgba(185,28,28,0.6)] border-4 border-black/10"
                        aria-label={isPlaying ? "Pause" : "Play"}
                    >
                        {isPlaying ? (
                            <Pause size={36} fill="white" />
                        ) : (
                            <Play size={36} fill="white" className="ml-1" />
                        )}
                    </button>
                    <button
                        onClick={handleNextTrack}
                        className="text-neutral-400 hover:text-white transition-colors transform hover:scale-110 active:scale-95"
                        aria-label="Next Track"
                    >
                        <SkipForward size={36} strokeWidth={1.5} />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={hiddenClass}>
            <div className="flex items-center justify-between gap-6">
                <div className="flex items-center gap-4 min-w-0">
                    <div className="w-16 h-16 bg-neutral-700 flex-shrink-0 rounded-md overflow-hidden border border-neutral-600">
                        <img src="/logo.png" alt="Capa" className="w-full h-full object-cover opacity-80" />
                    </div>
                    <div className="min-w-0">
                        <h3 className="text-white font-oswald text-lg uppercase tracking-wider truncate leading-tight">
                            {title}
                        </h3>
                        <p className="text-neutral-400 font-mono text-xs uppercase truncate">
                            {artist}
                        </p>
                    </div>
                </div>
                <div className="flex flex-col items-center flex-1 max-w-sm min-w-[300px]">
                    <div className="flex items-center gap-8 mb-2">
                        <button
                            onClick={handlePrevTrack}
                            className="text-neutral-400 hover:text-white transition-colors"
                            aria-label="Previous Track"
                        >
                            <SkipBack size={24} strokeWidth={1.5} />
                        </button>
                        <button
                            onClick={togglePlayPause}
                            className="text-white bg-red-600/10 p-2 rounded-full hover:scale-105 active:scale-95 transition-transform"
                            aria-label={isPlaying ? "Pausar" : "Tocar"}
                        >
                            {isPlaying ? (
                                <Pause size={28} fill="#b91c1c" className="text-[#b91c1c]" />
                            ) : (
                                <Play size={28} fill="#b91c1c" className="ml-1 text-[#b91c1c]" />
                            )}
                        </button>
                        <button
                            onClick={handleNextTrack}
                            className="text-neutral-400 hover:text-white transition-colors"
                            aria-label="Next Track"
                        >
                            <SkipForward size={24} strokeWidth={1.5} />
                        </button>
                    </div>
                    <div className="w-full flex items-center gap-3 text-xs font-mono text-neutral-500">
                        <span>{formatSecondsToTime(progress)}</span>
                        <div className="relative h-1.5 w-full bg-neutral-700 rounded-full group">
                            <div
                                className="absolute top-0 left-0 h-full bg-[#b91c1c] rounded-full group-hover:bg-red-500 transition-colors"
                                style={{ width: `${(progress / (duration || 1)) * 100}%` }}
                            ></div>
                            <input
                                type="range"
                                min="0"
                                max={duration || 100}
                                value={progress}
                                onChange={handleSeek}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                aria-label="Progress bar"
                            />
                        </div>
                        <span>{formatSecondsToTime(duration)}</span>
                    </div>
                </div>
                <div className="hidden xl:flex items-center gap-2 w-28 text-neutral-400 hover:text-white">
                    <button onClick={() => setVolume(volume === 0 ? 1 : 0)} aria-label="Toggle Mute">
                        {volume === 0 ? (
                            <VolumeX size={20} className="text-red-500" />
                        ) : (
                            <Volume2 size={20} className="hover:text-white transition-colors" />
                        )}
                    </button>
                    <div className="flex-1 h-1 bg-neutral-700 rounded-full relative group">
                        <div
                            className="absolute left-0 top-0 h-full bg-[#b91c1c] rounded-full group-hover:bg-red-500 transition-colors"
                            style={{ width: `${volume * 100}%` }}
                        ></div>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.05"
                            value={volume}
                            onChange={handleVolumeChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            aria-label="Volume control"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MusicControls;