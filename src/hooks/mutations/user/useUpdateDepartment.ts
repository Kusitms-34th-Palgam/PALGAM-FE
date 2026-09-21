import { useMutation } from '@tanstack/react-query';
import { userService } from '@/api/userService';
import { useAuthStore } from '@/stores/authStore';

export const useUpdateDepartment = () => {
  const updateBusinessDivision = useAuthStore(
    (state) => state.updateBusinessDivision
  );

  return useMutation({
    mutationFn: userService.patchDepartment,
    onSuccess: (data) => updateBusinessDivision(data.businessDivision),
  });
};
