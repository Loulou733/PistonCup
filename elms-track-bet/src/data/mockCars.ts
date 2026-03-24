// ============================================================
// DONNÉES — Les 8 voitures Hypercar
// ============================================================
// Ces données sont utilisées en fallback si le serveur est indisponible.

import type { Car } from '../types';

export const MOCK_CARS: Car[] = [
  { id: 'c1', number: '50', drivers: ['A. Fuoco', 'M. Molina', 'N. Nielsen'], team: 'Ferrari AF Corse', color: '#e8303a', position: 1, laps: 68, gap: 'LEADER', lastLapTime: '3:28.812', bestLapTime: '3:28.451', sector: 0.15, lastPitLap: 52, pitCount: 2, status: 'racing', pitStartedAt: null },
  { id: 'c2', number: '7', drivers: ['M. Conway', 'K. Kobayashi', 'J. Lopez'], team: 'Toyota Gazoo Racing', color: '#ff0028', position: 2, laps: 68, gap: '+12.4s', lastLapTime: '3:29.102', bestLapTime: '3:28.901', sector: 0.31, lastPitLap: 50, pitCount: 2, status: 'racing', pitStartedAt: null },
  { id: 'c3', number: '6', drivers: ['K. Estre', 'A. Lotterer', 'L. Vanthoor'], team: 'Porsche Penske', color: '#f0f0f0', position: 3, laps: 68, gap: '+28.1s', lastLapTime: '3:29.455', bestLapTime: '3:29.100', sector: 0.47, lastPitLap: 48, pitCount: 2, status: 'racing', pitStartedAt: null },
  { id: 'c4', number: '8', drivers: ['B. Hartley', 'R. Hirakawa', 'S. Buemi'], team: 'Toyota Gazoo Racing', color: '#ff0028', position: 4, laps: 68, gap: '+45.7s', lastLapTime: '3:29.801', bestLapTime: '3:29.450', sector: 0.55, lastPitLap: 55, pitCount: 2, status: 'pit', pitStartedAt: null },
  { id: 'c5', number: '93', drivers: ['P. Jensen', 'G. Maldonado'], team: 'Peugeot TotalEnergies', color: '#f5c518', position: 5, laps: 67, gap: '+1L', lastLapTime: '3:30.102', bestLapTime: '3:29.800', sector: 0.68, lastPitLap: 61, pitCount: 3, status: 'racing', pitStartedAt: null },
  { id: 'c6', number: '35', drivers: ['C. Milesi', 'T. Flohr'], team: 'Alpine Endurance', color: '#006fff', position: 6, laps: 67, gap: '+1L', lastLapTime: '3:30.512', bestLapTime: '3:30.100', sector: 0.78, lastPitLap: 44, pitCount: 2, status: 'racing', pitStartedAt: null },
  { id: 'c7', number: '31', drivers: ['A. Farfus', 'M. Tomczyk'], team: 'BMW M Team WRT', color: '#1c69d4', position: 7, laps: 66, gap: '+2L', lastLapTime: '3:31.200', bestLapTime: '3:30.800', sector: 0.86, lastPitLap: 60, pitCount: 3, status: 'racing', pitStartedAt: null },
  { id: 'c8', number: '22', drivers: ['O. Jarvis', 'T. Hanson'], team: 'United Autosport', color: '#00e676', position: 8, laps: 65, gap: '+3L', lastLapTime: '—', bestLapTime: '3:31.500', sector: 0.92, lastPitLap: 45, pitCount: 2, status: 'out', pitStartedAt: null },
];
