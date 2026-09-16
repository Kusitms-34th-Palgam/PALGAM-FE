import { baseApi } from '@/api/baseApi';
import type {
  UpdateDepartmentParams,
  UpdateDepartmentResponse,
} from '@/types/user/department';

export const userService = {
  patchDepartment: (params: UpdateDepartmentParams) =>
    baseApi
      .patch<UpdateDepartmentResponse>('/users/me/department', params)
      .then((res) => res.data.data),
};
