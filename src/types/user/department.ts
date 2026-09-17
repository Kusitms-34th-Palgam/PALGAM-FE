export type UpdateDepartmentParams = {
  businessDivision: string;
};

export type UpdateDepartmentResponse = {
  success: boolean;
  data: {
    businessDivision: string;
  };
};
