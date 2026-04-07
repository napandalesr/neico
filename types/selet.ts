
export type categorySelect = BaseSelect & {
  interestsFields: categoryDetailType[];
};

export type categoryDetailType = BaseSelect;

export type ReligionSelect = BaseSelect;

export type WantsChildrenSelect = BaseSelect;

export type HasChildrenSelect = BaseSelect;

export type PetsSelect = BaseSelect;

export type GenderSelect = BaseSelect;

export type GenderIdentitySelect = BaseSelect;

export type EducationSelect = BaseSelect;

export type RelationshipTypeSelect = BaseSelect & {
  icon: string;
};

export type SexualOrientationSelect = BaseSelect;

export type HabitsSelect = BaseSelect;

export type RelationshipModelSelect = BaseSelect & {
  description?: string;
};

export type BaseSelect = {
  id: number;
  name: string;
  label: string;
}