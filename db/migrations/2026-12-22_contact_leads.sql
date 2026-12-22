-- Solicitudes del formulario «Agenda un diagnóstico» (/contact).
-- El código escribía en esta tabla desde el rediseño, pero nunca se había creado:
-- cada envío fallaba. Se leen en /admin, pestaña «Contactos».
CREATE TABLE IF NOT EXISTS public.contact_leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT,
    domain TEXT,
    message TEXT NOT NULL,
    lang TEXT NOT NULL DEFAULT 'es',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Datos personales: solo el servidor (service role) lee y escribe.
ALTER TABLE public.contact_leads ENABLE ROW LEVEL SECURITY;
