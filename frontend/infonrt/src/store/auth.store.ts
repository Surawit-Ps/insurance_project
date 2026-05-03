export interface AuthState {
  user: { email: string } | null;
}

const authState: AuthState = {
  user: null,
};

export function getAuthUser() {
  return authState.user;
}

export function setAuthUser(user: { email: string } | null) {
  authState.user = user;
}
