export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Workspace Settings</h1>
        <p className="text-sm text-neutral-500">Configure profile authorizations and workflow thresholds.</p>
      </div>
      <div className="h-64 w-full rounded-xl border border-neutral-200 bg-neutral-50/50 p-6" />
    </div>
  );
}