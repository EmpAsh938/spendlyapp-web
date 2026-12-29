const messages: Record<string, string> = {
  created: "Release created.",
  updated: "Release updated.",
  deleted: "Release deleted.",
  published: "Release published.",
  unpublished: "Release unpublished.",
  latest: "Latest release updated.",
};

export function Notice({ notice }: { notice?: string }) {
  const message = notice ? messages[notice] : undefined;
  if (!message) return null;

  return (
    <div
      role="status"
      className="mb-6 rounded-xl border border-success/40 bg-success/10 px-4 py-3 text-sm font-medium text-foreground"
    >
      {message}
    </div>
  );
}
