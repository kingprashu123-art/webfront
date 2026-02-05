export default function Navbar() {
  return (
    <header className="navbar" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
      <nav style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.25rem' }}>
        <div className="brand">
          <img src="" alt="Hyntrixx Logo" className="brand-logo" style={{ width: 40, height: 40, borderRadius: '50%', marginRight: '0.5rem', backgroundColor: '#ffd400' }} />
          <span style={{ fontWeight: 700, color: '#fff', fontSize: '1.25rem' }}>Hyntrixx</span>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <a href="#" className="nav-link">Home</a>

          <a href="#explore-programs" className="nav-link">Explore Program</a>

          <a href="#career-support" className="nav-link">Career Support</a>
          <a href="#coming-soon" className="nav-link">Jobs</a>
          <a href="#coming-soon" className="nav-link">Internships</a>

          <a href="#about" className="nav-link">About Us</a>

          <div className="nav-item dropdown" style={{ position: 'relative', display: 'none' }}>
            <a href="#" className="nav-link">More</a>
            <div className="dropdown-menu" style={{ position: 'absolute', right: 0, top: 'calc(100% + 8px)', minWidth: 200 }}>
              <a href="#coming-soon" className="dropdown-item">Resources</a>
              <a href="#coming-soon" className="dropdown-item">Blog</a>
              <a href="#coming-soon" className="dropdown-item">Resources</a>
              <a href="#coming-soon" className="dropdown-item">Contact</a>
              <a href="#coming-soon" className="dropdown-item">Partnerships</a>
            </div>
          </div>

          <a 
            href="#" 
            onClick={(e) => {
              e.preventDefault();
              (window as any).openGetStartedForm?.();
            }}
            className="nav-link" 
            style={{ padding: '0.4rem 0.9rem', background: '#ffd400', color: '#000', borderRadius: 6, fontWeight: 600 }}
          >
            Get Started
          </a>
        </div>
      </nav>
    </header>
  );
}
