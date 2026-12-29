export default async function PlaylistDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">Playlist: {id}</h1>
      <p className="text-sm text-[var(--muted)]">
        Assigned to Vanshika Bhatia — Drag and drop ordering, synced lyrics, and share card.
      </p>
    </div>
  );
}