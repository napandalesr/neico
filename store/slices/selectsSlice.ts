import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { categorySelect, EducationSelect, GenderIdentitySelect, GenderSelect, HabitsSelect, HasChildrenSelect, PetsSelect, RelationshipModelSelect, RelationshipTypeSelect, ReligionSelect, SexualOrientationSelect, WantsChildrenSelect } from '@/types/selet';

interface SelectsState {
  relationshipModel: RelationshipModelSelect[];
  interests: categorySelect[];
  gender: GenderSelect[];
  genderEntity: GenderIdentitySelect[];
  sexualOrientation: SexualOrientationSelect[];
  habits: HabitsSelect[];
  relationshipType: RelationshipTypeSelect[];
  education: EducationSelect[];
  religion: ReligionSelect[];
  pets: PetsSelect[];
  wantsChildren: WantsChildrenSelect[];
  hasChildren: HasChildrenSelect[];
}

const initialState: SelectsState = {
  relationshipModel: [],
  interests: [],
  genderEntity: [],
  sexualOrientation: [],
  habits: [],
  gender: [],
  relationshipType: [],
  education: [],
  religion: [],
  pets: [],
  wantsChildren: [],
  hasChildren: [],
};

const selectsSlice = createSlice({
  name: 'selects',
  initialState,
  reducers: {
    setRelationshipModel: (state, action: PayloadAction<RelationshipModelSelect[]>) => {
      state.relationshipModel = action.payload;
    },
    setInterests: (state, action: PayloadAction<categorySelect[]>) => {
      state.interests = action.payload;
    },
    setGender: (state, action: PayloadAction<GenderSelect[]>) => {
      state.gender = action.payload;
    },
    setRelationshipType: (state, action: PayloadAction<RelationshipTypeSelect[]>) => {
      state.relationshipType = action.payload;
    },
    setGenderEntity: (state, action: PayloadAction<GenderIdentitySelect[]>) => {
      state.genderEntity = action.payload;
    },
    setSexualOrientation: (state, action: PayloadAction<SexualOrientationSelect[]>) => {
      state.sexualOrientation = action.payload;
    },
    setHabits: (state, action: PayloadAction<HabitsSelect[]>) => {
      state.habits = action.payload;
    },
    setEducation: (state, action: PayloadAction<EducationSelect[]>) => {
      state.education = action.payload;
    },
    setReligion: (state, action: PayloadAction<ReligionSelect[]>) => {
      state.religion = action.payload;
    },
    setPets: (state, action: PayloadAction<PetsSelect[]>) => {
      state.pets = action.payload;
    },
    setWantsChildren: (state, action: PayloadAction<WantsChildrenSelect[]>) => {
      state.wantsChildren = action.payload;
    },
    setHasChildren: (state, action: PayloadAction<HasChildrenSelect[]>) => {
      state.hasChildren = action.payload;
    }
  }
});

export const {
  setRelationshipModel,
  setInterests,
  setGender,
  setRelationshipType,
  setGenderEntity,
  setSexualOrientation,
  setHabits,
  setEducation,
  setReligion,
  setPets,
  setWantsChildren,
  setHasChildren
} = selectsSlice.actions;

export default selectsSlice.reducer;