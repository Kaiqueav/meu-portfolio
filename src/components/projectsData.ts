import type { Project } from '../types/Project';


export const projects: Project[] = [
  {
    name: 'API de Gestão de Restaurantes',
    image: '/src/assets/pedeai.png',
    description: 'API RESTful para gerenciamento de pedidos, mesas e cardápios de um restaurante.',
    technologies: ['Nest.js', 'TypeScript', 'PostgreSQL', 'Docker', 'JWT'],
    githubUrl: 'https://github.com/Kaiqueav/pedeAi',
    docsUrl: 'https://link-para-seu-swagger.com'
  },
  {
    name: 'Bot do Telegram para Notícias',
    image: '/src/assets/bot-gemini.jpg',
    description: 'Bot que gerencia pagamentosa de usuarios, para ingressar em um canal privado.',
    technologies: ['Node.js', 'TypeScript','Nest.js'],
    githubUrl: 'https://github.com/Kaiqueav/telegram-bot',
  }
];