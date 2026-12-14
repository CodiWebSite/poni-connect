CREATE OR REPLACE FUNCTION public.get_hr_leave_requests(
  p_from date DEFAULT NULL,
  p_to date DEFAULT NULL,
  p_field text DEFAULT 'leave'
)
RETURNS SETOF public.leave_requests
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_field text := coalesce(nullif(p_field, ''), 'leave');
  v_from date := least(p_from, p_to);
  v_to date := greatest(p_from, p_to);
BEGIN
  IF NOT public.can_manage_hr(auth.uid()) THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT lr.*
  FROM public.leave_requests lr
  WHERE (lr.is_demo = false OR lr.is_demo IS NULL)
    AND (
      CASE WHEN v_field = 'submission' THEN
        (v_from IS NULL OR (lr.created_at AT TIME ZONE 'Europe/Bucharest')::date >= v_from)
        AND (v_to IS NULL OR (lr.created_at AT TIME ZONE 'Europe/Bucharest')::date <= v_to)
      ELSE
        (v_from IS NULL OR lr.end_date >= v_from)
        AND (v_to IS NULL OR lr.start_date <= v_to)
      END
    )
  ORDER BY lr.created_at DESC;
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_hr_leave_requests(date, date, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_hr_leave_requests(date, date, text) TO service_role;

DROP FUNCTION IF EXISTS public.get_hr_leave_requests();