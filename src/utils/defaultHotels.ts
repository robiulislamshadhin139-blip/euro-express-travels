/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HotelDeal } from '../types';
import bhawalResortImg from '../assets/images/hotel_bhawal_resort_1796192944550.jpg';
import grandSylhetImg from '../assets/images/hotel_grand_sylhet_1796192944984.jpg';
import sayemanBeachImg from '../assets/images/hotel_sayeman_beach_1796192945042.jpg';
import seagullHotelImg from '../assets/images/hotel_seagull_coxs_1796192946933.jpg';

export const DEFAULT_HOTELS: HotelDeal[] = [
  {
    id: 'bhawal-resort',
    name: 'Bhawal Resort & Spa',
    location: 'Gazipur, Dhaka',
    region: 'Gazipur',
    rating: 4,
    reviewCount: 264,
    imageUrl: bhawalResortImg,
    stayType: 'Eco Resort & Spa',
  },
  {
    id: 'grand-sylhet',
    name: 'Grand Sylhet Hotel & Resort',
    location: 'Sylhet',
    region: 'Sylhet',
    rating: 5,
    reviewCount: 159,
    imageUrl: grandSylhetImg,
    stayType: '5-Star Luxury Resort',
  },
  {
    id: 'sayeman-beach',
    name: 'Sayeman Beach Resort',
    location: "Cox's Bazar",
    region: "Cox's Bazar",
    rating: 5,
    reviewCount: 453,
    imageUrl: sayemanBeachImg,
    stayType: 'Beachfront Resort',
  },
  {
    id: 'seagull-hotels',
    name: 'Seagull Hotels Ltd.',
    location: "Cox's Bazar",
    region: "Cox's Bazar",
    rating: 5,
    reviewCount: 335,
    imageUrl: seagullHotelImg,
    stayType: 'Coastal Luxury Hotel',
  },
];
