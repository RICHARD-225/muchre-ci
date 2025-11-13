import { useState } from 'react'
import { Upload, Check, X } from 'lucide-react'
import ButtonPrimary from './ButtonPrimary'
import ButtonSecondary from './ButtonSecondary'

function FormAdhesion() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    // Étape 1: Informations personnelles
    nom: '',
    prenom: '',
    email: '',
    phone: '',
    dateNaissance: '',
    lieuNaissance: '',
    profession: '',
    adresse: '',
    formule: '',
    
    // Étape 2: Documents
    cni: null,
    photo: null,
    
    // Étape 3: Paiement
    montant: '',
    methodePaiement: ''
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleFileChange = (e, field) => {
    const file = e.target.files[0]
    if (file) {
      setFormData(prev => ({ ...prev, [field]: file }))
    }
  }

  const validateStep1 = () => {
    const newErrors = {}
    if (!formData.nom) newErrors.nom = 'Le nom est requis'
    if (!formData.prenom) newErrors.prenom = 'Le prénom est requis'
    if (!formData.email) newErrors.email = 'L\'email est requis'
    if (!formData.phone) newErrors.phone = 'Le téléphone est requis'
    if (!formData.formule) newErrors.formule = 'Veuillez sélectionner une formule'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep2 = () => {
    const newErrors = {}
    if (!formData.cni) newErrors.cni = 'La CNI est requise'
    if (!formData.photo) newErrors.photo = 'La photo est requise'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2)
    } else if (step === 2 && validateStep2()) {
      setStep(3)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    // TODO: Intégrer avec Firebase
    console.log('Données du formulaire:', formData)
    alert('Formulaire soumis avec succès! (À intégrer avec Firebase)')
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className={`flex items-center ${step >= 1 ? 'text-[#1E90FF]' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-[#1E90FF] text-white' : 'bg-gray-200'}`}>
              {step > 1 ? <Check size={20} /> : '1'}
            </div>
            <span className="ml-2 font-medium">Informations</span>
          </div>
          <div className={`flex-1 h-1 mx-4 ${step >= 2 ? 'bg-[#1E90FF]' : 'bg-gray-200'}`}></div>
          <div className={`flex items-center ${step >= 2 ? 'text-[#1E90FF]' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-[#1E90FF] text-white' : 'bg-gray-200'}`}>
              {step > 2 ? <Check size={20} /> : '2'}
            </div>
            <span className="ml-2 font-medium">Documents</span>
          </div>
          <div className={`flex-1 h-1 mx-4 ${step >= 3 ? 'bg-[#1E90FF]' : 'bg-gray-200'}`}></div>
          <div className={`flex items-center ${step >= 3 ? 'text-[#1E90FF]' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-[#1E90FF] text-white' : 'bg-gray-200'}`}>
              3
            </div>
            <span className="ml-2 font-medium">Paiement</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8">
        {/* Étape 1: Informations personnelles */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Informations personnelles</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1E90FF] focus:border-transparent ${errors.nom ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.nom && <p className="text-red-500 text-sm mt-1">{errors.nom}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prénom <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1E90FF] focus:border-transparent ${errors.prenom ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.prenom && <p className="text-red-500 text-sm mt-1">{errors.prenom}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1E90FF] focus:border-transparent ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Téléphone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1E90FF] focus:border-transparent ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date de naissance
                </label>
                <input
                  type="date"
                  name="dateNaissance"
                  value={formData.dateNaissance}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E90FF] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lieu de naissance
                </label>
                <input
                  type="text"
                  name="lieuNaissance"
                  value={formData.lieuNaissance}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E90FF] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profession
                </label>
                <input
                  type="text"
                  name="profession"
                  value={formData.profession}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E90FF] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Formule <span className="text-red-500">*</span>
                </label>
                <select
                  name="formule"
                  value={formData.formule}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1E90FF] focus:border-transparent ${errors.formule ? 'border-red-500' : 'border-gray-300'}`}
                >
                  <option value="">Sélectionner une formule</option>
                  <option value="individuel">Individuel</option>
                  <option value="couple">Couple</option>
                  <option value="famille">Famille</option>
                </select>
                {errors.formule && <p className="text-red-500 text-sm mt-1">{errors.formule}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Adresse
              </label>
              <textarea
                name="adresse"
                value={formData.adresse}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E90FF] focus:border-transparent"
              />
            </div>

            <div className="flex justify-end">
              <ButtonPrimary onClick={handleNext} type="button">
                Suivant
              </ButtonPrimary>
            </div>
          </div>
        )}

        {/* Étape 2: Documents */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Documents à fournir</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Carte Nationale d'Identité (CNI) <span className="text-red-500">*</span>
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#1E90FF] transition-colors">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileChange(e, 'cni')}
                    className="hidden"
                    id="cni-upload"
                  />
                  <label htmlFor="cni-upload" className="cursor-pointer">
                    <Upload className="mx-auto mb-2 text-gray-400" size={32} />
                    <p className="text-sm text-gray-600">
                      {formData.cni ? formData.cni.name : 'Cliquez pour télécharger ou glissez-déposez'}
                    </p>
                  </label>
                </div>
                {errors.cni && <p className="text-red-500 text-sm mt-1">{errors.cni}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Photo d'identité <span className="text-red-500">*</span>
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#1E90FF] transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'photo')}
                    className="hidden"
                    id="photo-upload"
                  />
                  <label htmlFor="photo-upload" className="cursor-pointer">
                    <Upload className="mx-auto mb-2 text-gray-400" size={32} />
                    <p className="text-sm text-gray-600">
                      {formData.photo ? formData.photo.name : 'Cliquez pour télécharger ou glissez-déposez'}
                    </p>
                  </label>
                </div>
                {errors.photo && <p className="text-red-500 text-sm mt-1">{errors.photo}</p>}
              </div>
            </div>

            <div className="flex justify-between">
              <ButtonSecondary onClick={() => setStep(1)} type="button">
                Précédent
              </ButtonSecondary>
              <ButtonPrimary onClick={handleNext} type="button">
                Suivant
              </ButtonPrimary>
            </div>
          </div>
        )}

        {/* Étape 3: Paiement */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Paiement de l'adhésion</h2>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-gray-800 mb-2">Récapitulatif</h3>
              <p className="text-sm text-gray-600">
                <strong>Nom:</strong> {formData.nom} {formData.prenom}<br />
                <strong>Formule:</strong> {formData.formule}<br />
                <strong>Montant:</strong> À déterminer selon la formule
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Méthode de paiement
              </label>
              <select
                name="methodePaiement"
                value={formData.methodePaiement}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E90FF] focus:border-transparent"
              >
                <option value="">Sélectionner une méthode</option>
                <option value="mobile-money">Mobile Money</option>
                <option value="virement">Virement bancaire</option>
                <option value="especes">Espèces</option>
              </select>
            </div>

            <div className="flex justify-between">
              <ButtonSecondary onClick={() => setStep(2)} type="button">
                Précédent
              </ButtonSecondary>
              <ButtonPrimary type="submit">
                Finaliser l'adhésion
              </ButtonPrimary>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}

export default FormAdhesion

