export default function Header({ search, onSearch, onMenuClick }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          className="menu-button"
          onClick={onMenuClick}
          type="button"
          aria-label="Toggle filters"
          title="Toggle filters"
        >
          ☰
        </button>

        <div className="header-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>

        <div className="header-actions">
          <button type="button" title="Cart" aria-label="Cart">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
              <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 8H6" />
            </svg>
          </button>

          <button type="button" title="Account" aria-label="Account">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c.7-4 3.4-6 7-6s6.3 2 7 6" />
            </svg>
          </button>

          <button type="button" title="Profile" aria-label="Profile">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="9" r="3" />
              <path d="M7.5 18c.8-2.8 2.3-4.2 4.5-4.2s3.7 1.4 4.5 4.2" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
