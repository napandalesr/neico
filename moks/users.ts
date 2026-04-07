import { UserType } from "@/types/user";
import { stat } from "fs";
import { use } from "react";

export const mockUsers: UserType[] = [
  {
    id: '1',
    name: 'Sofia',
    age: 25,
    bio: 'Amante de los viajes y la fotografía. Me encanta explorar nuevos lugares y culturas.',
    photos: [
      'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NjkxMzUzMDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1660214332142-3a9bd7aab90d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBzbWlsaW5nJTIwc2VsZmllfGVufDF8fHx8MTc2OTE3ODQ0NXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    gender: 'female',
    distance: 2,
    relationshipType: 'serious',
    interests: ['Viajes', 'Fotografía', 'Yoga', 'Café']
  },
  {
    id: '2',
    name: 'Carlos',
    age: 28,
    bio: 'Ingeniero de software y músico aficionado. Busco alguien con quien compartir aventuras.',
    photos: [
      'https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMG1hbiUyMGNhc3VhbHxlbnwxfHx8fDE3NjkxMDQyMzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjkxMjI0NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    gender: 'male',
    distance: 5,
    relationshipType: 'any',
    interests: ['Música', 'Tecnología', 'Senderismo', 'Cocina']
  },
  {
    id: '3',
    name: 'Laura',
    age: 24,
    bio: 'Diseñadora gráfica. Me gusta el arte, la música indie y los gatos.',
    photos: [
      'https://images.unsplash.com/photo-1646039254748-78649b967501?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHlvdW5nJTIwcGVyc29ufGVufDF8fHx8MTc2OTE2MzA0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    gender: 'female',
    distance: 3,
    relationshipType: 'casual',
    interests: ['Arte', 'Música', 'Gatos', 'Diseño']
  },
];

export const mockPlan = [
  {
    id: "1",
    organizer: {
      name: "Sofia",
      id: "1"
    },
    distance: "12Km",
    date: "24/01/2026",
    time: "20:00h",
    location: "Centro comercial único",
    title: "Cine",
    description: "¿Quién para ir a ver la nueva película?, yo invito las palomitas",
    photo: "https://images.unsplash.com/photo-1646039254748-78649b967501?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHlvdW5nJTIwcGVyc29ufGVufDF8fHx8MTc2OTE2MzA0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    users:[
      {
        name: "Carlos",
        id: "2",
        photo: "https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMG1hbiUyMGNhc3VhbHxlbnwxfHx8fDE3NjkxMDQyMzh8MA&ixlib=rb-4.1.0&q=80&w=1080"
      },
      {
        name: "Carlos",
        id: "3",
        photo: "https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMG1hbiUyMGNhc3VhbHxlbnwxfHx8fDE3NjkxMDQyMzh8MA&ixlib=rb-4.1.0&q=80&w=1080"
      }
    ]
  },
  {
    id: "2",
    organizer: {
      name: "Laura",
      id: "3"
    },
    distance: "3Km",
    date: "28/01/2026",
    time: "22:00h",
    location: "La barra cevezera",
    title: "Quiero bailar",
    description: "Todos están invitados a una noche de baile y diversión.",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjkxMjI0NTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    users:[]
  }
]

export const mockMatches = [
  {
    userId: '1',
    matchedAt: new Date('2024-01-15T10:30:00Z'),
    photo: 'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NjkxMzUzMDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    userId: '1',
    matchedAt: new Date('2024-01-15T10:30:00Z'),
    photo: 'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NjkxMzUzMDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
  }
]

export const mockChats = [
  {
    userId: '2',
    name: 'Carlos',
    lastMessage: {
      message: '¡Hola! ¿Cómo estás?',
      status: "received",
      time: "12:30 PM"
    },
    status: 'online',
    photo: 'https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMG1hbiUyMGNhc3VhbHxlbnwxfHx8fDE3NjkxMDQyMzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    userId: '3',
    name: 'Laura',
    lastMessage: {
      message: '¿Te gustaría salir este fin de semana?',
      status: "sent",
      time: "11:30 AM"
    },
    status: 'offline',
    photo: 'https://images.unsplash.com/photo-1646039254748-78649b967501?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHlvdW5nJTIwcGVyc29ufGVufDF8fHx8MTc2OTE2MzA0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  }
]

export const mockGroups = [
  {
    id: '1',
    name: 'Senderismo y Aventureros',
    description: 'Grupo para los amantes de la aventura y los viajes.',
    membersCount: 120,
    photo: '/grupos/senderismo.jpg',
  },
  {
    id: '2',
    name: 'Noche de juegos',
    description: 'Compartiendo nuestra pasión por los juegos de mesa.',
    membersCount: 85,
    photo: '/grupos/juegos.jpg',
  },
  {
    id: '3',
    name: 'Amantes de la cocina',
    description: 'Explorando el mundo de la gastronomía juntos.',
    membersCount: 200,
    photo: '/grupos/cocina.jpg',
  },
  {
    id: '4',
    name: 'Música en vivo',
    description: 'Para los que disfrutan de buena musica.',
    membersCount: 150,
    photo: '/grupos/music.jpg',
  }
]