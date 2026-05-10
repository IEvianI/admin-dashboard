import { useState } from 'react'
import { Sun, Moon, Bell, Shield, User, Save, Check } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { useAppStore } from '../store/useAppStore'

export function SettingsPage() {
  const { isDark, toggleDark } = useAppStore()
  const [saved, setSaved] = useState(false)
  const [profile, setProfile] = useState({
    name: 'Super Admin',
    email: 'admin@techcorp.io',
    phone: '+33 6 12 34 56 78',
    company: 'TechCorp SAS',
    timezone: 'Europe/Paris',
  })
  const [notifications, setNotifications] = useState({
    email: true, push: false, weekly: true, marketing: false,
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-3xl space-y-6">
      {/* Profile */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <User size={18} className="text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Profil</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Vos informations personnelles</p>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100 dark:border-gray-800">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
            alt="Avatar"
            className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800"
          />
          <div>
            <button className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline">
              Changer l'avatar
            </button>
            <p className="text-xs text-gray-400 mt-0.5">JPG, PNG ou SVG. Max 2MB.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { key: 'name', label: 'Nom complet' },
            { key: 'email', label: 'Email' },
            { key: 'phone', label: 'Téléphone' },
            { key: 'company', label: 'Entreprise' },
          ].map(field => (
            <div key={field.key}>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                {field.label}
              </label>
              <input
                value={profile[field.key as keyof typeof profile]}
                onChange={e => setProfile(p => ({ ...p, [field.key]: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
              />
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              Fuseau horaire
            </label>
            <select
              value={profile.timezone}
              onChange={e => setProfile(p => ({ ...p, timezone: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="Europe/Paris">Europe/Paris (UTC+1)</option>
              <option value="Europe/London">Europe/London (UTC+0)</option>
              <option value="America/New_York">America/New_York (UTC-5)</option>
              <option value="Asia/Tokyo">Asia/Tokyo (UTC+9)</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Appearance */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-violet-100 dark:bg-violet-900/30 rounded-lg">
            <Sun size={18} className="text-violet-600 dark:text-violet-400" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Apparence</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Personnalisez l'interface</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isDark ? (
              <Moon size={20} className="text-gray-600 dark:text-gray-400" />
            ) : (
              <Sun size={20} className="text-gray-600 dark:text-gray-400" />
            )}
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {isDark ? 'Mode sombre' : 'Mode clair'}
              </p>
              <p className="text-xs text-gray-400">Basculer entre mode clair et sombre</p>
            </div>
          </div>
          <button
            onClick={toggleDark}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isDark ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'}`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${isDark ? 'translate-x-6' : 'translate-x-1'}`}
            />
          </button>
        </div>
      </Card>

      {/* Notifications */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
            <Bell size={18} className="text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Notifications</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Gérez vos préférences de notification</p>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { key: 'email', label: 'Notifications par email', desc: 'Recevez des alertes par email' },
            { key: 'push', label: 'Notifications push', desc: 'Alertes dans le navigateur' },
            { key: 'weekly', label: 'Rapport hebdomadaire', desc: 'Résumé chaque lundi matin' },
            { key: 'marketing', label: 'Emails marketing', desc: 'Nouveautés et annonces produit' },
          ].map(item => (
            <div key={item.key} className="flex items-center justify-between py-1">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{item.label}</p>
                <p className="text-xs text-gray-400">{item.desc}</p>
              </div>
              <button
                onClick={() => setNotifications(n => ({ ...n, [item.key]: !n[item.key as keyof typeof n] }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${notifications[item.key as keyof typeof notifications] ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'}`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${notifications[item.key as keyof typeof notifications] ? 'translate-x-6' : 'translate-x-1'}`}
                />
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Security */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
            <Shield size={18} className="text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Sécurité</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Gestion du mot de passe et de l'accès</p>
          </div>
        </div>

        <div className="space-y-3">
          {['Mot de passe actuel', 'Nouveau mot de passe', 'Confirmer le mot de passe'].map(label => (
            <div key={label}>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{label}</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
              />
            </div>
          ))}
        </div>
      </Card>

      {/* Save button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-6 py-2.5 text-sm font-medium rounded-lg transition ${
            saved
              ? 'bg-emerald-600 text-white'
              : 'bg-primary-600 hover:bg-primary-700 text-white'
          }`}
        >
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saved ? 'Sauvegardé !' : 'Enregistrer les modifications'}
        </button>
      </div>
    </div>
  )
}
