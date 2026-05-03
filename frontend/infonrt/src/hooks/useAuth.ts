import { useState } from "react";
import { login, LoginPayload } from "@/services/auth.service";

export default function useAuth() {
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signIn = async (payload: LoginPayload) => {
    try {
      setLoading(true);
      const result = await login(payload);
      setUser(result.user);
      setError(null);
      return result;
    } catch (err) {
      setError((err as Error).message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { user, loading, error, signIn };
}
