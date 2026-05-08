import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="text-center py-5" role="status">
      <div className="mb-3">
        <Icon
          size={64}
          className="text-muted opacity-50"
          aria-hidden="true"
        />
      </div>
      <h4 className="fw-semibold mb-2">{title}</h4>
      <p className="text-muted mb-4 mx-auto" style={{ maxWidth: '400px' }}>
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          className="btn btn-primary"
          onClick={onAction}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
