import { useEffect } from "react"
import { useSession } from "next-auth/react";

import { 
  getEducation, 
  getGender, 
  getGenderEntity, 
  getHabits, 
  getHasChildren, 
  getInterests, 
  getPets, 
  getRelationshipModel, 
  getRelationshipType, 
  getReligion, 
  getSexualOrientation, 
  getWantsChildren 
} from "@/services/selects";

import { 
  categorySelect, 
  EducationSelect, 
  GenderSelect, 
  HabitsSelect, 
  HasChildrenSelect, 
  PetsSelect, 
  RelationshipModelSelect, 
  RelationshipTypeSelect, 
  ReligionSelect, 
  SexualOrientationSelect, 
  WantsChildrenSelect 
} from "@/types/selet";

import { 
  setEducation, 
  setGender, 
  setGenderEntity, 
  setHabits, 
  setHasChildren, 
  setInterests, 
  setPets, 
  setRelationshipModel, 
  setRelationshipType, 
  setReligion, 
  setSexualOrientation, 
  setWantsChildren 
} from "@/store/slices/selectsSlice";
import { useAppDispatch, useAppSelector } from "../store/useAppDispatch";

export const useSelects = () => {
  const { data: session } = useSession();
  const dispatch = useAppDispatch();
  const { 
    gender, 
    interests, 
    relationshipModel, 
    relationshipType, 
    genderEntity, 
    sexualOrientation, 
    habits, 
    education, 
    religion, 
    pets, 
    wantsChildren, 
    hasChildren 
  } = useAppSelector((state) => state.selects);

  const handleInterests = async (token: string) => {
    if(interests.length > 0) return;
    const response = await getInterests(token);
    if (Array.isArray(response)) {
      dispatch(setInterests(response as categorySelect[]));
      return response;
    }
    return;
  }

  const handleRelationshipModel = async (token: string) => {
    if(relationshipModel.length > 0) return;
    const response = await getRelationshipModel(token);
    if (Array.isArray(response)) {
      dispatch(setRelationshipModel(response as RelationshipModelSelect[]))
      return response;
    }
    return;
  }

  const handleGender = async (token: string) => {
    if(gender.length > 0) return;
    const response = await getGender(token);
    if (Array.isArray(response)) {
      dispatch(setGender(response as GenderSelect[]));
      return response;
    }
    return;
  }

  const handleGenderEntity = async (token: string) => {
    if(genderEntity.length > 0) return;
    const response = await getGenderEntity(token);
    if (Array.isArray(response)) {
      dispatch(setGenderEntity(response as GenderSelect[]));
      return response;
    }
    return;
  }

  const handleHabits = async (token: string) => {
    if(habits.length > 0) return;
    const response = await getHabits(token);
    if (Array.isArray(response)) {
      dispatch(setHabits(response as HabitsSelect[]));
      return response;
    }
    return;
  }

  const handleSexualOrientation = async (token: string) => {
    if(sexualOrientation.length > 0) return;
    const response = await getSexualOrientation(token);
    if (Array.isArray(response)) {
      dispatch(setSexualOrientation(response as SexualOrientationSelect[]));
      return response;
    }
    return;
  }

  const handleRelationshipType = async (token: string) => {
    if(relationshipType.length > 0) return;
    const response = await getRelationshipType(token);
    if (Array.isArray(response)) {
      dispatch(setRelationshipType(response as RelationshipTypeSelect[]));
      return response;
    }
    return;
  }

  const handleEducationType = async (token: string) => {
    if(education.length > 0) return;
    const response = await getEducation(token);
    if (Array.isArray(response)) {
      dispatch(setEducation(response as EducationSelect[]));
      return response;
    }
    return;
  }

  const handleReligion = async (token: string) => {
    if(religion.length > 0) return;
    const response = await getReligion(token);
    if (Array.isArray(response)) {
      dispatch(setReligion(response as ReligionSelect[]));
      return response;
    }
  }

  const handlePets = async (token: string) => {
    if(pets.length > 0) return;
    const response = await getPets(token);
    if (Array.isArray(response)) {
      dispatch(setPets(response as PetsSelect[]));
      return response;
    }
  }

  const handleWantsChildren = async (token: string) => {
    if(wantsChildren.length > 0) return;
    const response = await getWantsChildren(token);
    if (Array.isArray(response)) {
      dispatch(setWantsChildren(response as WantsChildrenSelect[]));
      return response;
    }
    return;
  }

  const handleHasChildren = async (token: string) => {
    if(hasChildren.length > 0) return;
    const response = await getHasChildren(token);
    if (Array.isArray(response)) {
      dispatch(setHasChildren(response as HasChildrenSelect[]));
      return response;
    }
    return;
  }

  useEffect(() => {
    if (session) {
      if (session?.accessToken) {
        handleInterests(session?.accessToken);
        handleGender(session?.accessToken);
        handleRelationshipModel(session?.accessToken);
        handleRelationshipType(session?.accessToken);
        handleGenderEntity(session?.accessToken);
        handleSexualOrientation(session?.accessToken);
        handleHabits(session?.accessToken);
        handleEducationType(session?.accessToken);
        handleReligion(session?.accessToken);
        handlePets(session?.accessToken);
        handleWantsChildren(session?.accessToken);
        handleHasChildren(session?.accessToken);
      }
    }
  }, [session]);

  return { 
    gender, 
    genderEntity, 
    interests, 
    relationshipModel, 
    relationshipType, 
    sexualOrientation, 
    habits, 
    education, 
    religion, 
    pets, 
    wantsChildren, 
    hasChildren 
  };
}
