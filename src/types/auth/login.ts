import type { User } from '@/types/user';

export type LoginParams = {
  lgUserId: string;
  password: string;
  autoLogin?: boolean;
};

export type LoginResponse = {
  success: boolean;
  data: {
    accessToken: string;
    refreshToken: string;
    user: User;
  };
};
