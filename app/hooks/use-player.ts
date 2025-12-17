import { useState, useRef, useEffect, ChangeEvent } from "react";
import { Song } from "../types/song";

const parseDurationToSeconds = (duration: string): number => {
  const [minutes, seconds] = duration.split(":").map(Number);
  return minutes * 60 + seconds;
};

export const useAudioPlayer = (playlist: Song[]) => {
  const [activeSong, setActiveSong] = useState<string | number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [audioError, setAudioError] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (activeSong) {
      const song = playlist.find((s) => s.id === activeSong);
      if (song) {
        setAudioError(false);
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        }

        if (song.url && audioRef.current) {
          audioRef.current.src = song.url;
          audioRef.current.volume = volume;
          audioRef.current.load();

          if (isPlaying) {
            const playPromise = audioRef.current.play();
            if (playPromise !== undefined) {
              playPromise.catch((e) => {
                console.error("Erro ao tentar reproduzir áudio:", e);
                setAudioError(true);
              });
            }
          }
        } else {
          setDuration(parseDurationToSeconds(song.duration));
        }
        setProgress(0);
      }
    } else {
      setIsPlaying(false);
      setProgress(0);
      if (audioRef.current) audioRef.current.pause();
    }
  }, [activeSong, playlist, volume]); 

  useEffect(() => {
    const song = playlist.find((s) => s.id === activeSong);

    if (audioRef.current && song?.url && !audioError) {
      if (isPlaying) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch((e) => {
            console.error("Erro ao retomar reprodução:", e);
            setAudioError(true);
          });
        }
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, activeSong, playlist, audioError]);

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    const song = playlist.find((s) => s.id === activeSong);

    if (isPlaying && activeSong) {
      if (!song?.url || audioError) {
        interval = setInterval(() => {
          setProgress((prev) => {
            const currentDuration = duration || parseDurationToSeconds(song?.duration || "3:00");
            if (prev >= currentDuration) {
              handleNextTrack();
              return 0;
            }
            return prev + 1;
          });
        }, 1000);
      }
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, activeSong, duration, playlist, audioError]);

  const togglePlayPause = () => {
    if (activeSong) {
      setIsPlaying((prev) => !prev);
    } else {
      if (playlist.length > 0) {
        setActiveSong(playlist[0].id.toString());
        setIsPlaying(true);
      }
    }
  };

  const handleSeek = (e: ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    setProgress(newTime);
    const song = playlist.find((s) => s.id === activeSong);

    if (song?.url && audioRef.current && !audioError) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleVolumeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newVol = Number(e.target.value);
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
    }
  };

  const handleNextTrack = () => {
    if (!activeSong && playlist.length > 0) {
      setActiveSong(playlist[0].id.toString());
      return;
    }
    const currentIndex = playlist.findIndex((s) => s.id === activeSong);
    const nextIndex = (currentIndex + 1) % playlist.length;
    setActiveSong(playlist[nextIndex].id.toString());
  };

  const handlePrevTrack = () => {
    if (!activeSong && playlist.length > 0) {
      setActiveSong(playlist[0].id.toString());
      return;
    }
    const currentIndex = playlist.findIndex((s) => s.id === activeSong);
    const prevIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    setActiveSong(playlist[prevIndex].id.toString());
  };

  const handleAudioTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
      if (audioRef.current.duration && !isNaN(audioRef.current.duration)) {
        setDuration(audioRef.current.duration);
      }
    }
  };

  const handleAudioEnded = () => {
    handleNextTrack();
  };

  const handleAudioErrorEvent = () => {
    setAudioError(true);
    console.error("Erro no elemento de áudio. Ativando fallback de timer.");

    const song = playlist.find((s) => s.id === activeSong);
    if (song) {
      const parsedDuration = parseDurationToSeconds(song.duration);
      setDuration(parsedDuration > 0 ? parsedDuration : 180); 
    }
  };

  return {
    activeSong,
    setActiveSong,
    isPlaying,
    setIsPlaying,
    progress,
    duration,
    volume,
    setVolume,
    audioRef,
    audioError,
    togglePlayPause,
    handleSeek,
    handleVolumeChange,
    handleNextTrack,
    handlePrevTrack,
    handleAudioTimeUpdate,
    handleAudioEnded,
    handleAudioErrorEvent
  };
};