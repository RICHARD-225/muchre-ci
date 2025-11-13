import heroImage from '/mutuelle-intercommunale.jpg'

function Hero() {
  return (
    <section className="hero min-h-screen bg-base-200">
      <div className="hero-content flex-col lg:flex-row gap-8">
        <img 
          src={heroImage} 
          alt="Mutuelle Intercommunale" 
          className="max-w-sm rounded-lg shadow-2xl" 
        />
        <div>
          <h1 className="text-5xl font-bold">Bienvenue à la Mutuelle Intercommunale</h1>
          <p className="py-6">
            Votre partenaire santé de confiance. Nous vous accompagnons dans tous vos besoins de santé 
            avec des garanties adaptées et un service de qualité.
          </p>
          <button className="btn btn-primary">Découvrir nos offres</button>
        </div>
      </div>
    </section>
  )
}

export default Hero


