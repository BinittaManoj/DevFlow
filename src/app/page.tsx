export default function Home() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Workspace Board</h1>
        <p className="text-sm text-neutral-500">Manage, track, and optimize your team workflows.</p>
      </div>
      
      {/* Draggable Board Shell Area */}
      <div className="h-[calc(100vh-12rem)] w-full rounded-xl border border-dashed border-neutral-300 bg-neutral-50/50 p-6 flex items-center justify-center">
        <p className="text-sm text-neutral-400 font-medium">Draggable Kanban Board View coming on Day 3</p>
      </div>
    </div>
  );
}