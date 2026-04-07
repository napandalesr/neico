import { EducationSelect, GenderIdentitySelect, GenderSelect, HabitsSelect, PetsSelect, RelationshipTypeSelect, ReligionSelect, SexualOrientationSelect, WantsChildrenSelect } from "./selet";

export type UserType = {
  id?: number;
  name: string;
  email: string;
  phone?: string;
  birthDate?: string;
  profilePhoto?: File | null;
  photos?: File[] | PhotoType[];
  occupation?: string;
  education?: string;
  educationId: number;
  bio?: string;
  height?: number
  gender?: 'male' | 'female' | 'intersex' | 'prefer-not';
  genderId?: number;
  genderIdentity?: 'man' | 'women' | 'no-binary' | 'fluid-gender' | 'agender' | 'other' | 'prefer-not';
  genderIdentityId?: number;
  sexualOrientation?: 'heterosexual' | 'heterosexual' | 'gay' | 'lesbiana' | 'bisexual' | 'pansexual' | 'queer' | 'other' | 'prefer-not';
  sexualOrientationId?: number;
  relationshipType?: 'casual' | 'serious' | 'friendship' | 'any';
  relationshipTypeId?: number;
  relationshipModel?: 'monogamy' | 'ethical-non-monogamy' | 'polyamory' | 'open-relationship';
  relationshipModelId?: number;
  interests?: number[]
  terms: boolean;
  wantsChildren?: "yes" | "no" | "maybe";
  wantsChildrenId?: number;
  hasChildren?: string | number;
  hasChildrenId: number;
  smokes?: "never" | "occasionally" | "frequently";
  smokesId?: number;
  drinks?: "never" | "occasionally" | "frequently";
  drinksId?: number;
  religion?: string;
  religionId?: number;
  pets?: string;
  petsId?: number;
  status?: number;
}

export type UserResponseType = {
  id?: number;
  name: string;
  email: string;
  phone?: string;
  birthDate?: string;
  profilePhoto?: File | null;
  photos: PhotoType[];
  sexualOrientation?: SexualOrientationSelect;
  occupation?: string;
  education?: EducationSelect;
  bio?: string;
  gender?: GenderSelect;
  genderIdentity: GenderIdentitySelect;
  relationshipType?: RelationshipTypeSelect;
  terms: boolean;
  wantsChildren?: WantsChildrenSelect;
  hasChildren?: string | number;
  smokes?: HabitsSelect;
  drinks?: HabitsSelect;
  religion?: ReligionSelect;
  pets?: PetsSelect;
  status?: number;
  interests: interestsType[];
}

export type interestsType = {
  userId: number;
  interestId: number;
  interest: {
    id: number;
    name: string;
    label: string;
    categoryId: number;
  }
}


type PhotoType = {
  id: number,
  url: string,
  status: string,
  userId: number,
  width: number,
  height: number,
  format: string,
  createdAt: string,
  type: string,
  updatedAt: string,
}