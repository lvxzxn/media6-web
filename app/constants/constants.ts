import { BandMember } from "@/app/types/band";
import { Song } from "@/app/types/song";

export const ASSETS = {
  logo: "/logo.png",
  groupPhoto: "/banda_fundo.jpg",
  sponsor: "/sponsor.jpg",
  members: {
    guitarist: "/guitarra.jpg", 
    guitarist_two: "/guitarra2.jpg",
    bassist: "/baixista.jpg",  
    vocalist: "/vocal.jpg",  
    drummer: "/baterista.jpg",  
  }
};

export const INITIAL_MEMBERS: BandMember[] = [
  {
    id: '1',
    name: 'Wyderlan Araújo',
    role: 'Vocal',
    image: ASSETS.members.vocalist,
    bio: 'A voz que comanda a multidão e traz a energia do rock clássico.'
  },
  {
    id: '2',
    name: 'Rafael Lima',
    role: 'Guitarra',
    image: ASSETS.members.guitarist,
    bio: 'Riffs marcantes e solos que rasgam a alma.'
  },  
  {
    id: '3',
    name: 'Jean Douglas',
    role: 'Guitarra',
    image: ASSETS.members.guitarist_two,
    bio: 'Riffs marcantes e solos que rasgam a alma.'
  },
  {
    id: '3',
    name: 'Ivanilson Santana',
    role: 'Baixo',
    image: ASSETS.members.bassist,
    bio: 'A fundação grave que mantém o groove pesado.'
  },
  {
    id: '4',
    name: 'Kinho',
    role: 'Bateria',
    image: ASSETS.members.drummer,
    bio: 'A batida cardíaca da banda, força pura e ritmo.'
  },
];

export const SONGS: Song[] = [
  { 
    id: '1', 
    title: "MEDLEY 2.0", 
    url: "/medley_2.mp3",
    duration: "3:42", 
    artist: "Média 6",
    cover: ASSETS.logo
  },
  { 
    id: '2', 
    title: "MEDLEY Jovem Guarda", 
    url: "/medley_jovem_guarda.mp3",
    duration: "5:38", 
    artist: "Média 6",
    cover: ASSETS.logo 
  },
  { 
    id: '3', 
    title: "MEDLEY Divulgação", 
    duration: "7:00",
    url: "/medley_divulgacao.mp3",
    artist: "Média 6",
    cover: ASSETS.logo 
  },
];
