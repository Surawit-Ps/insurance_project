export interface User {
  email: string;
  name?: string;
}

export interface AuthResponse {
  message: string;
  user: User;
}
