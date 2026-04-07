export type CoordenadasType = {
  idUser?: number;
  lat: number;
  lng: number;
}

export type GeolocationStateType = {
  coordenadas: CoordenadasType | null;
  cargando: boolean;
  error: string | null;
}