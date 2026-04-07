import { callApi } from "@/types/api-call";
import { UserResponseType, UserType } from "@/types/user";

export const getByEmail = async (
  email: string,
  token: string
): Promise<{user?: UserResponseType, message: string, status?: string}> => {
  try {
    const response = await callApi({
      token,
      url: `/users/email/${email}`,
      method: "GET",
    }) as UserResponseType;

    return {
      user: response,
      message: ''
    };
  } catch (error: any) {
    console.error("Login error:", error);
    return {
      status: error.statusCode,
      message: error.message
    }
  }
}

export const createUser = async (
  formData: Partial<UserType>, 
  localPassword: string,
  token: string): Promise<{ success: boolean; error?: string, status?: string, message?: string }> => {
  try {
    const { terms, ...data } = formData;
    const dataToSend = prepareFormData(data, localPassword);

    const response = await callApi({
      token,
      url: `/users/register`,
      method: "POST",
      headers: { "Content-Type": "multipart/form-data" },
      data: dataToSend
    });
    console.log("response", response);
    
    return { success: true };
    
  } catch (error: any) {
    console.error("Register error:", error);
    return {
      success: false,
      status: error.statusCode,
      message: error.message
    }
  }
}


const prepareFormData = (formData: Partial<UserType>, localPassword: string): FormData | Record<string, any> => {
    const formDataToSend = new FormData();

    const keysToExclude = ['wantsChildren', 'hasChildren', 'pets', 'gender', 'genderIdentity', 'sexualOrientation', 'relationshipType', 'relationshipModel', 'smokes', 'drinks', 'education'];
    
    Object.entries(formData).forEach(([key, value]) => {
      if(keysToExclude.includes(key)) return;
      if (value !== undefined && value !== null && key !== 'profilePhoto' && key !== 'photos') {
        if (typeof value === 'boolean') {
          formDataToSend.append(key, value ? 'true' : 'false');
        } else if (key === 'interests') {
          const newValue = value as number[];
          formDataToSend.append('interests', `[${newValue.join(',')}]`);
        } else {
          formDataToSend.append(key, value.toString());
        }
      }
    });
    
    formDataToSend.append('password', localPassword);
    
    if (formData.profilePhoto instanceof File) {
      formDataToSend.append('profilePhoto', formData.profilePhoto);
    }
    
    if (formData.photos && Array.isArray(formData.photos)) {
      formData.photos.forEach((photo, index) => {
        if (photo instanceof File) {
          formDataToSend.append(`photos`, photo);
        }
      });
    }
    
    return formDataToSend;
  }
