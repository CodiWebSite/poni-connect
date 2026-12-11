CREATE OR REPLACE FUNCTION public.can_view_gate_presence(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.has_role(_user_id, 'super_admin')
    OR EXISTS (SELECT 1 FROM public.gate_presence_access WHERE user_id = _user_id)
    OR EXISTS (SELECT 1 FROM public.profiles WHERE user_id = _user_id AND department = 'Serviciul Administrativ')
$$;