function Footer() {
  return (
    <footer className="footer footer-center p-10 bg-base-200 text-base-content">
      <div>
        <p className="font-bold text-lg">Mutuelle Intercommunale</p>
        <p>Votre partenaire santé de confiance</p>
      </div>
      <div>
        <div className="grid grid-flow-col gap-4">
          <a className="link link-hover">À propos</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Mentions légales</a>
        </div>
      </div>
      <div>
        <p>© 2024 Mutuelle Intercommunale. Tous droits réservés.</p>
      </div>
    </footer>
  )
}

export default Footer


