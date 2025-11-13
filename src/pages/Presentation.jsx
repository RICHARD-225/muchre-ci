import { Download, Users, Target, Heart, FileText } from 'lucide-react'
import communaute1 from '/communaute1.png'

function Presentation() {
  const bureauExecutif = [
    { nom: 'Jean KOUASSI', role: 'Président', photo: communaute1 },
    { nom: 'Marie DIALLO', role: 'Vice-Présidente', photo: communaute1 },
    { nom: 'Pierre YAO', role: 'Secrétaire Général', photo: communaute1 },
    { nom: 'Sophie TRAORE', role: 'Trésorière', photo: communaute1 }
  ]

  const valeurs = [
    {
      icon: Heart,
      title: 'Solidarité',
      description: 'Nous croyons en la force de l\'entraide et de la solidarité entre les membres.'
    },
    {
      icon: Users,
      title: 'Transparence',
      description: 'Une gestion transparente et responsable de nos ressources pour le bien de tous.'
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'Un engagement constant pour offrir un service de qualité à nos adhérents.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-[#1E90FF] to-blue-600 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Présentation</h1>
          <p className="text-xl text-gray-100">Découvrez qui nous sommes et nos valeurs</p>
        </div>
      </section>

      {/* Histoire */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">Notre histoire</h2>
            <div className="prose prose-lg text-gray-600 space-y-4">
              <p>
                La Mutuelle Chrétienne de Côte d'Ivoire (MUCHRE-CI) a été créée avec pour mission 
                d'offrir une protection santé solidaire et accessible à tous les chrétiens de Côte d'Ivoire.
              </p>
              <p>
                Fondée sur les valeurs chrétiennes de solidarité, d'entraide et de bienveillance, 
                la MUCHRE-CI accompagne ses adhérents dans leurs besoins de santé avec des garanties 
                adaptées et un service de qualité.
              </p>
              <p>
                Depuis notre création, nous avons accompagné des milliers de familles et continuons 
                à grandir grâce à l'engagement de nos membres et de notre équipe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Valeurs */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Mission */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="w-16 h-16 bg-[#1E90FF] rounded-full flex items-center justify-center mb-6">
                <Target className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Notre Mission</h3>
              <p className="text-gray-600">
                Offrir une protection santé solidaire et accessible, en accompagnant nos adhérents 
                dans tous leurs besoins de santé avec des garanties adaptées et un service de qualité.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="w-16 h-16 bg-[#FFA500] rounded-full flex items-center justify-center mb-6">
                <Target className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Notre Vision</h3>
              <p className="text-gray-600">
                Devenir la référence en matière de mutuelle de santé chrétienne en Côte d'Ivoire, 
                en touchant le plus grand nombre de familles et en renforçant la solidarité communautaire.
              </p>
            </div>
          </div>

          {/* Valeurs */}
          <div className="mt-12">
            <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Nos Valeurs</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {valeurs.map((valeur, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#1E90FF] to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <valeur.icon className="text-white" size={32} />
                  </div>
                  <h4 className="text-xl font-semibold mb-3 text-gray-800">{valeur.title}</h4>
                  <p className="text-gray-600">{valeur.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bureau exécutif */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Bureau Exécutif</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {bureauExecutif.map((membre, index) => (
              <div key={index} className="bg-gray-50 rounded-xl shadow-lg overflow-hidden">
                <img
                  src={membre.photo}
                  alt={membre.nom}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{membre.nom}</h3>
                  <p className="text-[#1E90FF] font-medium">{membre.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Règlement */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
            <div className="w-16 h-16 bg-[#1E90FF] rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="text-white" size={32} />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-gray-800">Règlement Intérieur</h2>
            <p className="text-gray-600 mb-6">
              Téléchargez le règlement intérieur de la MUCHRE-CI pour connaître tous les détails 
              de notre fonctionnement et de nos conditions.
            </p>
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFA500] text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors">
              <Download size={20} />
              Télécharger le PDF
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Presentation

