import { CheckSquare, Calendar } from 'lucide-react';

/**
 * Header Component
 * ----------------
 * Displays the TaskFlow brand identity, tagline, and formatted current date.
 */
function Header() {
  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <header className="app-header">
      <div className="brand-group">
        <div className="brand-logo" aria-hidden="true">
          <CheckSquare size={24} strokeWidth={2.2} />
        </div>
        <div className="brand-copy">
          <h1 className="brand-name">TaskFlow</h1>
          <p className="brand-tagline">
            Organize your day, one task at a time.
          </p>
        </div>
      </div>

      <div className="date-pill" aria-label={`Today is ${formattedDate}`}>
        <Calendar size={16} strokeWidth={2} aria-hidden="true" />
        <span>{formattedDate}</span>
      </div>
    </header>
  );
}

export default Header;
