export const formatRelativeDate = (dateStr: string): string => {
  const [day, month, year] = dateStr.split('/').map(Number)

  const targetDate: Date = new Date(year, month - 1, day)
  const today: Date = new Date()

  // Normalizar horas para evitar errores por timezone
  targetDate.setHours(0, 0, 0, 0)
  today.setHours(0, 0, 0, 0)

  const diffTime: number = targetDate.getTime() - today.getTime()
  const diffDays: number = Math.round(diffTime / (1000 * 60 * 60 * 24))

  // PASADO
  if (diffDays < 0) {
    const daysAgo: number = Math.abs(diffDays)
    return daysAgo === 1 ? 'hace 1 día' : `hace ${daysAgo} días`
  }

  // PRESENTE / FUTURO CERCANO
  if (diffDays === 0) return 'hoy'
  if (diffDays === 1) return 'mañana'
  if (diffDays <= 7) return `en ${diffDays} días`

  // FUTURO LEJANO
  return `el ${day} de ${targetDate.toLocaleDateString('es-ES', {
    month: 'long',
  })}`
}


export const calculateAge = (birthDate: string): number => {
  if(birthDate === "") return 0; 
  const birth = new Date(birthDate);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
};
