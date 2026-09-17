import { useMutation } from '@tanstack/react-query';
import { userService } from '@/api/userService';
import { useAuthStore } from '@/stores/authStore';
import { BUSINESS_DIVISION_BY_LABEL } from '@/types/businessDivision';

export const useUpdateDepartment = () => {
  const updateBusinessDivision = useAuthStore(
    (state) => state.updateBusinessDivision
  );

  return useMutation({
    mutationFn: userService.patchDepartment,
    onSuccess: (data) => {
      const businessDivision =
        BUSINESS_DIVISION_BY_LABEL[data.businessDivision];
      if (businessDivision) updateBusinessDivision(businessDivision);
    },
  });
};
