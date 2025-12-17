import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Instagram,
  Youtube,
  Facebook,
  Music,
  Mail,
  User,
  Home,
  Headphones,
  Calendar,
  Image,
} from "lucide-react";

import { ASSETS, INITIAL_MEMBERS, SONGS } from "@/app/constants/constants";
import { Song } from "./types/song";

import { useAudioPlayer } from "@/app/hooks/use-player";

import { useEvents } from "@/app/hooks/use-events";
import { useHealth } from "@/app/hooks/use-health";

import ContactSection from "./components/contact";
import LastEvents from "./components/last-events";
import MusicControls from "./components/music-controls";
import VinylPlayer from "./components/vinyl-player";
import Tracklist from "./components/tracklist";
import Gallery from "./components/gallery";
import Maintenance from "./routes/maintenance";

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

const NAV_ITEMS = [
  { label: "Início", id: "inicio", icon: Home },
  { label: "Músicas", id: "musicas", icon: Headphones },
  { label: "Sobre", id: "sobre", icon: User },
  { label: "Agenda", id: "agenda", icon: Calendar },
  { label: "Galeria", id: "galeria", icon: Image },
  { label: "Contato", id: "contato", icon: Mail },
];

const Homepage: React.FC = () => {
  const { checked, isMaintenance } = useHealth();
  const { events } = useEvents();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [playlist] = useState<Song[]>(SONGS);

  const {
    isPlaying, activeSong, progress, duration, volume,
    togglePlayPause, setActiveSong, handlePrevTrack, handleNextTrack,
    handleSeek, handleVolumeChange, setVolume,
    audioRef,
    handleAudioTimeUpdate,
    handleAudioEnded,
    handleAudioErrorEvent
  } = useAudioPlayer(playlist);

  const currentSong = playlist.find((s) => s.id === activeSong);

  const controlsProps = {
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
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (checked && isMaintenance) {
    return <Maintenance />;
  }

  return (
    <div className="bg-[#050505] min-h-screen text-gray-200 overflow-x-hidden selection:bg-red-900 selection:text-white font-roboto text-lg">
      <div className="noise-overlay"></div>
      <audio
        ref={audioRef}
        onTimeUpdate={handleAudioTimeUpdate}
        onEnded={handleAudioEnded}
        onError={handleAudioErrorEvent}
      />
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled
          ? "bg-black/95 backdrop-blur-md py-3 border-neutral-800"
          : "bg-transparent py-6 border-transparent"
          }`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => scrollToSection("home")}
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
                <item.icon
                  size={16}
                  className="text-neutral-600 group-hover:text-white transition-colors"
                />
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
      </nav>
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
              className="w-full h-full object-cover mask-radial-faded ken-burns grayscale contrast-100 opacity-80"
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
            className="mb-10 mt-1 relative"
          >
            <motion.div
              animate={{ scale: [1, 1.03, 1] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="px-8 mt-14"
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

      <section
        id="musicas"
        className="py-16 md:py-24 bg-[#080808] relative border-y border-neutral-900 overflow-hidden"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-4xl md:text-6xl font-rock text-white uppercase mb-4">
              Músicas
            </h2>
            <p className="text-neutral-500 font-mono text-lg uppercase tracking-widest">
              Ouça o som da Média 6
            </p>
          </div>
          <div className="
            grid 
            grid-cols-1 
            xl:grid-cols-4 
            gap-8 xl:gap-12
            w-full
            max-w-7xl
            mx-auto
            px-4 sm:px-6 lg:px-8
            items-start
          ">
            <VinylPlayer isPlaying={isPlaying} />
            <div className="block xl:hidden">
              <MusicControls {...controlsProps} isMobile />
            </div>
            <div className="
                xl:col-span-3
                bg-[#121212]
                p-6 md:p-8
                rounded-lg
                shadow-2xl shadow-red-900/10
                border border-neutral-900
                w-full
                min-w-0
              ">
              <div className="hidden xl:block mb-6">
                <MusicControls {...controlsProps} isMobile={false} />
              </div>
              <Tracklist
                playlist={playlist}
                activeSong={activeSong}
                setActiveSong={setActiveSong}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="sobre" className="py-24 bg-[#111] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/concrete-wall.png')] opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <div className="border-l-8 border-red-700 pl-8 mb-8">
                <h2 className="text-5xl md:text-7xl font-rock text-white uppercase leading-none mb-4">
                  A Banda
                </h2>
                <p className="font-mono text-neutral-400 tracking-widest text-lg uppercase flex items-center gap-2">
                  <Music size={20} /> Desde 2025 • Rock Nacional
                </p>
              </div>
              <div className="space-y-6 text-neutral-300 font-roboto text-xl leading-relaxed tracking-wide font-light">
                <p>
                  Com a pegada do <strong>Rock 80/90</strong>, a{" "}
                  <span className="text-white font-bold text-red-500">
                    MÉDIA 6
                  </span>{" "}
                  traz nos riffs de guitarra e na batida forte a essência de uma
                  era de ouro.
                </p>
                <p>
                  Não somos apenas uma banda cover; somos a continuação da
                  energia que pulsava nos palcos de garagem. Nossa identidade
                  visual e sonora reflete o asfalto, a distorção e a poesia
                  urbana.
                </p>
              </div>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              {INITIAL_MEMBERS.map((member, idx) => (
                <div
                  key={member.id}
                  className={`bg-white p-3 pb-8 shadow-xl transform transition-transform hover:scale-105 duration-300 group ${idx % 2 === 0 ? "rotate-1" : "-rotate-1"
                    }`}
                >
                  <div className="aspect-square bg-neutral-200 overflow-hidden mb-3 grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <h4 className="font-marker text-black text-2xl leading-none mb-2">
                      {member.name}
                    </h4>
                    <p className="font-mono text-neutral-500 text-sm uppercase font-bold">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="agenda" className="py-24 bg-[#e5e5e5] text-black">
        <div className="container mx-auto px-4">
          <div className="mb-16 border-b-8 border-black pb-4 flex flex-col md:flex-row justify-between items-end">
            <h2 className="text-6xl md:text-8xl font-bold font-bold uppercase tracking-tighter">
              AGENDA {" "}
              <span className="text-transparent bg-clip-text bg-[url('https://www.transparenttextures.com/patterns/black-felt.png')] text-stroke">
                MÉDIA 6
              </span>
            </h2>
            <div className="font-mono text-2xl tracking-widest mt-4 md:mt-0 font-bold bg-black text-white px-4 py-2 transform -rotate-1">
              BRASIL {new Date().getFullYear()}
            </div>
          </div>
          {events.length >= 1 ? (
            <LastEvents events={events} />
          ) : (
            <div className="text-center py-16 border-t-4 border-black">
              <p className="text-3xl font-oswald uppercase tracking-wider text-black/80">
                Nenhum show agendado no momento.
              </p>
              <p className="font-mono mt-4 text-lg">Volte em breve para a agenda!</p>
            </div>
          )}
        </div>
      </section>

      <section id="galeria" className="py-24 bg-[#050505]">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-rock text-white uppercase mb-12 text-center tracking-[0.2em] flex items-center justify-center gap-4">
            <Image size={40} /> Galeria
          </h2>
          <Gallery />
          <div className="mt-12 flex justify-center gap-12">
            <a
              href="#"
              className="text-neutral-500 hover:text-white transition-colors transform hover:scale-125 duration-300"
              aria-label="Instagram"
            >
              <Instagram size={32} />
            </a>
            <a
              href="#"
              className="text-neutral-500 hover:text-white transition-colors transform hover:scale-125 duration-300"
              aria-label="Facebook"
            >
              <Facebook size={32} />
            </a>
            <a
              href="#"
              className="text-neutral-500 hover:text-white transition-colors transform hover:scale-125 duration-300"
              aria-label="Youtube"
            >
              <Youtube size={32} />
            </a>
          </div>
        </div>
      </section>

      <ContactSection />

      <footer className="bg-black py-10 border-t border-neutral-900">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <p className="text-neutral-500 text-sm font-mono uppercase">
            &copy; {new Date().getFullYear()} Média 6 Rock Band.
          </p>
        </div>
      </footer>
    </div>

  );
};

export default Homepage;
