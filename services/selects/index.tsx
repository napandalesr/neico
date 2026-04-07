import { callApi } from "@/types/api-call"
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

export const getInterests = async (token: string) => {
  try {
    const response = await callApi({
      token,
      url: `/selects/interests`,
      method: "GET",
    }) as categorySelect[];

    return response;
  } catch (error: any) {
    return {
      status: error.statusCode,
      message: error.message
    }
  }
}

export const getGender = async (token: string) => {
  try {
    const response = await callApi({
      token,
      url: `/selects/gender`,
      method: "GET",
    }) as GenderSelect[];

    return response;
  } catch (error: any) {
    return {
      status: error.statusCode,
      message: error.message
    }
  }
}

export const getGenderEntity = async (token: string) => {
  try {
    const response = await callApi({
      token,
      url: `/selects/gender-identity`,
      method: "GET",
    }) as GenderSelect[];

    return response;
  } catch (error: any) {
    return {
      status: error.statusCode,
      message: error.message
    }
  }
}

export const getEducation = async (token: string) => {
  try {
    const response = await callApi({
      token,
      url: `/selects/education`,
      method: "GET",
    }) as EducationSelect[];

    return response;
  } catch (error: any) {
    return {
      status: error.statusCode,
      message: error.message
    }
  }
}

export const getSexualOrientation = async (token: string) => {
  try {
    const response = await callApi({
      token,
      url: `/selects/sexual-orientation`,
      method: "GET",
    }) as SexualOrientationSelect[];

    return response;
  } catch (error: any) {
    return {
      status: error.statusCode,
      message: error.message
    }
  }
}

export const getRelationshipModel = async (token: string) => {
  try {
    const response = await callApi({
      token,
      url: `/selects/relationship-model`,
      method: "GET",
    }) as RelationshipModelSelect[];

    return response;
  } catch (error: any) {
    return {
      status: error.statusCode,
      message: error.message
    }
  }
}

export const getHabits = async (token: string) => {
  try {
    const response = await callApi({
      token,
      url: `/selects/habits`,
      method: "GET",
    }) as HabitsSelect[];

    return response;
  } catch (error: any) {
    return {
      status: error.statusCode,
      message: error.message
    }
  }
}

export const getRelationshipType = async (token: string) => {
  try {
    const response = await callApi({
      token,
      url: `/selects/relationship-type`,
      method: "GET",
    }) as RelationshipTypeSelect[];

    return response;
  } catch (error: any) {
    return {
      status: error.statusCode,
      message: error.message
    }
  }
}

export const getReligion = async (token: string) => {
  try {
    const response = await callApi({
      token,
      url: `/selects/religion`,
      method: "GET",
    }) as ReligionSelect[];

    return response;
  } catch (error: any) {
    return {
      status: error.statusCode,
      message: error.message
    }
  }
}

export const getPets = async (token: string) => {
  try {
    const response = await callApi({
      token,
      url: `/selects/pets`,
      method: "GET",
    }) as PetsSelect[];

    return response;
  } catch (error: any) {
    return {
      status: error.statusCode,
      message: error.message
    }
  }
}

export const getWantsChildren = async (token: string) => {
  try {
    const response = await callApi({
      token,
      url: `/selects/wants-children`,
      method: "GET",
    }) as WantsChildrenSelect[];

    return response;
  } catch (error: any) {
    return {
      status: error.statusCode,
      message: error.message
    }
  }
}

export const getHasChildren = async (token: string) => {
  try {
    const response = await callApi({
      token,
      url: `/selects/has-children`,
      method: "GET",
    }) as HasChildrenSelect[];
    return response;
  } catch (error: any) {
    return {
      status: error.statusCode,
      message: error.message
    }
  }
}