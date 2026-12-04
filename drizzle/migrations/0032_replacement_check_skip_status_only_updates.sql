CREATE OR REPLACE FUNCTION public.validate_leave_replacement_availability()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.replacement_epd_id IS NULL OR NEW.status = 'rejected' OR COALESCE(NEW.is_demo, false) THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'UPDATE'
     AND NEW.replacement_epd_id IS NOT DISTINCT FROM OLD.replacement_epd_id
     AND NEW.start_date IS NOT DISTINCT FROM OLD.start_date
     AND NEW.end_date IS NOT DISTINCT FROM OLD.end_date THEN
    RETURN NEW;
  END IF;

  IF public.has_leave_replacement_conflict(NEW.replacement_epd_id, NEW.start_date, NEW.end_date, NEW.id) THEN
    RAISE EXCEPTION 'Înlocuitorul selectat are deja un concediu aprobat sau în așteptare care se suprapune cu perioada cererii.'
      USING ERRCODE = 'check_violation';
  END IF;

  RETURN NEW;
END;
$$;