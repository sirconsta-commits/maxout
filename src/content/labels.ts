import type { Equipment, Location } from './types';
import type { BodyArea } from '../data/models';

export const EQUIPMENT_LABEL: Record<Equipment, string> = {
  none: 'Ei välineitä', club: 'Mailat', balls: 'Pallot', net: 'Lyöntiverkko', mat: 'Lyöntimatto', 'launch-monitor': 'Launch monitor',
  simulator: 'Simulaattori', 'alignment-sticks': 'Suuntakepit', 'impact-tape': 'Osumatarrat / suihke', 'speed-sticks': 'Nopeuskepit (SuperSpeed tms.)',
  putter: 'Putteri', 'putting-mat': 'Puttimatto', gate: 'Puttiportti', tees: 'Tiit', coins: 'Kolikot / merkit',
  band: 'Kuminauhat', 'mini-band': 'Minibandit', cable: 'Talja', dumbbells: 'Käsipainot', kettlebell: 'Kahvakuula', barbell: 'Levytanko',
  'trap-bar': 'Trap bar', medball: 'Kuntopallo', wall: 'Seinä', bench: 'Penkki', box: 'Boksi / koroke', 'pullup-bar': 'Leuanvetotanko',
  'grip-trainer': 'Puristin', plate: 'Painolevy', 'foam-roller': 'Rullat', stick: 'Keppi',
};

export const LOCATION_LABEL: Record<Location, string> = {
  home: 'Koti', range: 'Range / halli', sim: 'Simulaattori', gym: 'Kuntosali', course: 'Kenttä', green: 'Puttigriini',
  'shortgame-area': 'Lähipelialue', bunker: 'Bunkkeri',
};

export const BODY_AREA_LABEL: Record<BodyArea, string> = {
  'shoulder-r': 'Oikea olkapää', 'shoulder-l': 'Vasen olkapää', 'elbow-r': 'Oikea kyynärpää', 'elbow-l': 'Vasen kyynärpää',
  'wrist-r': 'Oikea ranne', 'wrist-l': 'Vasen ranne', neck: 'Niska', 'upper-back': 'Yläselkä', 'lower-back': 'Alaselkä',
  hip: 'Lonkka', knee: 'Polvi', ankle: 'Nilkka', other: 'Muu',
};
