type AuthError = { status?: number; message?: string; code?: string } | null | undefined;

export function describeAuthError(error: AuthError, fallback: string) {
  if (!error) return fallback;
  if (error.status === 429) return "Too many attempts. Wait a moment and try again.";
  if (error.status === 401 || error.code === "INVALID_EMAIL_OR_PASSWORD") return "Incorrect email or password.";
  if (error.code === "USER_ALREADY_EXISTS" || error.status === 422) {
    return "An account with that email already exists. Try signing in.";
  }
  if (error.status && error.status >= 500) return "Something went wrong on our side. Please try again.";
  return fallback;
}
