CREATE OR REPLACE FUNCTION public.guard_doctoral_profile_update() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE actor uuid := auth.uid(); allowed text[];
BEGIN
 IF actor IS NULL THEN RETURN NEW; END IF;
 IF NEW.id IS DISTINCT FROM OLD.id OR NEW.user_id IS DISTINCT FROM OLD.user_id THEN RAISE EXCEPTION 'Identitatea profilului doctoral nu poate fi schimbată'; END IF;
 IF NEW.status = 'active' AND OLD.status IS DISTINCT FROM NEW.status AND NOT EXISTS (SELECT 1 FROM auth.users WHERE id=NEW.user_id AND email_confirmed_at IS NOT NULL AND lower(split_part(email,'@',2))='icmpp.ro') THEN RAISE EXCEPTION 'Adresa instituțională trebuie confirmată înainte de aprobare'; END IF;
 IF public.can_manage_doctoral(actor) THEN RETURN NEW; END IF;
 IF OLD.coordinator_user_id=actor AND OLD.user_id<>actor THEN
   allowed := ARRAY['thesis_title','doctoral_school','study_year','expected_completion_date','progress_percent','status','updated_at'];
   IF OLD.status NOT IN ('active','suspended','completed') AND NEW.status IS DISTINCT FROM OLD.status THEN RAISE EXCEPTION 'Aprobarea inițială aparține administratorului'; END IF;
   IF NEW.status IS DISTINCT FROM OLD.status AND NEW.status NOT IN ('active','suspended','completed') THEN RAISE EXCEPTION 'Stare nepermisă pentru conducător'; END IF;
 ELSIF OLD.user_id=actor THEN
   IF OLD.status IN ('pending','changes_requested') THEN
     allowed := ARRAY['phone','doctoral_school','thesis_title','study_year','start_date','expected_completion_date','admin_notes','status','updated_at'];
     IF NEW.status NOT IN ('pending','changes_requested') THEN RAISE EXCEPTION 'Nu poți aproba propria cerere'; END IF;
   ELSIF OLD.status='active' THEN allowed := ARRAY['phone','updated_at'];
   ELSE RAISE EXCEPTION 'Profilul nu este activ'; END IF;
 ELSE RAISE EXCEPTION 'Acces interzis'; END IF;
 IF (to_jsonb(NEW)-allowed) IS DISTINCT FROM (to_jsonb(OLD)-allowed) THEN RAISE EXCEPTION 'Aceste date pot fi schimbate doar de administrator'; END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.guard_doctoral_profile_update() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER guard_doctoral_profile_update BEFORE UPDATE ON public.doctoral_profiles FOR EACH ROW EXECUTE FUNCTION public.guard_doctoral_profile_update();
CREATE OR REPLACE FUNCTION public.sync_doctoral_status_roles() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
 IF NEW.status IN ('active','completed') THEN
   DELETE FROM public.user_roles WHERE user_id=NEW.user_id AND role='doctorand_pending';
   INSERT INTO public.user_roles(user_id,role) VALUES(NEW.user_id,'doctorand') ON CONFLICT(user_id,role) DO NOTHING;
 ELSE
   DELETE FROM public.user_roles WHERE user_id=NEW.user_id AND role='doctorand';
   INSERT INTO public.user_roles(user_id,role) VALUES(NEW.user_id,'doctorand_pending') ON CONFLICT(user_id,role) DO NOTHING;
 END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.sync_doctoral_status_roles() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER sync_doctoral_status_roles AFTER INSERT OR UPDATE OF status ON public.doctoral_profiles FOR EACH ROW EXECUTE FUNCTION public.sync_doctoral_status_roles();
CREATE POLICY "Active doctorands update own phone" ON public.doctoral_profiles FOR UPDATE TO authenticated USING(user_id=auth.uid() AND status='active') WITH CHECK(user_id=auth.uid() AND status='active');
ALTER POLICY "Authors update own topics" ON public.doctoral_forum_topics USING(public.can_access_doctoral_forum(auth.uid()) AND (author_id=auth.uid() OR public.can_manage_doctoral(auth.uid()))) WITH CHECK(public.can_access_doctoral_forum(auth.uid()) AND (author_id=auth.uid() OR public.can_manage_doctoral(auth.uid())));
ALTER POLICY "Authors update own replies" ON public.doctoral_forum_replies USING(public.can_access_doctoral_forum(auth.uid()) AND (author_id=auth.uid() OR public.can_manage_doctoral(auth.uid()))) WITH CHECK(public.can_access_doctoral_forum(auth.uid()) AND (author_id=auth.uid() OR public.can_manage_doctoral(auth.uid())));
CREATE OR REPLACE FUNCTION public.guard_doctoral_content_update() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF auth.uid() IS NULL OR public.can_manage_doctoral(auth.uid()) THEN RETURN NEW; END IF;
 IF NEW.id IS DISTINCT FROM OLD.id THEN RAISE EXCEPTION 'Identitatea înregistrării nu poate fi schimbată'; END IF;
 IF TG_TABLE_NAME IN ('doctoral_forum_topics','doctoral_forum_replies','doctoral_notes') AND (to_jsonb(NEW)->'author_id') IS DISTINCT FROM (to_jsonb(OLD)->'author_id') THEN RAISE EXCEPTION 'Autorul nu poate fi schimbat'; END IF;
 IF TG_TABLE_NAME='doctoral_forum_topics' AND (to_jsonb(NEW)->'is_pinned') IS DISTINCT FROM (to_jsonb(OLD)->'is_pinned') THEN RAISE EXCEPTION 'Doar administratorul poate fixa un mesaj'; END IF;
 IF TG_TABLE_NAME='doctoral_forum_replies' AND (to_jsonb(NEW)->'topic_id') IS DISTINCT FROM (to_jsonb(OLD)->'topic_id') THEN RAISE EXCEPTION 'Discuția nu poate fi schimbată'; END IF;
 IF TG_TABLE_NAME IN ('doctoral_notes','doctoral_documents') AND (to_jsonb(NEW)->'doctoral_profile_id') IS DISTINCT FROM (to_jsonb(OLD)->'doctoral_profile_id') THEN RAISE EXCEPTION 'Documentul sau nota nu poate fi mutată'; END IF;
 IF TG_TABLE_NAME='doctoral_documents' THEN
   IF (to_jsonb(NEW)->'uploaded_by') IS DISTINCT FROM (to_jsonb(OLD)->'uploaded_by') THEN RAISE EXCEPTION 'Autorul documentului nu poate fi schimbat'; END IF;
   IF NOT EXISTS(SELECT 1 FROM public.doctoral_profiles p WHERE p.id=NEW.doctoral_profile_id AND p.coordinator_user_id=auth.uid() AND p.user_id<>auth.uid()) THEN
     IF NEW.status NOT IN ('submitted','changes_requested') OR NEW.reviewed_by IS DISTINCT FROM OLD.reviewed_by OR NEW.reviewed_at IS DISTINCT FROM OLD.reviewed_at OR NEW.review_notes IS DISTINCT FROM OLD.review_notes THEN RAISE EXCEPTION 'Nu poți valida propriul document'; END IF;
   END IF;
 END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.guard_doctoral_content_update() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER guard_doctoral_topics BEFORE UPDATE ON public.doctoral_forum_topics FOR EACH ROW EXECUTE FUNCTION public.guard_doctoral_content_update();
CREATE TRIGGER guard_doctoral_replies BEFORE UPDATE ON public.doctoral_forum_replies FOR EACH ROW EXECUTE FUNCTION public.guard_doctoral_content_update();
CREATE TRIGGER guard_doctoral_notes BEFORE UPDATE ON public.doctoral_notes FOR EACH ROW EXECUTE FUNCTION public.guard_doctoral_content_update();
CREATE TRIGGER guard_doctoral_documents BEFORE UPDATE ON public.doctoral_documents FOR EACH ROW EXECUTE FUNCTION public.guard_doctoral_content_update();
ALTER POLICY "Doctorands update own documents" ON public.doctoral_documents USING(uploaded_by=auth.uid() AND status IN ('submitted','changes_requested') AND EXISTS(SELECT 1 FROM public.doctoral_profiles p WHERE p.id=doctoral_profile_id AND p.user_id=auth.uid() AND p.status='active')) WITH CHECK(uploaded_by=auth.uid() AND status IN ('submitted','changes_requested') AND EXISTS(SELECT 1 FROM public.doctoral_profiles p WHERE p.id=doctoral_profile_id AND p.user_id=auth.uid() AND p.status='active'));
ALTER POLICY "Doctoral participants view documents" ON public.doctoral_documents USING(EXISTS(SELECT 1 FROM public.doctoral_profiles p WHERE p.id=doctoral_profile_id AND ((p.user_id=auth.uid() AND p.status IN ('active','completed')) OR p.coordinator_user_id=auth.uid() OR public.can_manage_doctoral(auth.uid()))));
ALTER POLICY "Doctoral participants view shared notes" ON public.doctoral_notes USING(EXISTS(SELECT 1 FROM public.doctoral_profiles p WHERE p.id=doctoral_profile_id AND ((visibility='shared' AND p.user_id=auth.uid() AND p.status IN ('active','completed')) OR p.coordinator_user_id=auth.uid() OR public.can_manage_doctoral(auth.uid()))));
ALTER POLICY "Doctoral participants read files" ON storage.objects USING(bucket_id='doctoral-documents' AND EXISTS(SELECT 1 FROM public.doctoral_profiles p WHERE (storage.foldername(name))[1]=p.id::text AND ((p.user_id=auth.uid() AND p.status IN ('active','completed')) OR p.coordinator_user_id=auth.uid() OR public.can_manage_doctoral(auth.uid()))));
ALTER POLICY "Doctoral participants delete files" ON storage.objects USING(bucket_id='doctoral-documents' AND EXISTS(SELECT 1 FROM public.doctoral_profiles p WHERE (storage.foldername(name))[1]=p.id::text AND ((p.user_id=auth.uid() AND p.status='active' AND NOT EXISTS(SELECT 1 FROM public.doctoral_documents d WHERE d.storage_path=name AND d.status='approved')) OR p.coordinator_user_id=auth.uid() OR public.can_manage_doctoral(auth.uid()))));