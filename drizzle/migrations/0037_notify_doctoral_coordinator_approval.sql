CREATE OR REPLACE FUNCTION public.notify_doctoral_coordinator_approval()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NEW.status <> 'active' OR NEW.coordinator_user_id IS NULL OR NEW.coordinator_user_id = NEW.user_id THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' THEN
    IF OLD.status NOT IN ('pending', 'changes_requested') THEN RETURN NEW; END IF;
  ELSIF NEW.reviewed_at IS NULL THEN
    RETURN NEW;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.doctoral_coordinators c WHERE c.user_id = NEW.coordinator_user_id AND c.is_active) THEN RETURN NEW; END IF;
  INSERT INTO public.notifications(user_id,title,message,type,related_type,related_id)
  SELECT NEW.coordinator_user_id, 'Doctorand aprobat',
    format('Cererea de înscriere a doctorandului %s a fost aprobată. Nu mai este în așteptare și are acum acces la Spațiul Doctoral. Sunteți conducătorul de doctorat alocat.', NEW.full_name),
    'success', 'doctoral_approval', NEW.id
  WHERE NOT EXISTS (SELECT 1 FROM public.notifications n WHERE n.user_id = NEW.coordinator_user_id AND n.related_type = 'doctoral_approval' AND n.related_id = NEW.id);
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.notify_doctoral_coordinator_approval() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER notify_doctoral_coordinator_approval
AFTER INSERT OR UPDATE OF status ON public.doctoral_profiles
FOR EACH ROW EXECUTE FUNCTION public.notify_doctoral_coordinator_approval();