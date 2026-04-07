import { GeolocationStateType } from '@/types/geolocation';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface GeolocationState {
  geolocation: GeolocationStateType
}

const initialState: GeolocationState = {
  geolocation: {
    coordenadas: null,
    cargando: true,
    error: null
  }
}

const geolocationSlice = createSlice({
  name: 'geolocation',
  initialState,
  reducers: {
    setGeolocation: (state, action: PayloadAction<GeolocationStateType>) => {
      state.geolocation = action.payload;
    }
  }
});

export const {
  setGeolocation
} = geolocationSlice.actions;

export default geolocationSlice.reducer;