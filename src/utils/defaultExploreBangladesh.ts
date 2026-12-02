/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DestinationDeal } from '../types';
import chittagongImg from '../assets/images/bd_chittagong_1796195528813.jpg';
import sylhetImg from '../assets/images/bd_sylhet_1796195529641.jpg';
import coxsbazarImg from '../assets/images/bd_coxsbazar_1796195529419.jpg';
import gazipurImg from '../assets/images/bd_gazipur_1796195530184.jpg';

export const DEFAULT_EXPLORE_BANGLADESH: DestinationDeal[] = [
  {
    id: 'exp-chittagong',
    name: 'Chittagong',
    subtitle: '36 Hotels Available',
    imageUrl: chittagongImg,
  },
  {
    id: 'exp-sylhet',
    name: 'Sylhet',
    subtitle: '44 Hotels Available',
    imageUrl: sylhetImg,
  },
  {
    id: 'exp-coxsbazar',
    name: "Cox's Bazar",
    subtitle: '97 Hotels Available',
    imageUrl: coxsbazarImg,
  },
  {
    id: 'exp-gazipur',
    name: 'Gazipur',
    subtitle: '12 Hotels Available',
    imageUrl: gazipurImg,
  },
];
