import { LoginProps } from '@/types/auth.types';
import api from './base.service';

export const login = async (data: LoginProps) => {
  return await api.post('/auth/login', data);
};
