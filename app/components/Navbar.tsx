export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-[#0f172a] border-b border-gray-700 sticky top-0 z-50">
      <h2 className="font-bold text-xl">Mohamed</h2>

      <div className="flex gap-6 text-gray-300">
        <a className="hover:text-white transition" href="#accueil">Accueil</a>
        <a className="hover:text-white transition" href="#about">À propos</a>
        <a className="hover:text-white transition" href="#projects">Projets</a>
        <a className="hover:text-white transition" href="#skills">Compétences</a>
        <a className="hover:text-white transition" href="#contact">Contact</a>
      </div>
    </nav>
  );
}