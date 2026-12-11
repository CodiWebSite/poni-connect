CREATE TABLE public.gate_presence_access (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.gate_presence_access ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.can_view_gate_presence(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.has_role(_user_id, 'super_admin') OR EXISTS (SELECT 1 FROM public.gate_presence_access WHERE user_id = _user_id)
$$;
REVOKE EXECUTE ON FUNCTION public.can_view_gate_presence(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.can_view_gate_presence(uuid) TO authenticated, service_role;

CREATE POLICY "gpa select" ON public.gate_presence_access FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'super_admin')));
CREATE POLICY "gpa manage" ON public.gate_presence_access FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'super_admin')));
CREATE POLICY "gpa delete" ON public.gate_presence_access FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'super_admin')));

CREATE TABLE public.after_hours_presence (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  presence_date date NOT NULL DEFAULT (now() AT TIME ZONE 'Europe/Bucharest')::date,
  expected_leave time NOT NULL,
  location text,
  reason text,
  checked_in_at timestamptz NOT NULL DEFAULT now(),
  checked_out_at timestamptz,
  checked_out_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, presence_date)
);
CREATE INDEX after_hours_presence_date_idx ON public.after_hours_presence (presence_date DESC);
ALTER TABLE public.after_hours_presence ENABLE ROW LEVEL SECURITY;

CREATE POLICY "ahp select" ON public.after_hours_presence FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.can_view_gate_presence((select auth.uid()))));
CREATE POLICY "ahp insert" ON public.after_hours_presence FOR INSERT TO authenticated
  WITH CHECK (user_id = (select auth.uid()) AND presence_date = (now() AT TIME ZONE 'Europe/Bucharest')::date);
CREATE POLICY "ahp update" ON public.after_hours_presence FOR UPDATE TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.can_view_gate_presence((select auth.uid()))))
  WITH CHECK (user_id = (select auth.uid()) OR (select public.can_view_gate_presence((select auth.uid()))));
CREATE POLICY "ahp delete" ON public.after_hours_presence FOR DELETE TO authenticated
  USING (user_id = (select auth.uid()) AND checked_out_at IS NULL);

-- Guard: users can only edit their own fields; gate staff can only set check-out.
CREATE OR REPLACE FUNCTION public.guard_after_hours_presence()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  NEW.user_id := OLD.user_id; NEW.presence_date := OLD.presence_date; NEW.checked_in_at := OLD.checked_in_at;
  IF OLD.user_id <> auth.uid() THEN
    NEW.full_name := OLD.full_name; NEW.expected_leave := OLD.expected_leave;
    NEW.location := OLD.location; NEW.reason := OLD.reason;
    IF NEW.checked_out_at IS NOT NULL AND OLD.checked_out_at IS NULL THEN NEW.checked_out_by := auth.uid(); END IF;
  ELSIF NEW.checked_out_at IS NOT NULL AND OLD.checked_out_at IS NULL THEN
    NEW.checked_out_by := auth.uid();
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER guard_after_hours_presence BEFORE UPDATE ON public.after_hours_presence
  FOR EACH ROW EXECUTE FUNCTION public.guard_after_hours_presence();