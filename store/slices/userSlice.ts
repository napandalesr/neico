import { UserResponseType } from '@/types/user';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  data: UserResponseType | null;
}

const initialState: UserState = {
  data: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserResponseType>) => {
      state.data = action.payload;
    },
    clearUser: (state) => {
      state.data = null;
    },
    changeProfilePhoto: (state, action: PayloadAction<File>) => {
      if (state.data) {
        state.data.profilePhoto = action.payload;
      }
    }
  },
});

export const { setUser, clearUser, changeProfilePhoto } = userSlice.actions;
export default userSlice.reducer;