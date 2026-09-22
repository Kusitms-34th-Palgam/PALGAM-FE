import { baseApi } from '@/api/baseApi';
import type {
  UpdateDepartmentParams,
  UpdateDepartmentResponse,
} from '@/types/user/department';
import type { RecentViewListResponse } from '@/types/users/recentViews';

export const userService = {
  patchDepartment: (params: UpdateDepartmentParams) =>
    baseApi
      .patch<UpdateDepartmentResponse>('/users/me/department', params)
      .then((res) => res.data.data),
  getRecentViews: () =>
    baseApi
      .get<RecentViewListResponse>('/users/me/recent-signals')
      .then((res) => res.data.data),
};
