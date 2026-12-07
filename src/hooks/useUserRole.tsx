import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useImpersonation } from '@/contexts/ImpersonationContext';

export type AppRole = 'user' | 'super_admin' | 'hr' | 'sef' | 'sef_srus' | 'director_institut' | 'director_adjunct' | 'secretar_stiintific' | 'bibliotecar' | 'salarizare' | 'achizitii' | 'contabilitate' | 'oficiu_juridic' | 'compartiment_comunicare' | 'secretariat' | 'medic_medicina_muncii' | 'pensionar_colaborator' | 'doctorand' | 'doctorand_pending';

export function useUserRole() {
  const { user } = useAuth();
  const { isImpersonating, impersonatedRole } = useImpersonation();
  const [realRole, setRealRole] = useState<AppRole | null>(null);
  const [allRoles, setAllRoles] = useState<AppRole[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setRealRole(null);
      setAllRoles([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const fetchRole = async () => {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id);

      if (error || !data?.length) {
        setRealRole('user');
        setLoading(false);
        return;
      }

      const validRoles: AppRole[] = [
        'super_admin', 'hr', 'sef_srus', 'salarizare', 'sef',
        'director_institut', 'director_adjunct', 'secretar_stiintific',
        'bibliotecar', 'achizitii', 'contabilitate', 'oficiu_juridic',
        'compartiment_comunicare', 'secretariat', 'medic_medicina_muncii',
        'pensionar_colaborator', 'doctorand', 'doctorand_pending', 'user'
      ];

      const assignedRoles = data
        .map((row) => row.role as string)
        .filter((r): r is AppRole => validRoles.includes(r as AppRole));

      // Colegii care sunt și angajați și doctoranzi păstrează rolul de angajat,
      // iar accesul doctoral se adaugă separat (hasDoctoralAccess).
      const nonDoctoral = assignedRoles.filter((r) => r !== 'doctorand' && r !== 'doctorand_pending');
      const pool = nonDoctoral.length > 0 ? nonDoctoral : assignedRoles;
      const resolvedRole = validRoles.find((r) => pool.includes(r)) ?? 'user';
      setRealRole(resolvedRole);
      setAllRoles(assignedRoles);
      setLoading(false);
    };

    const refreshVisible = () => { if (document.visibilityState === 'visible') void fetchRole(); };
    void fetchRole();
    window.addEventListener('focus', refreshVisible);
    window.addEventListener('icmpp-roles-updated', refreshVisible);
    document.addEventListener('visibilitychange', refreshVisible);
    return () => {
      window.removeEventListener('focus', refreshVisible);
      window.removeEventListener('icmpp-roles-updated', refreshVisible);
      document.removeEventListener('visibilitychange', refreshVisible);
    };
  }, [user]);

  // Effective role: impersonated if active, otherwise real
  const role = isImpersonating && impersonatedRole ? impersonatedRole : realRole;
  // Real super_admin status (never overridden by impersonation — needed for admin access)
  const isRealSuperAdmin = realRole === 'super_admin';

  const isSuperAdmin = role === 'super_admin';
  const isHR = role === 'hr' || (isSuperAdmin && allRoles.includes('hr'));
  const isSef = role === 'sef' || (isSuperAdmin && allRoles.includes('sef'));
  const isSefSRUS = role === 'sef_srus' || (isSuperAdmin && allRoles.includes('sef_srus'));
  const isBibliotecar = role === 'bibliotecar' || isSuperAdmin || allRoles.includes('bibliotecar');
  const isSalarizare = role === 'salarizare' || isSuperAdmin || allRoles.includes('salarizare');
  const isMedicMuncii = role === 'medic_medicina_muncii' || (isSuperAdmin && allRoles.includes('medic_medicina_muncii'));
  const isStaff = isSuperAdmin || isHR || isSefSRUS;
  // Conducerea institutului: vizibilitate la nivel de institut (toți angajații / toate concediile)
  const isInstituteLeadership =
    role === 'secretar_stiintific' || role === 'director_institut' || role === 'director_adjunct' ||
    isSuperAdmin ||
    allRoles.includes('secretar_stiintific') || allRoles.includes('director_institut') || allRoles.includes('director_adjunct');
  
  const canManageHR = isSuperAdmin || isHR || isSefSRUS;
  const canManageContent = role !== null && role !== 'user';
  const canManageLibrary = isSuperAdmin || isBibliotecar;
  const canAccessMedical = isMedicMuncii || isHR || isSefSRUS || isSuperAdmin;
  // Acces la Spațiul Doctoral: doctoranzi „puri" sau angajați care sunt și doctoranzi
  const hasDoctoralAccess = role === 'doctorand' || allRoles.includes('doctorand');

  return { 
    role, 
    realRole,
    allRoles,
    isRealSuperAdmin,
    isSuperAdmin,
    isHR,
    isSef,
    isSefSRUS,
    isBibliotecar,
    isSalarizare,
    isMedicMuncii,
    isStaff,
    isInstituteLeadership,
    canManageContent,
    canManageHR,
    canManageLibrary,
    canAccessMedical,
    hasDoctoralAccess,
    loading 
  };
}
