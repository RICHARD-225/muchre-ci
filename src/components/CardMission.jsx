import { Heart, Users, Shield, Handshake } from 'lucide-react'

const icons = {
  heart: Heart,
  users: Users,
  shield: Shield,
  handshake: Handshake
}

function CardMission({ icon, title, description }) {
  const IconComponent = icons[icon] || Heart

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all transform hover:-translate-y-2 border border-gray-100">
      <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#1E90FF] to-blue-600 rounded-full mb-4">
        <IconComponent className="text-white" size={32} />
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  )
}

export default CardMission

