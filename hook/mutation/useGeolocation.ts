'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/useAppDispatch';
import { setGeolocation } from '@/store/slices/geolocationSlice';

export const useGeolocation = (options?: PositionOptions) => {
  const dispatch = useAppDispatch();
  const {
    geolocation
  } = useAppSelector((state) => state.geolocation);

  useEffect(() => {
    if (!navigator.geolocation) {
      dispatch(setGeolocation({
        coordenadas: null,
        cargando: false,
        error: 'Geolocalización no soportada'
      }));
      return;
    }
    
    if(geolocation.coordenadas) return;

    const successHandler = (position: GeolocationPosition) => {
      dispatch(setGeolocation({
        coordenadas: {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        },
        cargando: false,
        error: null
      }));
    };

    const errorHandler = (error: GeolocationPositionError) => {
      dispatch(setGeolocation({
        coordenadas: null,
        cargando: false,
        error: error.message
      }));
    };

    navigator.geolocation.getCurrentPosition(
      successHandler,
      errorHandler,
      options
    );

    const watchId = navigator.geolocation.watchPosition(
      successHandler,
      errorHandler,
      options
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, [options]);

  return geolocation;
};