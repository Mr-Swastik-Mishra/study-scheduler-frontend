// src/services/preferenceService.ts
import axios from 'axios';
import { ScheduleResult } from '../types/scheduler.types';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
});

// Rename or add these exports to match your imports
export const register = async (data: any) => {
  const response = await apiClient.post('/auth/register', data);
  return response.data;
};

export const login = async (data: any) => {
  const response = await apiClient.post('/auth/login', data);
  return response.data;
};

export const saveUserPreferences = async (vibe: string, weight: number) => {
  const response = await apiClient.post('/user/preferences', {
    preferredWindow: vibe,
    importance: weight
  });
  return response.data;
};

export const getOptimalSlot = async (groupId: string): Promise<ScheduleResult> => {
  const response = await apiClient.get(`/scheduler/optimal/${groupId}`);
  return response.data;
};