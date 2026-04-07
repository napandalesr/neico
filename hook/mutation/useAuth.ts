"use client";

import { useState } from "react";

import { showToast } from "nextjs-toast-notify";
import { UserResponseType, UserType } from "@/types/user";
import { getByEmail } from "@/services/users";
import { useLogout } from "../behavior/useLogout";
import { useAppDispatch, useAppSelector } from "../store/useAppDispatch";
import { setUser } from "@/store/slices/userSlice";

export const useAuth = () => {
  const [laoding, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const { data: user } = useAppSelector((state) => state.user);

  const login = async (userCurrent: UserType, accessToken: string) => {
    setLoading(true);

    if (userCurrent.email) {
      const userData = await getByEmail(userCurrent.email, accessToken);
      if (userData?.message && userData?.message !== '') {
        useLogout();
        return;
      }

      dispatch(setUser(userData.user as UserResponseType));

      return userData.user;
    }
    //await authServices.loginWithOAuth(provider);
    setLoading(false)
  }

  /**Registro con correo y contraseña */
  const register = async () => {
    /*setLoading(true);
    const newUser = await authServices.registerWithCredentials(user.email, user.password ?? "", user.name);
    if(newUser) {
      showToast.success("Registro exitos");
      setShowModalRegister(false)
    } else {
      showToast.error("Ocurrió un error al registrarse");
    }
    setLoading(false);*/
  }

  /**Cierre de sesión */
  const logout = async () => {
    //await authServices.logout();
  }

  /**Guardar credenciales de usuario autenticado */
  const handleLogin = (user: UserType, token: string) => {
    return login(user, token);
  };

  return {
    user,
    laoding,
    login,
    register,
    logout,
    handleLogin
  }
}