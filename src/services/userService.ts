import axios, { AxiosError } from 'axios';
import type { User } from '../types/user.types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const handleApiError = (error: unknown): never => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message = axiosError.response?.data?.message || axiosError.message || 'An unexpected error occurred';
    throw new Error(message);
  }
  throw new Error('An unexpected error occurred');
};

export const getUsers = async (): Promise<User[]> => {
  try {
    const { data } = await api.get<User[]>('/users');
    return data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getUser = async (id: string): Promise<User> => {
  try {
    const { data } = await api.get<User>(`/users/${id}`);
    return data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createUser = async (user: Omit<User, 'id'>): Promise<User> => {
  try {
    const { data } = await api.post<User>('/users', user);
    return data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateUser = async (user: User): Promise<User> => {
  try {
    const { data } = await api.put<User>(`/users/${user.id}`, user);
    return data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteUser = async (id: string): Promise<void> => {
  try {
    await api.delete(`/users/${id}`);
  } catch (error) {
    return handleApiError(error);
  }
};
