import { useNavigate } from 'react-router-dom'

const MENU_ITEMS = [
  { key: 'home', label: 'Home', path: '/dashboard/home' },
  { key: 'search', label: 'Search Documents', path: '/dashboard/search-documents' },
  { key: 'vault', label: 'Vault', path: '/dashboard/vault' },
  { key: 'request', label: 'Request', path: '/dashboard/request' },
  { key: 'insight', label: 'Insight', disabled: true },
]

function DashboardMenu({ active }) {
  const navigate = useNavigate()

  return (
    <nav className="dashboard-menu" aria-label="Dashboard sections">
      {MENU_ITEMS.map((item) => {
        const isActive = active === item.key
        if (item.disabled) {
          return (
            <span key={item.key} className="menu-item menu-item--disabled" title="Coming soon">
              {item.label}
            </span>
          )
        }

        return (
          <button
            key={item.key}
            className={`menu-item ${isActive ? 'menu-item--active' : ''}`}
            onClick={() => navigate(item.path)}
            type="button"
          >
            {item.label}
          </button>
        )
      })}
    </nav>
  )
}

export default DashboardMenu
