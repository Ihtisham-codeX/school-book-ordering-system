export function LoadingPage({ message = 'Loading…' }: { message?: string }) {
  return (
    <div className="status-page" role="status">
      <span className="loader" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}