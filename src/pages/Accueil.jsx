import HeroSection from '../components/HeroSection'
import CardMission from '../components/CardMission'
import { Users, MessageSquare, Award } from 'lucide-react'
import { Link } from 'react-router-dom'
import communaute1 from '/communaute1.png'
import communaute2 from '/communaute2.png'

function Accueil() {
  const missions = [
    {
      icon: 'heart',
      title: 'Solidarité',
      description: 'Nous croyons en la force de la solidarité pour accompagner chacun dans ses besoins de santé.'
    },
    {
      icon: 'users',
      title: 'Entraide',
      description: 'Un réseau d\'entraide qui vous soutient dans les moments difficiles avec bienveillance.'
    },
    {
      icon: 'shield',
      title: 'Protection',
      description: 'Des garanties adaptées pour protéger votre santé et celle de vos proches.'
    },
    {
      icon: 'handshake',
      title: 'Engagement',
      description: 'Un engagement fort envers nos adhérents pour un service de qualité et accessible.'
    }
  ]

  const temoignages = [
    {
      nom: 'Marie K.',
      role: 'Adhérente depuis 2020',
      texte: 'La MUCHRE-CI m\'a accompagnée dans des moments difficiles. Je recommande vivement !'
    },
    {
      nom: 'Jean B.',
      role: 'Adhérent depuis 2019',
      texte: 'Un service client réactif et une vraie solidarité. Merci pour tout.'
    },
    {
      nom: 'Sophie T.',
      role: 'Adhérente depuis 2021',
      texte: 'Les garanties sont adaptées à mes besoins et les cotisations raisonnables.'
    }
  ]

  return (
    <div>
      <HeroSection />

      {/* Nos missions */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Nos missions</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            La MUCHRE-CI s'engage à offrir une protection santé solidaire et accessible à tous.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {missions.map((mission, index) => (
              <CardMission key={index} {...mission} />
            ))}
          </div>
        </div>
      </section>

      {/* Nos conditions */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-800">Nos conditions d'adhésion</h2>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#1E90FF] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span>Être de confession chrétienne ou partager nos valeurs</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#1E90FF] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span>Résider en Côte d'Ivoire</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#1E90FF] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span>Fournir les documents requis (CNI, photo)</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#1E90FF] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span>Payer la cotisation d'adhésion</span>
                </li>
              </ul>
              <Link
                to="/adhesion"
                className="inline-block mt-8 px-8 py-3 bg-[#FFA500] text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                Adhérer maintenant
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src={communaute1} alt="Communauté" className="rounded-xl shadow-lg" />
              <img src={communaute2} alt="Communauté" className="rounded-xl shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-20 bg-gradient-to-br from-[#1E90FF] to-blue-600 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Témoignages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {temoignages.map((temoignage, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="text-[#FFA500]" size={24} />
                  <div>
                    <h4 className="font-semibold">{temoignage.nom}</h4>
                    <p className="text-sm text-gray-200">{temoignage.role}</p>
                  </div>
                </div>
                <p className="text-gray-100 italic">"{temoignage.texte}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact rapide */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">Besoin d'aide ?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Notre équipe est à votre disposition pour répondre à toutes vos questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-8 py-3 bg-[#1E90FF] text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageSquare size={20} />
              Nous contacter
            </Link>
            <Link
              to="/adhesion"
              className="px-8 py-3 bg-[#FFA500] text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Award size={20} />
              Devenir adhérent
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Accueil

