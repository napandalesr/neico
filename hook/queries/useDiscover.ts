import { getDiscover } from "@/services/discover";
import { UserResponseType } from "@/types/user";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react"

export const useDiscover = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [userDiscover, setUserDiscover] = useState<UserResponseType[]>([]);
  const { data: session } = useSession();

  const discover = async (token: string) => {
    const response = await getDiscover(token);
    if (Array.isArray(response)) {
      setUserDiscover(response as UserResponseType[])
      return response;
    }
    return;
  }

  const nextPhoto = () => {
    if (userDiscover[currentIndex] && currentPhoto < (userDiscover[currentIndex]?.photos?.length ?? 0) - 1) {
      setCurrentPhoto(prev => prev + 1);
    }
  };

  const prevPhoto = () => {
    if (currentPhoto > 0) {
      setCurrentPhoto(prev => prev - 1);
    }
  };

  const nextUser = () => {
    if (currentIndex < userDiscover.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  useEffect(() => {
    if (session) {
      if (session?.accessToken) {
        discover(session?.accessToken);
      }
    }
  }, [session]);

  useEffect(() => {
    console.log("userDiscover", userDiscover);
    
  }, [userDiscover]);

  return {
    nextPhoto,
    prevPhoto,
    nextUser,
    userDiscover,
    currentPhoto,
    currentIndex
  }
}
