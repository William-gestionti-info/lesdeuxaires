import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background/80">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="font-display text-2xl text-background mb-3">Les Deux Aires</div>
          <p className="text-sm leading-relaxed max-w-sm">
            Un milieu de vie raffiné pour aînés autonomes et semi-autonomes au cœur de Montréal.
            Sécurité, dignité, communauté.
          </p>
        </div>
        <div>
          <h4 className="text-background text-xs uppercase tracking-widest font-bold mb-5">Navigation</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-primary transition-colors">Accueil</Link></li>
            <li><Link to="/a-propos" className="hover:text-primary transition-colors">À Propos</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-background text-xs uppercase tracking-widest font-bold mb-5">Contact</h4>
          <ul className="space-y-3 text-sm not-italic">
            <li>Montréal, Québec</li>
            <li>(514) 000-0000</li>
            <li>info@lesdeuxaires.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-background/50">
          <span>© {new Date().getFullYear()} Résidence Les Deux Aires. Tous droits réservés.</span>
          <span>Conçu avec soin à Montréal</span>
        </div>
      </div>
    </footer>
  );
}