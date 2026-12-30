import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="zot-navbar">
      <Link href="/">ZOT-Commercial</Link>
      <div className="zot-nav-links">
        <Link href="/seller">Vitrines vendeurs</Link>
        <a href="/login">Connexion</a>
      </div>
    </nav>
  );
}
