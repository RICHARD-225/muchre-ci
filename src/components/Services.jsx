import pictoMoi from '/picto-moi.svg'
import pictoConjointMoi from '/picto-conjoint-moi.svg'
import picto3 from '/picto-3.svg'
import picto4 from '/picto-4.svg'

function Services() {
  const services = [
    {
      icon: pictoMoi,
      title: "Pour moi",
      description: "Des garanties adaptées à vos besoins personnels"
    },
    {
      icon: pictoConjointMoi,
      title: "Pour moi et mon conjoint",
      description: "Protection complète pour moi et mon conjoint"
    },
    {
      icon: picto3,
      title: "Service 3",
      description: "Un service dédié à votre bien-être"
    },
    {
      icon: picto4,
      title: "Service 4",
      description: "Accompagnement personnalisé"
    }
  ]

  return (
    <section id="services" className="py-20 bg-base-100">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Nos Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="card bg-base-200 shadow-xl">
              <div className="card-body items-center text-center">
                <img src={service.icon} alt={service.title} className="w-16 h-16 mb-4" />
                <h3 className="card-title">{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services


