import weatherActive from '@/assets/svg/weatherActive.svg';
import weatherInactive from '@/assets/svg/weatherInactive.svg';
import waterActive from '@/assets/svg/waterActive.svg';
import waterInactive from '@/assets/svg/waterInactive.svg';
import wattsActive from '@/assets/svg/wattsActive.svg';
import wattsInactive from '@/assets/svg/wattsInactive.svg';
import wirelessActive from '@/assets/svg/wirelessActive.svg';
import wirelessInactive from '@/assets/svg/wirelessInactive.svg';
import wiotActive from '@/assets/svg/wiotActive.svg';
import wiotInactive from '@/assets/svg/wiotInactive.svg';
import wasteActive from '@/assets/svg/wasteActive.svg';
import wasteInactive from '@/assets/svg/wasteInactive.svg';

export const verticals = [
  {
    "id": 1,
    "name": "wireless",
    "src": wirelessInactive,
    "srcActive": wirelessActive
  },
  {
    "id": 2,
    "name": "iot",
    "src": wiotInactive,
    "srcActive": wiotActive
  },
  {
    "id": 3,
    "name": "weather",
    "src": weatherInactive,
    "srcActive": weatherActive
  },
  {
    "id": 4,
    "name": "waste",
    "src": wasteInactive,
    "srcActive": wasteActive
  },
  {
    "id": 5,
    "name": "watts",
    "src": wattsInactive,
    "srcActive": wattsActive
  },
  {
    "id": 6,
    "name": "water",
    "src": waterInactive,
    "srcActive": waterActive
  }
];