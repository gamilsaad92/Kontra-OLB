import { Outlet, Link } from 'react-router-dom';

export default function App(){
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-lg">
            <span className="inline-block rounded-lg bg-brand text-white px-3 py-1">KONTRA</span>
            <span>OLB Console</span>
          </Link>
          <nav className="flex gap-6 text-sm">
            <Link to="/" className="hover:text-brand">Issuer</Link>
            <Link to="/investor" className="hover:text-brand">Investor</Link>
            <Link to="/uploader" className="hover:text-brand">Upload</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
