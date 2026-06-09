export default function ErrorState({ error, onRetry }) {
  if (!error) return null;

  return (
    <div className="error-state">
      <p className="error-message">{error.message}</p>
      {onRetry && (
        <button className="retry-button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
