
export type AuthFormState = {
  message: string;
  success?: boolean;
  errors?: {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  };
};
