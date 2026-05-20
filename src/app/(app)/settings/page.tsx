import { Download, ShieldCheck, Upload } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";

export default function SettingsPage() {
  return (
    <div className="px-5 py-8 md:px-8 lg:px-10">
      <PageHeader eyebrow="Settings" title="Profile & Data" description="A starter settings surface for privacy, import/export, and account preferences." />
      <Reveal className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <ShieldCheck className="mb-4 text-softly-coral" />
          <h2 className="text-lg font-bold text-softly-coral">Privacy Posture</h2>
          <p className="mt-3 text-sm leading-6 text-softly-muted">
            The backend plan keeps all user data below users/{`{uid}`} and validates ownership in Firestore rules and API routes.
          </p>
        </Card>
        <Card className="p-5">
          <h2 className="text-lg font-bold text-softly-coral">Data Tools</h2>
          <div className="mt-5 grid gap-3">
            <input className="focus-ring rounded-full border border-stone-200 px-4 py-3 text-sm text-softly-text" placeholder="Display name" />
            <input className="focus-ring rounded-full border border-stone-200 px-4 py-3 text-sm text-softly-text" placeholder="Monthly income" />
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button variant="secondary">
              <Upload size={17} /> Import CSV
            </Button>
            <Button variant="secondary">
              <Download size={17} /> Export CSV
            </Button>
          </div>
        </Card>
      </Reveal>
    </div>
  );
}
