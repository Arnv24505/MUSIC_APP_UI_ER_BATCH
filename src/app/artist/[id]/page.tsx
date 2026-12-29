export default async function ArtistPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">Artist: {id}</h1>
      <p className="text-sm text-[var(--muted)]">
        Assigned to Yashika — Artist biography, albums, popular songs, and Follow button.
      </p>
    </div>
  );
}