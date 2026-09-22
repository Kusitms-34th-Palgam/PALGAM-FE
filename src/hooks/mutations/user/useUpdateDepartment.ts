import { useMutation } from '@tanstack/react-query';
import { userService } from '@/api/userService';
import { useAuthStore } from '@/stores/authStore';
import { BUSINESS_DIVISION_LABELS } from '@/types/businessDivision';

export const useUpdateDepartment = () => {
  const updateBusinessDivision = useAuthStore(
    (state) => state.updateBusinessDivision
  );

  return useMutation({
    mutationFn: userService.patchDepartment,
    onSuccess: (data) => {
      if (data.businessDivision in BUSINESS_DIVISION_LABELS) {
        updateBusinessDivision(data.businessDivision);
      }
    },
  });
};
