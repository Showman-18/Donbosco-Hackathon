import { useLocation, useNavigate } from 'react-router-dom'

const MENU_ITEMS = [
  { key: 'home', label: 'Home', icon: '◉', path: '/dashboard/home' },
  { key: 'search', label: 'Search', icon: '⌕', path: '/dashboard/search-documents' },
  { key: 'vault', label: 'Vault', icon: '▦', path: '/dashboard/vault' },
  { key: 'request', label: 'Request', icon: '✦', path: '/dashboard/request' },
  { key: 'insight', label: 'Insight', icon: '◎', disabled: true },
]

function getActiveKey(pathname) {
  if (pathname.startsWith('/dashboard/search-documents')) return 'search'
  if (pathname.startsWith('/dashboard/vault')) return 'vault'
  if (pathname.startsWith('/dashboard/request')) return 'request'
  return 'home'
}

function DashboardRail({ onLogout }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const activeKey = getActiveKey(pathname)

  return (
    <aside className="dash-rail">
      <div className="rail-logo">CV</div>
      <nav className="rail-nav" aria-label="Dashboard Navigation">
        {MENU_ITEMS.map((item) => {
          if (item.disabled) {
            return (
              <button key={item.key} className="rail-btn rail-btn--disabled" type="button" title="Coming soon">
                <span>{item.icon}</span>
              </button>
            )
          }

          return (
            <button
              key={item.key}
              className={`rail-btn ${activeKey === item.key ? 'rail-btn--active' : ''}`}
              type="button"
              onClick={() => navigate(item.path)}
              title={item.label}
            >
              <span>{item.icon}</span>
            </button>
          )
        })}
      </nav>
      <button className="rail-btn rail-btn--logout" type="button" onClick={onLogout} title="Logout">
        <span>↦</span>
      </button>
    </aside>
  )
}

export default DashboardRail
