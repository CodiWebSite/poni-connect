import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';
import { useUserRole } from '@/hooks/useUserRole';
import { useDoctoralCoordinator } from '@/hooks/useDoctoralCoordinator';
import { useIsApprover } from '@/hooks/useIsApprover';
import { useDecisionRegistryAccess } from '@/hooks/useDecisionRegistryAccess';
import { useSchoolVisitsAccess } from '@/hooks/useSchoolVisitsAccess';
import { useGatePresenceAccess } from '@/hooks/useGatePresenceAccess';
import { School as SchoolIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { supabase } from '@/integrations/supabase/client';
import {
  Home,
  Calendar,
  Settings,
  LogOut,
  Menu,
  Shield,
  UserCircle,
  ClipboardList,
  User,
  Users,
  FileText,
  FolderDown,
  BookOpen,
  HelpCircle,
  Banknote,
  Megaphone,
  ServerCog,
  DoorOpen,
  PartyPopper,
  MessageCircle,
  ExternalLink,
  Mail,
  Download,
  CreditCard,
  Archive,
  Activity,
  MessageSquare,
  Heart,
  Briefcase,
  Network,
  Bookmark,
  ShieldCheck,
  ArrowLeft,
  GraduationCap,
  BellRing,
  BarChart3,
  ScrollText,
} from 'lucide-react';
import { useState, useEffect } from 'react';

const MobileNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { isSuperAdmin, canManageHR, isSef, isSefSRUS, canManageLibrary, isSalarizare, canAccessMedical, hasDoctoralAccess, role, isInstituteLeadership } = useUserRole();
  const { isCoordinator: isDoctoralCoordinator } = useDoctoralCoordinator();
  const { isDesignatedApprover, isActiveDelegate } = useIsApprover();
  const { canAccess: canAccessDecisions } = useDecisionRegistryAccess();
  const { canAccess: canAccessVisits } = useSchoolVisitsAccess();
  const { canAccess: canAccessGate } = useGatePresenceAccess();
  const [isOpen, setIsOpen] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [fullName, setFullName] = useState('');

  useEffect(() => {
    if (user) {
      supabase.from('profiles').select('avatar_url, full_name').eq('user_id', user.id).maybeSingle()
        .then(({ data }) => {
          if (data) {
            setAvatarUrl(data.avatar_url);
            setFullName(data.full_name || '');
          }
        });
    }
  }, [user]);

  const handleSignOut = async () => {
    await signOut();
    setIsOpen(false);
    navigate('/auth');
  };

  const isSocial = location.pathname.startsWith('/social');

  const socialItems: { icon: any; label: string; path: string; external?: boolean }[] = [
    { icon: Home, label: 'Feed-ul tău', path: '/social' },
    { icon: MessageSquare, label: 'Comunități', path: '/social/comunitati' },
    { icon: Megaphone, label: 'Anunțuri', path: '/social/anunturi' },
    { icon: Heart, label: 'Aniversări', path: '/social/aniversari' },
    { icon: Briefcase, label: 'Colegi de muncă', path: '/social/colegi' },
    { icon: Network, label: 'Organigramă', path: '/social/organigrama' },
    { icon: PartyPopper, label: 'Activități', path: '/social/activitati' },
    { icon: MessageCircle, label: 'Mesagerie', path: '/social/chat' },
    { icon: Bookmark, label: 'Salvate', path: '/social/salvate' },
    { icon: Archive, label: 'Arhivă online', path: '/social/arhiva' },
    { icon: ShieldCheck, label: 'Securitate Digitală', path: '/social/securitate' },
    ...((canManageHR || isSuperAdmin) ? [{ icon: Settings, label: 'Setări', path: '/social/setari' }] : []),
    { icon: ArrowLeft, label: 'Înapoi la Core HR', path: '/' },
  ];

  const coreMainItems: { icon: any; label: string; path: string; external?: boolean }[] = [
    { icon: Home, label: 'Dashboard', path: '/' },
    { icon: BellRing, label: 'Noutăți pentru mine', path: '/noutati' },
    { icon: Megaphone, label: 'Anunțuri', path: '/announcements' },
    { icon: UserCircle, label: 'Profilul Meu', path: '/my-profile' },
    ...((isSef || isSefSRUS || canManageHR || isSuperAdmin || isDesignatedApprover) ? [{ icon: Users, label: 'Echipa Mea', path: '/my-team' }] : []),
    ...((isSef || isSefSRUS || canManageHR || isSuperAdmin || isDesignatedApprover || isActiveDelegate || isInstituteLeadership) ? [{ icon: Calendar, label: 'Calendar Concedii', path: '/leave-calendar' }] : []),
    ...(canAccessDecisions ? [{ icon: ScrollText, label: 'Registru Decizii', path: '/registru-decizii' }] : []),
    ...(canAccessVisits ? [{ icon: SchoolIcon, label: 'Programări vizite', path: '/programari-vizite' }] : []),
    ...(canAccessGate ? [{ icon: SchoolIcon, label: 'Poarta — după program', path: '/poarta' }] : []),
    { icon: FolderDown, label: 'Formulare', path: '/formulare' },
    { icon: FileText, label: 'Cerere Concediu', path: '/leave-request' },
    ...(canManageLibrary ? [{ icon: BookOpen, label: 'Bibliotecă', path: '/library' }] : []),
    { icon: DoorOpen, label: 'Programări Săli', path: '/room-bookings' },
    { icon: PartyPopper, label: 'Activități Recreative', path: '/activitati' },
    { icon: MessageCircle, label: 'Mesagerie', path: '/chat' },
    ...(canAccessMedical ? [{ icon: Activity, label: 'Medicină Muncii', path: '/medicina-muncii' }] : []),
    { icon: Archive, label: 'Arhivă Online', path: '/arhiva' },
    { icon: ExternalLink, label: 'Adeverințe SCTP', path: 'https://adeverinte.icmpp.ro/', external: true },
    { icon: Mail, label: 'Mail ICMPP', path: 'https://mail.icmpp.ro/', external: true },
    { icon: HelpCircle, label: 'Ghid Platformă', path: '/ghid' },
    { icon: Download, label: 'Instalează App', path: '/install' },
  ];

  const isDoctorand = role === 'doctorand';
  const doctoralItems = [
    { icon: GraduationCap, label: 'Acasă doctoral', path: '/doctoral' },
    { icon: MessageCircle, label: 'Mesagerie', path: '/chat' },
    { icon: Megaphone, label: 'Anunțuri', path: '/announcements' },
    { icon: Users, label: 'Comunitatea doctoranzilor', path: '/doctoral/comunitate' },
    { icon: BookOpen, label: 'Școala Doctorală', path: '/doctoral/scoala' },
    { icon: UserCircle, label: 'Profilul meu', path: '/my-profile' },
  ];
  const mainItems = isDoctorand ? doctoralItems : isSocial ? socialItems : coreMainItems;

  const managementItems = [
    ...(canManageHR ? [{ icon: ClipboardList, label: 'Gestiune HR', path: '/hr-management' }] : []),
    ...((isInstituteLeadership || canManageHR) ? [{ icon: BarChart3, label: 'Raport trimestrial', path: '/raport-trimestrial' }] : []),
    ...(isSalarizare ? [{ icon: Banknote, label: 'Salarizare', path: '/salarizare' }] : []),
    { icon: Settings, label: 'Setări', path: '/settings' },
    
    ...(isDoctoralCoordinator ? [{ icon: GraduationCap, label: 'Doctoranzii mei', path: '/doctoral/coordonator' }] : []),
    ...(hasDoctoralAccess && !isDoctorand ? [
      { icon: GraduationCap, label: 'Parcursul meu doctoral', path: '/doctoral' },
      { icon: Users, label: 'Comunitatea doctoranzilor', path: '/doctoral/comunitate' },
      { icon: BookOpen, label: 'Școala Doctorală', path: '/doctoral/scoala' },
    ] : []),
    ...(isSuperAdmin ? [{ icon: ServerCog, label: 'Stare Sistem', path: '/system-status' }] : []),
    ...(isSuperAdmin ? [{ icon: Shield, label: 'Administrare', path: '/admin' }] : []),
  ];

  const renderNavItem = (item: { icon: any; label: string; path: string; external?: boolean }) => {
    const isExternal = item.external;
    const isActive = !isExternal && location.pathname === item.path;
    const classes = cn(
      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 relative",
      isActive
        ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md"
        : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
    );
    const inner = (
      <>
        {isActive && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-sidebar-primary-foreground rounded-r-full -ml-3" />
        )}
        <item.icon className="w-5 h-5" />
        <span className="font-medium">{item.label}</span>
      </>
    );

    if (isExternal) {
      return (
        <a key={item.path} href={item.path} target="_blank" rel="noopener noreferrer" className={classes} onClick={() => setIsOpen(false)}>
          {inner}
        </a>
      );
    }

    return (
      <Link key={item.path} to={item.path} onClick={() => setIsOpen(false)} className={classes}>
        {inner}
      </Link>
    );
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="w-6 h-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 bg-sidebar text-sidebar-foreground p-0">
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <img src="/logo-icmpp.png" alt="ICMPP Logo" className="w-10 h-10 object-contain" />
            <div>
              <h1 className="font-display font-bold text-lg leading-tight">ICMPP</h1>
              <p className="text-xs text-sidebar-foreground/70">{isDoctorand ? 'Spațiul Doctoral' : 'Intranet'}</p>
            </div>
          </div>
        </div>

        {/* User info */}
        <div className="p-3 border-b border-sidebar-border">
          <Link to="/my-profile" onClick={() => setIsOpen(false)} className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-sidebar-accent transition-colors">
            <div className="w-9 h-9 rounded-full bg-sidebar-accent flex items-center justify-center overflow-hidden flex-shrink-0">
              {avatarUrl ? (
                <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <User className="w-4 h-4 text-sidebar-foreground/70" />
              )}
            </div>
            {fullName && (
              <span className="text-sm font-medium text-sidebar-foreground truncate">{fullName}</span>
            )}
          </Link>
        </div>

        <nav className="flex-1 p-3 overflow-y-auto max-h-[calc(100vh-220px)]">
          {/* Main section */}
          <p className="px-3 mb-2 text-[10px] uppercase tracking-wider text-sidebar-foreground/40 font-semibold">
            {isSocial ? 'Hub Social' : 'Meniu Principal'}
          </p>
          <div className="space-y-1">
            {mainItems.map(renderNavItem)}
          </div>

          {!isSocial && !isDoctorand && (
            <>
              {/* Separator */}
              <div className="my-3 border-t border-sidebar-border/50" />

              {/* Management section */}
              <p className="px-3 mb-2 text-[10px] uppercase tracking-wider text-sidebar-foreground/40 font-semibold">
                Administrare
              </p>
              <div className="space-y-1">
                {managementItems.map(renderNavItem)}
              </div>
            </>
          )}
        </nav>

        <div className="p-3 border-t border-sidebar-border absolute bottom-0 left-0 right-0 bg-sidebar">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            className="w-full justify-start text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10"
          >
            <LogOut className="w-5 h-5" />
            <span className="ml-3">Deconectare</span>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
