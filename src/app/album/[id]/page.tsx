export default async function AlbumPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">Album: {id}</h1>
      <p className="text-sm text-[var(--muted)]">
        Assigned to Vidhi — Album cover, release year, track list, total duration, and Play All.
      </p>
    </div>
  );
}