# Admin Dashboard — React + TypeScript

Dashboard d'administration complet, conçu pour démontrer les bonnes pratiques du développement front-end moderne avec React et TypeScript.

## Demo

🔗 [Voir la démo en ligne](https://admin-dashboard-two-bice-35.vercel.app/)  
📁 [Code source](https://github.com/IEvianI/admin-dashboard)

## Stack technique

| Outil | Rôle |
|---|---|
| React 18 + TypeScript | UI et typage strict |
| Vite | Build tool ultra-rapide |
| Tailwind CSS v3 | Styling utility-first + dark mode |
| React Router v6 | Navigation SPA |
| TanStack Query v5 | Data fetching, cache, loading states |
| Zustand | State management global (dark mode, sidebar) |
| Recharts | Graphiques interactifs |
| Lucide React | Icônes |

## Fonctionnalités

### Dashboard
- KPIs animés (revenus, utilisateurs, projets, taux de conversion)
- Graphique revenus & dépenses (Area Chart)
- Graphique croissance utilisateurs (Bar Chart)
- Activité récente en temps réel
- Répartition des rôles

### Utilisateurs
- Table paginée avec 20 utilisateurs
- Recherche par nom, email, département
- Filtres par rôle et statut
- CRUD complet : créer, modifier, supprimer
- Confirmation de suppression inline

### Analytics
- Résumé annuel (revenu, profit, acquisition, churn)
- Graphique de profit mensuel (Line Chart)
- Tableau de données mensuel détaillé

### Paramètres
- Formulaire profil éditable
- Toggle dark mode persisté (localStorage)
- Préférences de notifications
- Section sécurité / mot de passe

## Architecture

```
src/
├── components/
│   ├── layout/     # Sidebar, Header, Layout
│   ├── ui/         # Card, Badge, Avatar, StatsCard, Spinner
│   └── charts/     # RevenueChart, UserGrowthChart, ProfitChart
├── pages/          # DashboardPage, UsersPage, AnalyticsPage, SettingsPage
├── hooks/          # useUsers, useStats (React Query)
├── store/          # useAppStore (Zustand)
├── services/       # mockApi (données simulées)
├── types/          # Types TypeScript
└── utils/          # Formateurs (currency, date, number)
```

## Installation

```bash
git clone https://github.com/IEvianI/admin-dashboard.git
cd admin-dashboard
npm install
npm run dev
```

L'application est disponible sur `http://localhost:5173`.

## Build

```bash
npm run build
```
