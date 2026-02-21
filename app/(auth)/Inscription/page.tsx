// // app/Inscription/page.tsx
'use client';

import { useState } from 'react'
import Link from 'next/link'
import { UserIcon, EnvelopeIcon, LockClosedIcon } from '@heroicons/react/24/outline'

export default function InscriptionPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    nom: '',
    prenom: '',
    telephone: '',
    dateNaissance: '',
    lieuNaissance: '',
    nationalite: '',
    pieceIdentite: '',
    numeroPiece: '',
    adresse: '',
    ville: '',
    codePostal: '',
    pays: '',
    etablissement: '',
    niveau: '',
    filiere: '',
    matricule: '',
    photo: null
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Données d\'inscription:', formData)
    alert('Inscription réussie !')
  }

  const handleReset = () => {
    setFormData({
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      nom: '',
      prenom: '',
      telephone: '',
      dateNaissance: '',
      lieuNaissance: '',
      nationalite: '',
      pieceIdentite: '',
      numeroPiece: '',
      adresse: '',
      ville: '',
      codePostal: '',
      pays: '',
      etablissement: '',
      niveau: '',
      filiere: '',
      matricule: '',
      photo: null
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8">
        
        {/* En-tête */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Inscription</h1>
          <p className="text-gray-600 mt-2">Créez votre compte</p>
        </div>

        <form onSubmit={handleSubmit}>
          
          {/* Identifiants */}
          <div className="space-y-4">
            <div className="relative">
              <UserIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Nom d'utilisateur"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="relative">
              <EnvelopeIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="relative">
              <LockClosedIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Mot de passe"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="relative">
              <LockClosedIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirmer le mot de passe"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Informations personnelles */}
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                placeholder="Nom"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="text"
                name="prenom"
                value={formData.prenom}
                onChange={handleChange}
                placeholder="Prénom"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <input
              type="tel"
              name="telephone"
              value={formData.telephone}
              onChange={handleChange}
              placeholder="Téléphone"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="grid grid-cols-2 gap-4">
              <input
                type="date"
                name="dateNaissance"
                value={formData.dateNaissance}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name="lieuNaissance"
                value={formData.lieuNaissance}
                onChange={handleChange}
                placeholder="Lieu de naissance"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <select
              name="nationalite"
              value={formData.nationalite}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Sélectionnez votre nationalité</option>
              <option value="francaise">Française</option>
              <option value="burkinabe">Burkinabè</option>
              <option value="ivoirienne">Ivoirienne</option>
              <option value="senegalaise">Sénégalaise</option>
              <option value="malienne">Malienne</option>
            </select>

            {/* Pièce d'identité */}
            <div className="grid grid-cols-2 gap-4">
              <select
                name="pieceIdentite"
                value={formData.pieceIdentite}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Type de pièce</option>
                <option value="cni">CNI</option>
                <option value="passeport">Passeport</option>
              </select>
              <input
                type="text"
                name="numeroPiece"
                value={formData.numeroPiece}
                onChange={handleChange}
                placeholder="N° de pièce"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Adresse */}
            <input
              type="text"
              name="adresse"
              value={formData.adresse}
              onChange={handleChange}
              placeholder="Adresse"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="grid grid-cols-3 gap-4">
              <input
                type="text"
                name="ville"
                value={formData.ville}
                onChange={handleChange}
                placeholder="Ville"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name="codePostal"
                value={formData.codePostal}
                onChange={handleChange}
                placeholder="Code postal"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name="pays"
                value={formData.pays}
                onChange={handleChange}
                placeholder="Pays"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Informations académiques */}
            <div className="grid grid-cols-3 gap-4">
              <input
                type="text"
                name="etablissement"
                value={formData.etablissement}
                onChange={handleChange}
                placeholder="Établissement"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <select
                name="niveau"
                value={formData.niveau}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Niveau</option>
                <option value="licence1">L1</option>
                <option value="licence2">L2</option>
                <option value="licence3">L3</option>
                <option value="master1">M1</option>
                <option value="master2">M2</option>
              </select>
              <input
                type="text"
                name="filiere"
                value={formData.filiere}
                onChange={handleChange}
                placeholder="Filière"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <input
              type="text"
              name="matricule"
              value={formData.matricule}
              onChange={handleChange}
              placeholder="Matricule (optionnel)"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Photo */}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFormData({...formData, photo: e.target.files?.[0] || null})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl"
            />

            {/* Conditions */}
            <div className="flex items-center gap-2">
              <input type="checkbox" id="conditions" className="checkbox checkbox-tertiary" required />
              <label htmlFor="conditions" className="text-sm text-gray-600">
                J'accepte les conditions d'utilisation
              </label>
            </div>
          </div>

          {/* Boutons */}
          <div className="flex gap-4 mt-6">
            <Link href="/Home"> <button type="submit" className="flex-1 btn btn-tertiary">
              S'inscrire
            </button></Link>
            <button type="button" onClick={handleReset} className="flex-1 btn btn-outline">
              Réinitialiser
            </button>
          </div>

          {/* Lien connexion */}
          <p className="text-center mt-4 text-gray-600">
            Déjà un compte ?{' '}
            <Link href="/Connexion" className="text-blue-600 hover:underline font-semibold">
              Se connecter
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}