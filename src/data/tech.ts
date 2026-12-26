import type { TechId } from '../types'

export interface TechDefinition {
  id: TechId
  name: string

  colors: string[]
  pathLimit?: number
  position: [number, number, number]
  rotation: [number, number, number]
  scale: number
  phase: number
}

export interface TechScrollState {
  progress: number
}

export const TECH_STACK: TechDefinition[] = [
  {
    id: 'python',
    name: 'Python',
    colors: ['#3776AB', '#FFD43B'],
    pathLimit: 2,
    position: [-4.3, 1.68, 0.1],
    rotation: [0.06, 0.34, 0.03],
    scale: 1.85,
    phase: 0,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    colors: ['#F0DB4F', '#323330'],
    position: [-1.45, 1.32, -0.75],
    rotation: [0.02, -0.22, -0.04],
    scale: 1.5,
    phase: 1.1,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    colors: ['#FFFFFF', '#007ACC'],
    position: [1.5, 1.62, 0.75],
    rotation: [0.04, 0.24, 0.03],
    scale: 1.55,
    phase: 2.2,
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    colors: ['#38BDF8'],
    position: [4.32, 1.22, -0.3],
    rotation: [0.02, -0.3, 0.04],
    scale: 1.5,
    phase: 3.3,
  },
  {
    id: 'html5',
    name: 'HTML5',
    colors: ['#E44D26', '#F16529', '#EBEBEB', '#FFFFFF'],
    position: [-4.38, -1.34, 0.55],
    rotation: [-0.02, 0.28, -0.03],
    scale: 1.48,
    phase: 4.4,
  },
  {
    id: 'react',
    name: 'React',
    colors: ['#61DAFB'],
    position: [-1.36, -1.36, -0.2],
    rotation: [0.02, -0.18, 0],
    scale: 1.78,
    phase: 5.5,
  },
  {
    id: 'css3',
    name: 'CSS3',
    colors: ['#1572B6', '#33A9DC', '#FFFFFF', '#EBEBEB', '#FFFFFF', '#EBEBEB'],
    position: [1.5, -1.48, 1.0],
    rotation: [0, 0.24, -0.02],
    scale: 1.52,
    phase: 6.6,
  },
  {
    id: 'rust',
    name: 'Rust',
    colors: ['#E4572E'],
    position: [4.3, -1.38, -0.4],
    rotation: [-0.02, -0.3, 0.02],
    scale: 1.8,
    phase: 7.7,
  },
]
