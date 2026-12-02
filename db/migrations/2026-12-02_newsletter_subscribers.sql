-- Personas que aceptaron recibir información de Gamificación BEM: el formulario
-- del newsletter del sitio y la casilla del login de los talleres en vivo.
-- No depende de ninguna sala: reiniciar o borrar una sala no la toca.
-- `origin` dice de dónde vino el consentimiento ('newsletter', 'taller:GABO'…).
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL UNIQUE,
    origin TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Solo el servidor (service role) lee y escribe.
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
