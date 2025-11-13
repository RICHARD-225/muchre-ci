import FormAdhesion from '../components/FormAdhesion'

function Adhesion() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 mb-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
            Adhérer à la MUCHRE-CI
          </h1>
          <p className="text-lg text-gray-600">
            Rejoignez notre communauté solidaire et bénéficiez d'une protection santé adaptée à vos besoins.
          </p>
        </div>
      </div>
      <FormAdhesion />
    </div>
  )
}

export default Adhesion

