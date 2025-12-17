import React from 'react';
import { Instagram } from 'lucide-react';
import { ASSETS } from '@/app/constants/constants';

const Gallery: React.FC = () => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
                ASSETS.groupPhoto,
                ASSETS.members.guitarist,
                ASSETS.members.drummer,
                ASSETS.members.bassist,
                ASSETS.members.vocalist,
            ].map((img, i) => (
                <div
                    key={i}
                    className={`relative group overflow-hidden bg-neutral-900 aspect-square cursor-pointer ${i === 0 ? "col-span-2 row-span-2" : ""
                        }`}
                >
                    <img
                        src={img}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                        alt="Gallery Image"
                    />
                    <div className="absolute inset-0 border-4 border-black/50 pointer-events-none"></div>

                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Instagram
                            className="text-white hover:text-red-600 transition-colors"
                            size={48}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Gallery;