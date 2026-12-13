let sesion = null;

const iniciarSesion = async (email, password) => {
  const respuesta = await fetch(
    `${SUPABASE_URL}/auth/v1/token?grant_type=password`,
    {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    },
  );

  if (!respuesta.ok) {
    throw new Error('Email o contraseña incorrectos');
  }

  sesion = await respuesta.json();
  return sesion;
};

const headersAutenticados = () => ({
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${sesion.access_token}`,
  'Content-Type': 'application/json',
});

const cerrarSesion = async () => {
  if (!sesion) {
    return;
  }

  try {
    await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
      method: 'POST',
      headers: headersAutenticados(),
    });
  } catch (error) {
    console.error(error);
  }

  sesion = null;
};
