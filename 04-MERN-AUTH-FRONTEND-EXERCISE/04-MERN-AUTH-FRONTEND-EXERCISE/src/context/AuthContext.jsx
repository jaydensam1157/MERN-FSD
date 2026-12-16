import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { setUnauthorizedHandler } from "../api/axiosClient";
import { getMe, loginUser, logoutUser, registerUser } from "../api/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;

    getMe({ skipUnauthorized: true })
      .then((res) => {
        if (cancelled) return;
        setUser(res.data.data);
        setStatus("authenticated");
      })
      .catch(() => {
        if (cancelled) return;
        setUser(null);
        setStatus("guest");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null);
      setStatus("guest");
      navigate("/login", {
        replace: true,
        state: { message: "Session expired. Please log in again.", kind: "error" },
      });
    });

    return () => setUnauthorizedHandler(null);
  }, [navigate]);

  const register = useCallback((body) => registerUser(body), []);

  const login = useCallback(async (email, password) => {
    const res = await loginUser({ email, password });
    setUser(res.data.data);
    setStatus("authenticated");
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } catch {
      setUser(null);
    } finally {
      setUser(null);
      setStatus("guest");
    }
  }, []);

  const reloadProfile = useCallback(async () => {
    const res = await getMe();
    setUser(res.data.data);
    setStatus("authenticated");
  }, []);

  const value = useMemo(
    () => ({ user, status, register, login, logout, reloadProfile }),
    [user, status, register, login, logout, reloadProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
