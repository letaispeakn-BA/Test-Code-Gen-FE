import { AlertTriangle } from 'lucide-react';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = 'Something went wrong. Please try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      className="alert alert-danger d-flex flex-column align-items-center text-center py-4"
      role="alert"
    >
      <AlertTriangle
        size={48}
        className="mb-3 text-danger"
        aria-hidden="true"
      />
      <h5 className="alert-heading fw-semibold mb-2">Error</h5>
      <p className="mb-3">{message}</p>
      {onRetry && (
        <button
          type="button"
          className="btn btn-outline-danger"
          onClick={onRetry}
        >
          Try Again
        </button>
      )}
    </div>
  );
}
