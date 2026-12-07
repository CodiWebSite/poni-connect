import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { differenceInCalendarDays, format, parseISO } from 'date-fns';
import { ro } from 'date-fns/locale';
import { BookOpenCheck, CalendarClock, Download, FileUp, GraduationCap, MessageCircle, Upload } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useUserRole } from '@/hooks/useUserRole';
import MainLayout from '@/components/layout/MainLayout';
import PageHeader from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { doctoralFileError } from '@/utils/doctoralDocuments';
import DoctoralWelcome from '@/components/doctoral/DoctoralWelcome';

type DoctoralProfile = { id: string; full_name: string; user_id: string; thesis_title: string | null; coordinator_name: string | null; doctoral_school: string | null; study_year: number | null; expected_completion_date: string | null; progress_percent: number; status: string };
type Milestone = { id: string; title: string; description: string | null; due_date: string | null; status: string };
type DocumentRow = { id: string; title: string; file_name: string; storage_path: string; review_notes: string | null; status: string; created_at: string };

const statusLabel: Record<string, string> = { pending: 'În așteptare', submitted: 'Trimis', approved: 'Aprobat', changes_requested: 'Completări', overdue: 'Depășit', rejected: 'Respins' };

const MANAGER_ROLES = ['super_admin', 'hr', 'sef_srus', 'director_institut', 'director_adjunct', 'secretar_stiintific'];

const DoctoralDashboard = () => {
  const { user } = useAuth();
  const { role, hasDoctoralAccess, loading: roleLoading } = useUserRole();
  const isManager = !!role && MANAGER_ROLES.includes(role);
  const [profile, setProfile] = useState<DoctoralProfile | null>(null);
  const [allProfiles, setAllProfiles] = useState<(DoctoralProfile & { full_name: string | null })[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [documents, setDocuments] = useState<DocumentRow[]>([]);
  const [feedback, setFeedback] = useState<{ id: string; body: string; created_at: string }[]>([]);
  const [uploading, setUploading] = useState(false);
  const [documentTitle, setDocumentTitle] = useState('');
  const [loadError, setLoadError] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    if (!user || roleLoading) return;
    setLoadError(false);
    try {
    let profileData: DoctoralProfile | null = null;
    if (isManager) {
      const { data, error } = await supabase.from('doctoral_profiles').select('id,full_name,user_id,thesis_title,coordinator_name,doctoral_school,study_year,expected_completion_date,progress_percent,status').order('full_name');
      if (error) throw error;
      const list = (data || []) as (DoctoralProfile & { full_name: string | null })[];
      setAllProfiles(list);
      profileData = list.find((item) => item.id === selectedId) || list[0] || null;
      if (profileData) setSelectedId(profileData.id);
    } else {
      const { data, error } = await supabase.from('doctoral_profiles').select('id,full_name,user_id,thesis_title,coordinator_name,doctoral_school,study_year,expected_completion_date,progress_percent,status').eq('user_id', user.id).maybeSingle();
      if (error) throw error;
      profileData = data;
    }
    setProfile(profileData);
    if (!profileData) { setMilestones([]); setDocuments([]); setFeedback([]); return; }
    const results = await Promise.all([
      supabase.from('doctoral_milestones').select('id,title,description,due_date,status').eq('doctoral_profile_id', profileData.id).order('due_date'),
      supabase.from('doctoral_documents').select('id,title,file_name,storage_path,review_notes,status,created_at').eq('doctoral_profile_id', profileData.id).order('created_at', { ascending: false }),
      supabase.from('doctoral_notes').select('id,body,created_at').eq('doctoral_profile_id', profileData.id).eq('visibility', 'shared').order('created_at', { ascending: false }),
    ]);
    const failure = results.find((result) => result.error)?.error;
    if (failure) throw failure;
    setMilestones(results[0].data || []); setDocuments(results[1].data || []); setFeedback(results[2].data || []);
    } catch { setLoadError(true); setDocuments([]); setMilestones([]); setFeedback([]); }
    finally { setLoading(false); }
  }, [user, isManager, selectedId, roleLoading]);

  useEffect(() => { loadData(); }, [loadData]);
  const nextMilestone = useMemo(() => milestones.find((item) => item.status !== 'approved'), [milestones]);

  if (!roleLoading && role === 'doctorand_pending') return <Navigate to="/doctoral/pending" replace />;
  if (!roleLoading && role !== 'doctorand' && !hasDoctoralAccess && !isManager) return <Navigate to="/" replace />;
  if (!isManager && profile && !['active','completed'].includes(profile.status)) return <Navigate to="/doctoral/pending" replace />;

  const uploadDocument = async (file?: File) => {
    if (!file || !profile || !user || !documentTitle.trim()) { toast.error('Completează titlul și alege documentul'); return; }
    const validationError = doctoralFileError(file);
    if (validationError) { toast.error(validationError); return; }
    if (uploading || profile.status !== 'active') return;
    setUploading(true);
    const path = `${profile.id}/${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    let stored = false;
    let registered = false;
    try {
    const { error: uploadError } = await supabase.storage.from('doctoral-documents').upload(path, file, { contentType: file.type, upsert: false });
    if (uploadError) throw uploadError;
    stored = true;
    const { error } = await supabase.from('doctoral_documents').insert({ doctoral_profile_id: profile.id, title: documentTitle.trim(), storage_path: path, file_name: file.name, mime_type: file.type, file_size: file.size, uploaded_by: user.id });
    if (error) throw error;
    registered = true;
    toast.success('Document trimis pentru verificare'); setDocumentTitle(''); await loadData();
    } catch {
      if (stored && !registered) await supabase.storage.from('doctoral-documents').remove([path]);
      toast.error('Documentul nu a putut fi trimis. Încearcă din nou.');
    } finally { setUploading(false); }
  };

  const openDocument = async (doc: DocumentRow) => {
    const { data, error } = await supabase.storage.from('doctoral-documents').createSignedUrl(doc.storage_path, 120);
    if (error || !data) { toast.error('Documentul nu a putut fi deschis'); return; }
    const link = document.createElement('a');
    link.href = data.signedUrl; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.click();
  };

  return (
    <MainLayout title="Spațiul Doctoral"><div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {!isManager && !loading && !loadError && profile && user && <DoctoralWelcome fullName={profile.full_name} userId={user.id} ownerId={profile.user_id} status={profile.status} />}
      <PageHeader eyebrow="ICMPP · Doctoranzi" title={isManager ? 'Spațiul Doctoral' : 'Parcursul meu doctoral'} description={isManager ? 'Vizualizare pentru conducere: parcursul și documentele doctoranzilor' : profile?.thesis_title || 'Profil academic'} icon={GraduationCap} />
      {loading && <p role="status" className="py-4 text-muted-foreground">Se încarcă parcursul doctoral…</p>}
      {loadError && <div role="alert" className="mb-4 flex flex-wrap items-center gap-3"><p>Datele nu au putut fi încărcate.</p><Button variant="outline" onClick={loadData}>Reîncearcă</Button></div>}
      {isManager && (
        <Card className="mb-6"><CardContent className="flex flex-wrap items-center gap-3 py-4">
          <Label htmlFor="doctorand-select" className="text-sm text-muted-foreground">Doctorand</Label>
          <select id="doctorand-select" value={selectedId || ''} onChange={(event) => setSelectedId(event.target.value)} className="h-10 min-w-[260px] rounded-md border border-input bg-background px-3 text-sm">
            {allProfiles.length === 0 && <option value="">Nu există doctoranzi înregistrați</option>}
            {allProfiles.map((item) => <option key={item.id} value={item.id}>{item.full_name || 'Fără nume'} · {statusLabel[item.status] || item.status}</option>)}
          </select>
          <Badge variant="outline">{allProfiles.length} doctoranzi</Badge>
        </CardContent></Card>
      )}
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Progres general</CardTitle></CardHeader><CardContent><div className="mb-2 flex items-end justify-between"><span className="text-3xl font-bold">{profile?.progress_percent || 0}%</span><span className="text-sm">Anul {profile?.study_year || '—'}</span></div><Progress value={profile?.progress_percent || 0} /></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="flex items-center gap-2 text-sm text-muted-foreground"><CalendarClock className="h-4 w-4" />Următorul termen</CardTitle></CardHeader><CardContent><p className="font-semibold">{nextMilestone?.title || 'Niciun termen stabilit'}</p>{nextMilestone?.due_date && <p className="mt-1 text-sm text-muted-foreground">{format(parseISO(nextMilestone.due_date), 'd MMMM yyyy', { locale: ro })} · {Math.max(0, differenceInCalendarDays(parseISO(nextMilestone.due_date), new Date()))} zile</p>}</CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="flex items-center gap-2 text-sm text-muted-foreground"><MessageCircle className="h-4 w-4" />Conducător doctorat</CardTitle></CardHeader><CardContent><p className="font-semibold">{profile?.coordinator_name || 'Nealocat'}</p><p className="mt-1 text-sm text-muted-foreground">{profile?.doctoral_school || 'Școala doctorală'}</p></CardContent></Card>
      </div>
      <Tabs defaultValue="journey"><TabsList className="mb-5 h-auto flex-wrap"><TabsTrigger value="journey">Parcurs și termene</TabsTrigger><TabsTrigger value="documents">{isManager ? "Documente" : "Documentele mele"}</TabsTrigger><TabsTrigger value="feedback">Feedback conducător</TabsTrigger></TabsList>
        <TabsContent value="feedback"><div className="space-y-3">{feedback.length === 0 ? <div className="border-y border-border py-12 text-center text-muted-foreground"><MessageCircle className="mx-auto mb-3 h-9 w-9" /><p>Încă nu ai primit observații de la conducător.</p></div> : feedback.map((note) => <div key={note.id} className="border-b border-border py-4"><p className="text-xs text-muted-foreground">{format(parseISO(note.created_at), 'd MMMM yyyy, HH:mm', { locale: ro })}</p><p className="mt-1 whitespace-pre-wrap text-sm">{note.body}</p></div>)}</div></TabsContent>
        <TabsContent value="journey"><div className="space-y-3">{milestones.length === 0 ? <div className="border-y border-border py-12 text-center text-muted-foreground"><BookOpenCheck className="mx-auto mb-3 h-9 w-9" /><p>Parcursul va apărea după stabilirea primelor termene.</p></div> : milestones.map((item) => <div key={item.id} className="flex items-start gap-4 border-b border-border py-4"><div className="mt-1 h-3 w-3 shrink-0 rounded-full bg-primary" /><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold">{item.title}</h3><Badge variant="outline">{statusLabel[item.status] || item.status}</Badge></div>{item.description && <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>}{item.due_date && <p className="mt-2 text-xs font-medium text-primary">Termen: {format(parseISO(item.due_date), 'd MMMM yyyy', { locale: ro })}</p>}</div></div>)}</div></TabsContent>
        <TabsContent value="documents"><div className={isManager ? 'space-y-2' : 'grid gap-6 lg:grid-cols-[340px_1fr]'}>{!isManager && profile?.status === 'active' && <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><FileUp className="h-5 w-5" />Trimite un document</CardTitle></CardHeader><CardContent className="space-y-4"><div className="space-y-2"><Label htmlFor="doc-title">Denumire</Label><Input id="doc-title" value={documentTitle} onChange={(event) => setDocumentTitle(event.target.value)} placeholder="Ex: Raport anual" disabled={uploading} /></div><div className="space-y-2"><Label htmlFor="doc-file">Fișier PDF, Word sau imagine (max. 20 MB)</Label><Input id="doc-file" type="file" accept=".pdf,.docx,image/png,image/jpeg" disabled={uploading || !documentTitle.trim()} onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ''; void uploadDocument(file); }} /></div><p role="status" className="text-xs text-muted-foreground"><Upload className="mr-1 inline h-3 w-3" />{uploading ? 'Se trimite documentul…' : 'Fișierul este privat și vizibil doar persoanelor autorizate.'}</p></CardContent></Card>}<div className="space-y-2">{documents.map((doc) => <div key={doc.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-border py-3"><div className="min-w-0 flex-1"><p className="break-words font-medium">{doc.title}</p><p className="break-words text-xs text-muted-foreground">{doc.file_name} · {format(new Date(doc.created_at), 'dd.MM.yyyy')}</p>{doc.review_notes && <p className="mt-2 text-sm text-muted-foreground">Observații: {doc.review_notes}</p>}</div><Badge variant="outline">{statusLabel[doc.status] || doc.status}</Badge><Button size="sm" variant="outline" onClick={() => openDocument(doc)}><Download className="mr-1 h-4 w-4" />Deschide</Button></div>)}{!loading && !loadError && documents.length === 0 && <p className="py-10 text-center text-muted-foreground">Nu ai încă documente încărcate.</p>}</div></div></TabsContent>
      </Tabs>
    </div></MainLayout>
  );
};

export default DoctoralDashboard;