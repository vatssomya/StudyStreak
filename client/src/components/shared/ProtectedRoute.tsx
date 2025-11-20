import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/context/auth-context";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const isDevelopment = process.env.NODE_ENV === 'development';

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, login } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Auto-login for development
    if (isDevelopment && !isAuthenticated) {
      login({
        name: "Developer",
        email: "dev@example.com"
      });
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/login");
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}