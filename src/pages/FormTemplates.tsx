import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText, FileSpreadsheet, File } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import ContextualHelp from '@/components/shared/ContextualHelp';
import hotarariCs20261104 from '@/assets/hotarari-cs-2026-11-04.pdf.asset.json';

interface Template {
  name: string;
  filename: string;
  category: string;
  href?: string;
  preview?: string;
}

const templates: Template[] = [
  { name: 'Hotărârile Consiliului Științific din 04.11.2026 (rezumat)', filename: 'Hotarari_Consiliu_Stiintific_04.11.2026.pdf', category: 'Hotărâri Consiliu Științific', href: hotarariCs20261104.url },
  { name: 'Sigla Institutului „Petru Poni”', filename: 'Sigla_ICMPP.png', category: 'Identitate vizuală', href: '/logo-icmpp.png', preview: '/logo-icmpp.png' },
  { name: 'Model cerere de concediu', filename: 'Model_cerere_concediu.doc', category: 'Resurse Umane' },
  { name: 'Declarația persoanelor întreținute', filename: 'Declaratia_pers_intretinere.doc', category: 'Resurse Umane' },
  { name: 'Declarația contribuabilului', filename: 'Declaratia_contribuabilului.doc', category: 'Declarații' },
  { name: 'Declarație de avere', filename: 'Declaratie_Avere.doc', category: 'Declarații' },
  { name: 'Declarație de interese', filename: 'Declaratie_Interese.doc', category: 'Declarații' },
  { name: 'Declarație deducere suplimentară minori aflați în întreținerea contribuabilului', filename: 'Declaratie_deducere_suplimentara_minori_aflati_in_intretinerea_contribuabilului.docx', category: 'Declarații' },
  { name: 'Declarație persoane majore în întreținerea contribuabilului', filename: 'Declaratie_persoane_majore_in_intretinerea_contribuabilului.doc', category: 'Declarații' },
  { name: 'Model declarație salar minim', filename: 'Model_declaratie_salar_minim.doc', category: 'Declarații' },
  { name: 'Documente deplasări interne', filename: 'Deplasari_interne.docx', category: 'Deplasări' },
  { name: 'Documente deplasări externe', filename: 'Deplasari_externe.docx', category: 'Deplasări' },
  { name: 'Decont cheltuieli deplasări externe', filename: 'Decont_cheltuieli_deplasari_externe.xlsx', category: 'Deplasări' },
  { name: 'Fișă solicitare analize (Digestor)', filename: 'Fisa_solicitare_analize.pdf', category: 'Laborator' },
  { name: 'Fișă solicitare analize DSC', filename: 'Fisa_solicitare_analize_DSC.pdf', category: 'Laborator' },
  { name: 'Fișă solicitare analize AAS', filename: 'Fisa_solicitare_analize_AAS.pdf', category: 'Laborator' },
  { name: 'Fișă solicitare analize TOC (carbon-azot)', filename: 'Fisa_solicitare_analize_TOC_carbon_azot.pdf', category: 'Laborator' },
  { name: 'Fișă solicitare analize – Sistem echipamente', filename: 'Fisa_solicitare_analize_sistem_echipamente.doc', category: 'Laborator' },
  { name: 'Fișe SPM', filename: 'Fise_SPM.doc', category: 'Laborator' },
  { name: 'Fișe WAXD', filename: 'Fise_WAXD.doc', category: 'Laborator' },
  { name: 'Fișe Zeta Master / SurPASS', filename: 'Fise_Zeta_Master_SurPASS.doc', category: 'Laborator' },
  { name: 'Curs de RMN', filename: 'Curs_de_RMN.pdf', category: 'Laborator' },
  { name: 'Info și reguli analize RMN', filename: 'Info_reguli_analize_RMN.doc', category: 'Laborator' },
  { name: 'Model referat produse', filename: 'Model_referat_produse.docx', category: 'Achiziții' },
];

const getIcon = (filename: string) => {
  if (filename.endsWith('.xlsx')) return FileSpreadsheet;
  if (filename.endsWith('.pdf')) return File;
  return FileText;
};

const categories = [...new Set(templates.map(t => t.category))];

export default function FormTemplates() {
  return (
    <MainLayout title="Formulare și Modele" description={<span className="inline-flex items-center gap-1">Descărcați modelele de formulare necesare activității instituționale <ContextualHelp title="Formulare" content="Apăsați pe orice formular pentru a-l descărca. Completați-l și depuneți-l conform procedurii." /></span>}>
      <PageHeader
        eyebrow="Resurse"
        title="Formulare și Modele"
        description="Descărcați modelele de formulare necesare activității instituționale"
        icon={FileText}
      />
      <div className="space-y-6">

        {categories.map(category => (
          <Card key={category}>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">{category}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {templates.filter(t => t.category === category).map(template => {
                const Icon = getIcon(template.filename);
                return (
                  <a
                    key={template.filename}
                    href={template.href ?? `/templates/${template.filename}`}
                    download={template.filename}
                    className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      {template.preview ? (
                        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-md border border-border bg-background p-1.5">
                          <img src={template.preview} alt="Sigla Institutului Petru Poni" className="h-full w-full object-contain" />
                        </div>
                      ) : (
                        <Icon className="w-5 h-5 text-primary flex-shrink-0" />
                      )}
                      <div className="min-w-0">
                        <span className="block font-medium text-sm">{template.name}</span>
                        {template.preview && <span className="block text-xs text-muted-foreground">Format PNG</span>}
                      </div>
                    </div>
                    <Download className="w-4 h-4 flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                );
              })}
            </CardContent>
          </Card>
        ))}
      </div>
    </MainLayout>
  );
}
