CREATE OR REPLACE FUNCTION public.enforce_leave_balance_on_request()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _year int := EXTRACT(year FROM (now() AT TIME ZONE 'Europe/Bucharest'))::int;
  _available int;
  _reserved int;
BEGIN
  IF COALESCE(NEW.is_demo, false) OR NEW.epd_id IS NULL OR NEW.status::text NOT LIKE 'pending%' THEN
    RETURN NEW;
  END IF;

  -- Serialize concurrent submissions of the same employee.
  PERFORM 1 FROM public.employee_personal_data WHERE id = NEW.epd_id FOR UPDATE;

  SELECT GREATEST(0, COALESCE(e.total_leave_days, 0) - COALESCE(e.used_leave_days, 0))
       + COALESCE((SELECT SUM(GREATEST(0, c.remaining_days)) FROM public.leave_carryover c
                   WHERE c.employee_personal_data_id = e.id AND c.to_year = _year AND c.closed_at IS NULL), 0)
       + COALESCE((SELECT SUM(b.bonus_days) FROM public.leave_bonus b
                   WHERE b.employee_personal_data_id = e.id AND b.year = _year), 0)
    INTO _available
  FROM public.employee_personal_data e WHERE e.id = NEW.epd_id;

  SELECT COALESCE(SUM(r.working_days), 0) INTO _reserved
  FROM public.leave_requests r
  WHERE r.epd_id = NEW.epd_id AND r.id <> NEW.id
    AND NOT COALESCE(r.is_demo, false)
    AND r.status::text LIKE 'pending%';

  IF COALESCE(NEW.working_days, 0) > GREATEST(0, COALESCE(_available, 0) - _reserved) THEN
    RAISE EXCEPTION 'Sold de concediu insuficient: % zile disponibile, din care % în cereri în așteptare. Zilele anului următor nu pot fi folosite înainte de deschiderea lui.',
      COALESCE(_available, 0), _reserved
      USING ERRCODE = 'check_violation';
  END IF;

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.enforce_leave_balance_on_request() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_enforce_leave_balance_on_request ON public.leave_requests;
CREATE TRIGGER trg_enforce_leave_balance_on_request
BEFORE INSERT ON public.leave_requests
FOR EACH ROW EXECUTE FUNCTION public.enforce_leave_balance_on_request();