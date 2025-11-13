import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import heroImage from '/mutuelle-intercommunale.jpg'

function HeroSection() {
  return (
    <section className="relative min-h-[600px] flex items-center bg-gradient-to-r from-[#1E90FF] to-blue-600 text-white">
      <div className="absolute inset-0 bg-black opacity-30"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Texte */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Avec la MUCHRE-CI, c'est la{' '}
              <span className="text-[#FFA500]">solidarité</span> au service de tous
            </h1>
            <p className="text-lg md:text-xl text-gray-100">
              Rejoignez la Mutuelle Chrétienne de Côte d'Ivoire et bénéficiez 
              d'une protection santé solidaire adaptée à vos besoins.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/adhesion"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#FFA500] text-white rounded-lg font-semibold hover:bg-orange-600 transition-all transform hover:scale-105 shadow-lg"
              >
                Adhérer maintenant
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#1E90FF] rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-lg"
              >
                Se connecter
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="hidden lg:block">
            <img
              src={heroImage}
              alt="Solidarité MUCHRE-CI"
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection

