/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DestinationDeal } from '../types';
import singaporeImg from '../assets/images/dest_singapore_marina_1796194428663.jpg';
import kualaLumpurImg from '../assets/images/dest_kuala_lumpur_1796194427201.jpg';
import maafushiImg from '../assets/images/dest_maafushi_maldives_1796194426805.jpg';
import thimphuImg from '../assets/images/dest_thimphu_bhutan_1796194428189.jpg';
import colomboImg from '../assets/images/dest_colombo_srilanka_1796194427477.jpg';

export const DEFAULT_DESTINATIONS: DestinationDeal[] = [
  {
    id: 'dest-singapore',
    name: 'Singapore',
    subtitle: '1,240 Hotels Available',
    imageUrl: singaporeImg,
  },
  {
    id: 'dest-kuala-lumpur',
    name: 'Kuala Lumpur',
    subtitle: '2,464 Hotels Available',
    imageUrl: kualaLumpurImg,
  },
  {
    id: 'dest-maafushi',
    name: 'Maafushi',
    subtitle: '36 Hotels Available',
    imageUrl: maafushiImg,
  },
  {
    id: 'dest-thimphu',
    name: 'Thimphu',
    subtitle: '7 Hotels Available',
    imageUrl: thimphuImg,
  },
  {
    id: 'dest-colombo',
    name: 'Colombo',
    subtitle: '63 Hotels Available',
    imageUrl: colomboImg,
  },
];
