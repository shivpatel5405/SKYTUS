import { X } from 'lucide-react';

function AnnouncementBar({ isVisible, onClose }) {
  if (!isVisible) return null;

  return (
    <div className="announcement-bar" role="region" aria-label="Announcement">
      <a href="#collection" className="announcement-link">
        Discover the New Season Collection
      </a>
      <button
        type="button"
        className="announcement-close"
        onClick={onClose}
        aria-label="Dismiss announcement"
      >
        <X size={14} strokeWidth={1.5} />
      </button>
    </div>
  );
}

export default AnnouncementBar;
