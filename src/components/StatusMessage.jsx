// Loading, empty, error — tin ta state er jonno ekta reusable component
export function Loading() {
  return (
    <div className="status" role="status">
      <div className="spinner" />
      <p>Loading countries…</p>
    </div>
  );
}

export function EmptyState({ query, onClear }) {
  return (
    <div className="status">
      <div className="status-icon">🔍</div>
      <p>No countries found{query ? ` for “${query}”` : ""}.</p>
      <button className="btn" onClick={onClear}>Clear search</button>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="status error" role="alert">
      <div className="status-icon">⚠️</div>
      <p>Something went wrong: {message}</p>
      <button className="btn" onClick={onRetry}>Try again</button>
    </div>
  );
}
