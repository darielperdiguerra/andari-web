import "@/app/globals.css";

export default function SupportPage() {
  return (
    <main className="max-w-4xl mx-auto px-8 py-24 animate-in fade-in duration-700">
      <header className="mb-16 border-b border-andari-border pb-8">
        <h1 className="text-5xl font-bold tracking-tighter mb-4">Support Center</h1>
        <p className="text-andari-stone font-medium uppercase text-[10px] tracking-widest">Resource Node</p>
      </header>

      <div className="grid md:grid-cols-2 gap-16">
        <section>
          <h2 className="text-xl font-bold mb-6">Trackr Utility Support</h2>
          <div className="space-y-6 text-[15px] leading-loose text-andari-stone">
            <p>Trackr is a local-only utility. For data issues, please verify your device storage permissions.</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Check App Permissions in Settings</li>
              <li>Ensure Local Backup is enabled</li>
              <li>Verify CSV export functionality</li>
            </ul>
          </div>
        </section>

        <section className="bg-andari-soft p-8 rounded-sm">
          <h2 className="text-xl font-bold mb-6">Contact Engineering</h2>
          <p className="text-sm text-andari-stone mb-8">For bug reports or technical inquiries regarding the Andari collective:</p>
          <a href="mailto:darielperdiguerra@gmail.com" className="text-xl font-bold text-foreground border-b-2 border-andari-wood pb-1">
            darielperdiguerra@gmail.com
          </a>
        </section>
      </div>
    </main>
  );
}