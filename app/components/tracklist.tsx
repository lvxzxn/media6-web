import React from 'react';
import { Song } from '../types/song';

interface TracklistProps {
    playlist: Song[];
    activeSong: string | number;
    setActiveSong: (id: string | number) => void;
}

const Tracklist: React.FC<TracklistProps> = ({ playlist, activeSong, setActiveSong }) => {
    return (
        <>
            <h4 className="font-oswald text-2xl text-white uppercase mb-4 tracking-wider border-b-2 border-red-600/50 pb-2">
                Setlist Oficial
            </h4>

<div className="
  space-y-1
  overflow-y-auto
  pr-2
  custom-scrollbar
  max-h-[60vh]
  xl:max-h-[70vh]
">
  {playlist.map((song) => (
    <div
      key={song.id}
      onClick={() => setActiveSong(song.id)}
      className={`
        p-3
        cursor-pointer
        transition-all
        flex
        items-center
        gap-4
        text-sm
        font-oswald
        uppercase
        tracking-wide
        rounded-sm
        min-w-0
        ${activeSong === song.id
          ? "bg-[#222] border-l-4 border-[#b91c1c] text-[#b91c1c]"
          : "text-neutral-400 hover:text-white hover:bg-[#181818] border-l-4 border-transparent"
        }
      `}
    >
      <span className="truncate flex-1 min-w-0">
        {song.title}
      </span>

      <span className={`
        font-mono
        text-xs
        shrink-0
        ${activeSong === song.id ? "text-red-500" : "text-neutral-500"}
      `}>
        {song.duration}
      </span>
    </div>
  ))}
</div>

        </>
    );
};

export default Tracklist;