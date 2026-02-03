// Basic user data returned to client
export interface UserProfile {
  id: string;
  email: string;
  name?: string;
  provider?: "local" | "google";
}

// Request body for updating profile
export interface UpdateProfileDTO {
  name?: string;
  email?: string;
}

// Change password DTO
export interface ChangePasswordDTO {
  oldPassword: string;
  newPassword: string;
}
