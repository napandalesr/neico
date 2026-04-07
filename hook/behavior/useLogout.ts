import { signOut } from "next-auth/react";

export const useLogout = () => {
  if (!location.pathname.includes('auth')) {
    signOut({
      callbackUrl: "/auth",
    });
  }
}