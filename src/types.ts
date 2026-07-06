/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  kyrgyzName: string;
  description: string;
  pronunciation: string;
  price: number;
  category: 'starters' | 'mains' | 'desserts' | 'beverages';
  ingredients: string[];
  tags: string[];
  isVegetarian?: boolean;
  isGlutenFree?: boolean;
  culturalNote?: string;
  servingSuggestion?: string;
  image?: string;
}

export type YurtType = 'standard-table' | 'yurt-booth' | 'royal-khan-yurt';

export interface YurtDetails {
  type: YurtType;
  name: string;
  description: string;
  capacity: string;
  features: string[];
  depositRequired: boolean;
  priceAmount?: number;
  image?: string;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guestsCount: number;
  yurtType: YurtType;
  specialRequests?: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}
