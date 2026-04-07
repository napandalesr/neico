import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/hook/mutation/useAuth';

export default function AuthCallback() {
  const router = useRouter();
  const { handleLogin } = useAuth();
  const [error, setError] = useState('');

  useEffect(() => {
    const { token, user, error: queryError } = router.query;

    if (queryError) {
      setError(decodeURIComponent(queryError as string));
      return;
    }

    if (token && user && typeof token === "string") {
      try {
        const userData = JSON.parse(decodeURIComponent(user as any));
        
        handleLogin(token, userData)
        //router.push('/descubrir');
      } catch (err) {
        setError('Error procesando la autenticación');
      }
    }
  }, [router]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-600">
          <h1>Error de autenticación</h1>
          <p>{error}</p>
          <button onClick={() => router.push('/auth')}>
            Volver al login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-blue-600">
        <h1>Procesando autenticación...</h1>
        <p>Por favor espera...</p>
      </div>
    </div>
  );
}