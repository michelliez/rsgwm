import { translations } from './translations';
import feldman from './assets/team/michael-feldman.jpg';
import sandness from './assets/team/todd-sandness.png';
import zhou from './assets/team/xuelong-zhou.png';
import zhang from './assets/team/sarah-zhang.png';
import wei from './assets/team/roger-wei.png';
import liang from './assets/team/jennifer-liang.jpg';

const images = { feldman, sandness, zhou, zhang, wei, liang };

// Bios that say "27 years" count from 1998, so the number stays current.
const yearsSince1998 = new Date().getFullYear() - 1998;

export function getTeamMembers(language) {
  const { team } = translations[language];

  return Object.entries(images).map(([id, image]) => ({
    ...team[id],
    id,
    image,
    bio: team[id].bio
      .replace(/27 years/g, `${yearsSince1998} years`)
      .replace(/27年/g, `${yearsSince1998}年`)
  }));
}
