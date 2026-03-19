import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './pages/LandingPage'
import PhonePage from './pages/PhonePage'
import OtpPage from './pages/OtpPage'
import PinSetupPage from './pages/PinSetupPage'
import PinLoginPage from './pages/PinLoginPage'
import DashboardPage from './pages/DashboardPage'
import DashboardHomePage from './pages/DashboardHomePage'
import DashboardSearchDocumentsPage from './pages/DashboardSearchDocumentsPage'
import DashboardVaultPage from './pages/DashboardVaultPage'
import DashboardRequestPage from './pages/DashboardRequestPage'
import AadhaarVerifyPage from './pages/AadhaarVerifyPage'
import AadhaarOtpPage from './pages/AadhaarOtpPage'
import EducationPage from './pages/EducationPage'
import HealthcarePage from './pages/HealthcarePage'
import FinancePage from './pages/FinancePage'
import EmploymentPage from './pages/EmploymentPage'
import ConsentsPage from './pages/ConsentsPage'
import OrganizationSignupPage from './pages/OrganizationSignupPage'
import OrganizationDashboardPage from './pages/OrganizationDashboardPage'
import OrganizationLoginPage from './pages/OrganizationLoginPage'

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

  :root {
    --color-bg: #ffffff;
    --color-surface: #f9fafb;
    --color-panel: #ffffff;
    --color-panel-soft: #f3f4f6;
    --color-text: #1f2937;
    --color-text-muted: #6b7280;
    --color-primary: #3b82f6;
    --color-primary-dark: #1f2937;
    --color-accent: #10b981;
    --color-accent-soft: #d1fae5;
    --color-success: #10b981;
    --color-warning: #f59e0b;
    --color-error: #ef4444;
    --color-info: #3b82f6;
    --border-subtle: rgba(107, 114, 128, 0.12);
    --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
    --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    --radius-sm: 0.375rem;
    --radius-md: 0.5rem;
    --radius-lg: 0.75rem;
    --space-1: 0.25rem;
    --space-2: 0.5rem;
    --space-3: 0.75rem;
    --space-4: 1rem;
    --space-5: 1.25rem;
    --space-6: 1.5rem;
    --space-7: 1.75rem;
    --space-8: 2rem;
    --space-10: 2.5rem;
    --space-12: 3rem;
    --font-body: 'Poppins', sans-serif;
    --font-display: 'Poppins', sans-serif;
    --color-brand: #e4c877;
    --shadow-card: 0 10px 24px rgba(10, 18, 28, 0.1);
    --text-xs: 0.75rem;
    --text-sm: 0.875rem;
    --text-md: 1rem;
    --text-lg: 1.125rem;
    --text-xl: 1.25rem;
    --text-2xl: 1.5rem;
    --text-3xl: 1.875rem;
  }

  * {
    box-sizing: border-box;
  }

  html,
  body,
  #root,
  .app-shell {
    min-height: 100%;
  }

  body {
    margin: 0;
    font-family: var(--font-body);
    color: var(--color-text);
    line-height: 1.6;
    letter-spacing: 0.3px;
    background: #f3f4f6;
  }

  .app-shell {
    padding: 0;
    min-height: 100vh;
  }

  .skip-link {
    position: absolute;
    left: var(--space-4);
    top: -3rem;
    z-index: 999;
    background: var(--color-brand);
    color: #1f1708;
    padding: var(--space-2) var(--space-4);
    border-radius: var(--radius-sm);
    text-decoration: none;
    font-weight: 700;
  }

  .skip-link:focus-visible {
    top: var(--space-4);
  }

  h1,
  h2,
  h3,
  h4 {
    margin-top: 0;
    font-family: var(--font-display);
    letter-spacing: 0.03em;
    line-height: 1.2;
  }

  h1 { font-size: var(--text-3xl); font-weight: 700; }
  h2 { font-size: var(--text-2xl); font-weight: 700; }
  h3 { font-size: var(--text-xl); font-weight: 700; }

  p {
    margin: 0;
  }

  :is(input, select, textarea, button, a):focus-visible {
    outline: 3px solid rgba(15, 138, 132, 0.66);
    outline-offset: 2px;
  }

  .landing,
  .landing-page,
  .dashboard,
  .dashboard-ref,
  .org-dashboard,
  .vault-page,
  .org-signup-card,
  .auth-card {
    animation: rise-in 460ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .landing {
    width: 100%;
    margin: 0;
  }

  .landing-page {
    background: linear-gradient(145deg, rgba(248, 243, 232, 0.98), rgba(240, 232, 217, 0.93));
    border: none;
    border-radius: 0;
    padding: clamp(var(--space-5), 4vw, var(--space-8));
    box-shadow: none;
    position: relative;
    overflow: hidden;
  }

  .landing-page::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    background-image:
      linear-gradient(90deg, rgba(196, 154, 58, 0.08) 1px, transparent 1px),
      linear-gradient(0deg, rgba(196, 154, 58, 0.08) 1px, transparent 1px);
    background-size: 36px 36px;
    mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.7), transparent 86%);
  }

  .landing-page > * {
    position: relative;
    z-index: 1;
  }

  .landing-topbar,
  .landing-hero,
  .value-strip,
  .role-strip,
  .flow {
    animation: stagger-in 500ms ease both;
    padding: 0 clamp(var(--space-4), 4vw, var(--space-6));
  }

  .landing-topbar { animation-delay: 40ms; }
  .landing-hero { animation-delay: 90ms; }
  .value-strip { animation-delay: 150ms; }
  .role-strip { animation-delay: 210ms; }
  .flow { animation-delay: 270ms; }

  .landing-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
    margin-bottom: var(--space-7);
  }

  .brand-block {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  .brand-logo {
    display: grid;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    border-radius: 0.6rem;
    font-family: var(--font-display);
    font-size: var(--text-lg);
    color: #221a0a;
    background: linear-gradient(165deg, #e2c16b, #b48824);
    border: 1px solid rgba(36, 28, 10, 0.2);
  }

  .brand-block strong {
    display: block;
    font-size: var(--text-xl);
    letter-spacing: 0.06em;
  }

  .brand-block p {
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }

  .launch-chip,
  .verified-badge,
  .signed-badge,
  .doc-count-badge,
  .request-status {
    display: inline-flex;
    align-items: center;
    gap: var(--space-1);
    padding: 0.18rem 0.62rem;
    border-radius: 999px;
    font-size: var(--text-xs);
    letter-spacing: 0.06em;
    font-weight: 700;
    text-transform: uppercase;
    border: 1px solid transparent;
  }

  .launch-chip,
  .verified-badge,
  .signed-badge,
  .request-status--approved {
    background: rgba(31, 143, 77, 0.12);
    color: #1d6f40;
    border-color: rgba(31, 143, 77, 0.34);
  }

  .request-status--pending {
    background: rgba(185, 111, 0, 0.12);
    color: #915500;
    border-color: rgba(185, 111, 0, 0.34);
  }

  .request-status--rejected {
    background: rgba(177, 43, 43, 0.12);
    color: #932626;
    border-color: rgba(177, 43, 43, 0.34);
  }

  .landing-hero {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(280px, 1fr);
    gap: clamp(var(--space-5), 4vw, var(--space-7));
    align-items: start;
  }

  .tag,
  .section-kicker,
  .uidai-label,
  .org-tag {
    color: #7f5f1e;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    font-weight: 700;
    font-size: var(--text-xs);
    margin-bottom: var(--space-3);
  }

  .lead,
  .vault-sub,
  .dash-sub,
  .helper-text,
  .section-hint,
  .meta,
  .doc-meta {
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }

  .hero-copy h1 {
    max-width: 18ch;
    margin-bottom: var(--space-3);
  }

  .cta-row,
  .quick-actions,
  .request-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
    margin-top: var(--space-4);
  }

  .hero-panel,
  .welcome-card,
  .stats-card,
  .top-used-card,
  .vault-card,
  .auth-card,
  .org-signup-card,
  .dash-card,
  .linked-phone-box,
  .empty-block {
    background: var(--color-panel);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-card);
  }

  .dashboard-ref-side,
  .dashboard-ref-center {
    background: transparent;
    border: none;
    box-shadow: none;
  }

  .doc-item,
  .org-applicant-card {
    background: rgba(255, 253, 248, 0.66);
    border: 1px solid rgba(20, 30, 45, 0.12);
    border-radius: var(--radius-md);
    box-shadow: 0 2px 8px rgba(10, 18, 28, 0.08);
  }

  .vault-body {
    display: grid;
    grid-template-columns: minmax(0, 1.7fr) minmax(280px, 0.4fr);
    gap: var(--space-5);
    align-items: start;
    padding: 0 clamp(var(--space-4), 4vw, var(--space-6));
  }

  .vault-card {
    background: linear-gradient(145deg, rgba(248, 243, 232, 0.94), rgba(240, 232, 217, 0.88));
    border: 1px solid rgba(196, 154, 58, 0.2);
    border-radius: var(--radius-lg);
    box-shadow: 0 10px 32px rgba(10, 18, 28, 0.11);
    padding: clamp(var(--space-5), 4vw, var(--space-6));
  }

  .vault-card--empty {
    background: repeating-linear-gradient(
      -45deg,
      rgba(248, 243, 232, 0.92),
      rgba(248, 243, 232, 0.92) 8px,
      rgba(240, 232, 217, 0.9) 8px,
      rgba(240, 232, 217, 0.9) 16px
    );
    border: 1px dashed rgba(196, 154, 58, 0.2);
  }

  .hero-panel::after {
    content: '';
    position: absolute;
    width: 11rem;
    height: 11rem;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(196, 154, 58, 0.26), transparent 70%);
    right: -3.5rem;
    top: -3.5rem;
  }

  .hero-panel ul {
    padding-left: 1.1rem;
    margin: var(--space-3) 0 var(--space-5);
  }

  .hero-metrics {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-3);
  }

  .hero-metrics article {
    background: var(--color-panel-soft);
    border-radius: var(--radius-md);
    padding: var(--space-3);
    border: 1px solid rgba(196, 154, 58, 0.24);
  }

  .hero-metrics strong {
    display: block;
    font-size: var(--text-xl);
    color: #5b4315;
  }

  .value-strip,
  .role-strip {
    margin-top: var(--space-5);
    display: grid;
    gap: var(--space-3);
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }

  .value-strip article,
  .role-strip article,
  .flow {
    background: rgba(255, 253, 248, 0.88);
    border: 1px solid rgba(196, 154, 58, 0.26);
    border-radius: var(--radius-md);
    padding: var(--space-5);
  }

  .flow {
    margin-top: var(--space-6);
  }

  .flow ol {
    margin: var(--space-3) 0 0;
    padding-left: 1.1rem;
  }

  .dashboard,
  .dashboard-ref,
  .vault-page,
  .org-dashboard {
    width: 100%;
    margin: 0;
    color: var(--color-text);
  }

  .dashboard-ref {
    display: flex;
    flex-direction: row;
    gap: 0;
    width: 100%;
    min-height: 100vh;
  }

  .dash-rail {
    display: flex;
    flex-direction: column;
    width: 72px;
    flex: 0 0 72px;
    background: #f7f3ea;
    border-right: 1px solid rgba(30, 36, 48, 0.1);
    padding: var(--space-3) 0;
    align-items: center;
    gap: var(--space-2);
    position: relative;
    z-index: 20;
  }

  .vault-page,
  .org-dashboard,
  .dashboard {
    display: grid;
    gap: var(--space-4);
  }

  .dashboard-ref-main {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(280px, 0.4fr);
    gap: var(--space-5);
    align-items: start;
    padding: clamp(var(--space-4), 3vw, var(--space-6)) clamp(var(--space-4), 4vw, var(--space-6));
    flex: 1 1 auto;
    overflow-y: auto;
    position: relative;
    z-index: 1;
  }

  .dash-body,
  .org-main,
  .vault-body {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
    padding: clamp(var(--space-4), 3vw, var(--space-6));
  }
  .vault-card {
    background: linear-gradient(145deg, rgba(248, 243, 232, 0.94), rgba(240, 232, 217, 0.88));
    border: 1px solid rgba(196, 154, 58, 0.2);
    border-radius: var(--radius-lg);
    box-shadow: 0 10px 32px rgba(10, 18, 28, 0.12);
  }
  .dashboard-ref-center {
    background: linear-gradient(145deg, rgba(248, 243, 232, 0.94), rgba(240, 232, 217, 0.88));
    border: 1px solid rgba(196, 154, 58, 0.2);
    border-radius: var(--radius-lg);
    box-shadow: 0 10px 32px rgba(10, 18, 28, 0.11);
    padding: clamp(var(--space-5), 4vw, var(--space-6));
  }

  .dashboard-ref-side,
  .vault-card,
  .org-panel,
  .dash-card {
    padding: clamp(var(--space-4), 3vw, var(--space-6));
  }

  .mini-stats-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    border-radius: var(--radius-md);
    border: 1px solid rgba(30, 36, 48, 0.14);
    gap: var(--space-3);
    margin-bottom: var(--space-3);
  }

  .mini-stats-grid > article,
  .stats-card,
  .mini-stats-grid > article,
  .stats-card,
  .top-used-card {
    background: rgba(255, 253, 248, 0.76);
    border-radius: var(--radius-md);
    border: 1px solid rgba(30, 36, 48, 0.14);
    padding: var(--space-3);
    box-shadow: 0 4px 12px rgba(10, 18, 28, 0.06);
  }

  .welcome-card {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--space-4);
    align-items: center;
    margin-bottom: var(--space-5);
    position: relative;
    overflow: hidden;
    padding: clamp(var(--space-4), 2.4vw, var(--space-5));
  }

  .welcome-card h1 {
    color: #0f1620;
    font-size: clamp(1.55rem, 2.2vw, 2.1rem);
    line-height: 1.12;
    margin-bottom: var(--space-3);
    max-width: 18ch;
  }

  .welcome-card p {
    max-width: 62ch;
    font-size: clamp(0.95rem, 1.02vw, 1.08rem);
    color: #263247;
  }

  .welcome-card::before {
    content: '';
    position: absolute;
    inset: 0;
    opacity: 0.55;
    pointer-events: none;
  }

  .dashboard-ref--home .welcome-card::before {
    background: linear-gradient(110deg, rgba(36, 114, 224, 0.18), rgba(36, 114, 224, 0.05) 42%, transparent 72%);
  }

  .dashboard-ref--search .welcome-card::before {
    background: linear-gradient(110deg, rgba(9, 132, 105, 0.17), rgba(9, 132, 105, 0.05) 44%, transparent 72%);
  }

  .dashboard-ref--requests .welcome-card::before {
    background: linear-gradient(110deg, rgba(197, 127, 14, 0.2), rgba(197, 127, 14, 0.06) 44%, transparent 72%);
  }

  .dashboard-ref--vault .welcome-card::before {
    background: linear-gradient(110deg, rgba(116, 63, 186, 0.18), rgba(116, 63, 186, 0.06) 44%, transparent 72%);
  }

  .dashboard-ref--org .welcome-card::before {
    background: linear-gradient(110deg, rgba(12, 87, 129, 0.18), rgba(12, 87, 129, 0.06) 44%, transparent 72%);
  }

  .dashboard-ref--home .section-kicker {
    color: #245eb7;
  }

  .dashboard-ref--search .section-kicker {
    color: #0a6e58;
  }

  .dashboard-ref--requests .section-kicker {
    color: #996108;
  }

  .dashboard-ref--vault .section-kicker {
    color: #6b2fb2;
  }

  .dashboard-ref--org .section-kicker {
    color: #0c5781;
  }

  .dashboard-ref--home .welcome-figure,
  .dashboard-ref--home .mini-stats-grid > article:first-child h3,
  .dashboard-ref--home .stats-card h3,
  .dashboard-ref--home .top-used-card h3 {
    color: #245eb7;
  }

  .dashboard-ref--search .welcome-figure,
  .dashboard-ref--search .mini-stats-grid > article:first-child h3,
  .dashboard-ref--search .stats-card h3,
  .dashboard-ref--search .top-used-card h3 {
    color: #0a6e58;
  }

  .dashboard-ref--requests .welcome-figure,
  .dashboard-ref--requests .mini-stats-grid > article:first-child h3,
  .dashboard-ref--requests .stats-card h3,
  .dashboard-ref--requests .top-used-card h3 {
    color: #996108;
  }

  .dashboard-ref--vault .welcome-figure,
  .dashboard-ref--vault .mini-stats-grid > article:first-child h3,
  .dashboard-ref--vault .stats-card h3,
  .dashboard-ref--vault .top-used-card h3 {
    color: #6b2fb2;
  }

  .dashboard-ref--org .welcome-figure,
  .dashboard-ref--org .mini-stats-grid > article:first-child h3,
  .dashboard-ref--org .stats-card h3,
  .dashboard-ref--org .top-used-card h3 {
    color: #0c5781;
  }

  .dashboard-ref--home .dashboard-ref-side > * {
    border-left: 3px solid rgba(36, 94, 183, 0.4);
  }

  .dashboard-ref--search .dashboard-ref-side > * {
    border-left: 3px solid rgba(10, 110, 88, 0.4);
  }

  .dashboard-ref--requests .dashboard-ref-side > * {
    border-left: 3px solid rgba(153, 97, 8, 0.4);
  }

  .dashboard-ref--vault .dashboard-ref-side > * {
    border-left: 3px solid rgba(107, 47, 178, 0.4);
  }

  .dashboard-ref--org .dashboard-ref-side > * {
    border-left: 3px solid rgba(12, 87, 129, 0.4);
  }

  .auth-card > * + *,
  .org-signup-card > * + *,
  .vault-card > * + *,
  .dashboard-ref-center > * + *,
  .dashboard-ref-side > * + *,
  .org-panel > * + * {
    margin-top: var(--space-3);
  }

  .section-head,
  .request-summary,
  .vault-header,
  .org-header {
    margin-bottom: var(--space-4);
  }

  .ref-doc-main,
  .doc-item-body {
    display: grid;
    gap: var(--space-1);
  }

  .top-used-card ol {
    margin: var(--space-3) 0 0;
    padding-left: var(--space-4);
  }

  .welcome-figure,
  .dash-card-icon,
  .vault-icon,
  .aadhaar-logo,
  .doc-item-icon,
  .ref-doc-icon,
  .rail-logo {
    width: 2.4rem;
    height: 2.4rem;
    display: grid;
    place-items: center;
    border-radius: 0.7rem;
    background: linear-gradient(170deg, rgba(196, 154, 58, 0.25), rgba(15, 138, 132, 0.2));
    border: 1px solid rgba(17, 26, 38, 0.14);
  }

  .sparkline {
    display: grid;
    grid-template-columns: repeat(10, 1fr);
    gap: 4px;
    margin-top: var(--space-3);
  }

  .sparkline span {
    background: linear-gradient(180deg, rgba(196, 154, 58, 0.85), rgba(15, 138, 132, 0.45));
    border-radius: 999px;
    min-height: 8px;
  }

  .ref-list,
  .doc-list,
  .org-applicant-list {
    display: grid;
    gap: var(--space-3);
  }

  .ref-row,
  .doc-item,
  .org-applicant-card,
  .request-item {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: var(--space-3);
    align-items: center;
    padding: var(--space-3);
    transition: transform 180ms ease, box-shadow 180ms ease;
    background: rgba(255, 253, 248, 0.7);
    border: 1px solid rgba(20, 30, 45, 0.12);
    border-radius: var(--radius-md);
    box-shadow: 0 2px 8px rgba(10, 18, 28, 0.06);
  }

  .ref-row:hover,
  .doc-item:hover,
  .org-applicant-card:hover,
  .request-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(10, 18, 28, 0.1);
  }

  .auth-card,
  .org-signup-card {
    width: min(520px, 100%);
    margin: clamp(var(--space-4), 5vh, var(--space-8)) auto;
    background: linear-gradient(135deg, rgba(255, 253, 248, 0.98), rgba(248, 243, 232, 0.95));
    border: 1px solid rgba(196, 154, 58, 0.3);
    border-radius: var(--radius-lg);
    box-shadow: 0 20px 60px rgba(10, 18, 28, 0.2);
    padding: clamp(var(--space-5), 4vw, var(--space-7));
  }

  .auth-form,
  .vault-form {
    margin-top: var(--space-4);
    display: grid;
    gap: var(--space-4);
  }

  .form-row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-3);
  }

  .form-group {
    display: grid;
    gap: var(--space-2);
  }

  :is(label, .linked-phone-label) {
    font-weight: 700;
    font-size: var(--text-sm);
    color: #273041;
  }

  :is(input, select, textarea) {
    width: 100%;
    border: 1px solid rgba(20, 30, 45, 0.2);
    border-radius: var(--radius-sm);
    padding: 0.68rem 0.78rem;
    background: #fffdf8;
    color: var(--color-text);
    font-size: var(--text-md);
    transition: border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease;
  }

  :is(input, select, textarea):hover {
    border-color: rgba(15, 138, 132, 0.52);
  }

  :is(input, select, textarea):focus {
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px rgba(15, 138, 132, 0.14);
    transform: translateY(-1px);
  }

  input[type='checkbox'],
  input[type='radio'] {
    width: 1rem;
    height: 1rem;
    padding: 0;
    margin: 0;
    border-radius: 0.3rem;
    border: 1px solid rgba(20, 30, 45, 0.26);
    box-shadow: none;
    transform: none;
    background: #fff;
    accent-color: #0c5781;
    flex: 0 0 auto;
  }

  :is(.primary-btn, .secondary-btn, .back-btn, .revoke-btn, .org-logout, .rail-btn) {
    appearance: none;
    border: 1px solid transparent;
    border-radius: 0.62rem;
    font-family: var(--font-body);
    font-weight: 700;
    font-size: var(--text-sm);
    letter-spacing: 0.04em;
    padding: 0.62rem 1rem;
    cursor: pointer;
    transition: transform 170ms ease, box-shadow 170ms ease, background-color 170ms ease, border-color 170ms ease;
    text-decoration: none;
  }

  .primary-btn {
    color: #231907;
    background: linear-gradient(160deg, #e4c877, #bc8f2e);
    border-color: rgba(89, 64, 18, 0.4);
    box-shadow: 0 10px 20px rgba(138, 102, 30, 0.24);
    position: relative;
  }

  .secondary-btn,
  .back-btn,
  .rail-btn,
  .org-logout {
    color: #213044;
    background: #f7f3ea;
    border-color: rgba(20, 30, 45, 0.2);
  }

  .revoke-btn {
    color: #8f2424;
    background: #fff5f5;
    border-color: rgba(177, 43, 43, 0.32);
  }

  :is(.primary-btn, .secondary-btn, .back-btn, .revoke-btn, .org-logout, .rail-btn):hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 8px 18px rgba(15, 22, 34, 0.14);
  }

  :is(.primary-btn, .secondary-btn, .back-btn, .revoke-btn, .org-logout, .rail-btn):active:not(:disabled) {
    transform: translateY(0);
  }

  .sm-btn {
    padding: 0.48rem 0.72rem;
    font-size: var(--text-xs);
  }

  .primary-btn:disabled,
  .secondary-btn:disabled,
  .revoke-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  .primary-btn:disabled::after {
    content: '';
    width: 0.75rem;
    height: 0.75rem;
    border: 2px solid rgba(35, 25, 7, 0.25);
    border-top-color: rgba(35, 25, 7, 0.85);
    border-radius: 50%;
    display: inline-block;
    margin-left: var(--space-2);
    vertical-align: -0.12rem;
    animation: spin 900ms linear infinite;
  }

  .progress-indicator {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    margin-bottom: var(--space-4);
  }

  .progress-step {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    padding: 0.4rem 0.58rem;
    border-radius: 999px;
    background: rgba(31, 43, 64, 0.08);
    border: 1px solid rgba(31, 43, 64, 0.15);
    font-weight: 600;
    font-size: var(--text-xs);
  }

  .progress-step.active {
    background: rgba(196, 154, 58, 0.2);
    border-color: rgba(153, 119, 36, 0.5);
  }

  .progress-step.done {
    background: rgba(31, 143, 77, 0.12);
    border-color: rgba(31, 143, 77, 0.35);
  }

  .progress-dot {
    width: 1.2rem;
    height: 1.2rem;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: var(--text-xs);
    font-weight: 700;
    background: #ffffff;
    border: 1px solid rgba(20, 30, 45, 0.22);
  }

  .error-msg,
  .success-msg,
  .info-banner,
  .doc-success-banner {
    margin-top: var(--space-3);
    border-radius: var(--radius-sm);
    padding: var(--space-3);
    border: 1px solid transparent;
    font-size: var(--text-sm);
  }

  .error-msg {
    color: #7f1616;
    background: rgba(177, 43, 43, 0.1);
    border-color: rgba(177, 43, 43, 0.24);
  }

  .success-msg,
  .doc-success-banner {
    color: #1b7040;
    background: rgba(31, 143, 77, 0.12);
    border-color: rgba(31, 143, 77, 0.28);
  }

  .info-banner {
    color: #21449a;
    background: rgba(31, 79, 191, 0.1);
    border-color: rgba(31, 79, 191, 0.27);
  }

  .empty-block {
    text-align: center;
    padding: var(--space-6);
    border-style: dashed;
    background: repeating-linear-gradient(
      -45deg,
      rgba(248, 243, 232, 0.92),
      rgba(248, 243, 232, 0.92) 8px,
      rgba(240, 232, 217, 0.9) 8px,
      rgba(240, 232, 217, 0.9) 16px
    );
  }

  .field-checkboxes,
  .radio-group {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  .field-pill,
  .radio-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.52rem;
    border: 1px solid rgba(20, 30, 45, 0.22);
    border-radius: 999px;
    padding: 0.52rem 0.78rem;
    background: #fffdf9;
    font-size: var(--text-sm);
    font-weight: 600;
    line-height: 1.25;
    cursor: pointer;
  }

  .field-pill.active,
  .radio-pill.active {
    background: var(--color-accent-soft);
    border-color: rgba(15, 138, 132, 0.48);
  }

  .dashboard-ref--org .field-checkboxes {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.62rem;
  }

  .dashboard-ref--org .field-pill {
    width: 100%;
    justify-content: flex-start;
    border-radius: 0.9rem;
    padding: 0.66rem 0.78rem;
    background: rgba(255, 253, 248, 0.92);
  }

  .org-main {
    display: grid;
    grid-template-columns: minmax(0, 1.7fr) minmax(280px, 0.4fr);
    gap: var(--space-4);
    align-items: start;
    padding: clamp(var(--space-4), 3vw, var(--space-6));
  }

  .org-panel {
    background: transparent;
    border: none;
    border-radius: 0;
    box-shadow: none;
    padding: 0;
  }

  .org-panel--queue,
  .org-panel--approved {
    border-top: 1px solid rgba(30, 36, 48, 0.14);
    padding-top: var(--space-4);
  }

  .org-panel--builder {
    background: linear-gradient(145deg, rgba(248, 243, 232, 0.94), rgba(240, 232, 217, 0.88));
    border: 1px solid rgba(196, 154, 58, 0.2);
    border-radius: var(--radius-lg);
    box-shadow: 0 10px 28px rgba(10, 18, 28, 0.1);
    padding: clamp(var(--space-4), 2.4vw, var(--space-5));
    align-self: start;
  }

  .rail-nav {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    flex: 1 1 auto;
  }

  .rail-btn--active {
    background: rgba(196, 154, 58, 0.2);
    border-color: rgba(155, 119, 36, 0.4);
  }

  .rail-btn--disabled,
  .rail-btn:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  .dashboard-ref-main > *,
  .vault-body > *,
  .org-main > *,
  .dash-grid > * {
    animation: stagger-in 460ms ease both;
  }

  .dashboard-ref-main > *:nth-child(1),
  .vault-body > *:nth-child(1),
  .org-main > *:nth-child(1),
  .dash-grid > *:nth-child(1) { animation-delay: 50ms; }

  .dashboard-ref-main > *:nth-child(2),
  .vault-body > *:nth-child(2),
  .org-main > *:nth-child(2),
  .dash-grid > *:nth-child(2) { animation-delay: 120ms; }

  .dashboard-ref-main > *:nth-child(3),
  .vault-body > *:nth-child(3),
  .org-main > *:nth-child(3),
  .dash-grid > *:nth-child(3) { animation-delay: 190ms; }

  button[title] {
    position: relative;
  }

  button[title]:hover::after,
  button[title]:focus-visible::after {
    content: attr(title);
    position: absolute;
    left: calc(100% + 0.45rem);
    top: 50%;
    transform: translateY(-50%);
    background: #121b2c;
    color: #f8f3e8;
    padding: 0.24rem 0.44rem;
    border-radius: var(--radius-sm);
    font-size: var(--text-xs);
    white-space: nowrap;
    z-index: 2000;
    pointer-events: none;
  }

  @media (max-width: 1024px) {
    .dashboard-ref-main,
    .landing-hero {
      grid-template-columns: 1fr;
    }

    .dashboard-ref-main,
    .vault-body,
    .org-main,
    .dash-body {
      padding: var(--space-4);
      gap: var(--space-4);
    }

    .landing-page {
      padding: var(--space-4);
    }

    .landing-topbar,
    .landing-hero,
    .value-strip,
    .role-strip,
    .flow {
      padding: 0 var(--space-3);
    }

    .landing-topbar {
      align-items: flex-start;
      flex-direction: column;
      margin-bottom: var(--space-5);
    }

    .form-row,
    .hero-metrics,
    .mini-stats-grid,
    .welcome-card,
    .ref-row,
    .doc-item,
    .org-applicant-card,
    .request-item {
      grid-template-columns: 1fr;
    }

    button[title]:hover::after,
    button[title]:focus-visible::after {
      left: 0;
      top: calc(100% + 0.4rem);
      transform: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 1ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 1ms !important;
      scroll-behavior: auto !important;
    }
  }

  @keyframes rise-in {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes stagger-in {
    from {
      opacity: 0;
      transform: translateY(14px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`

function App() {
  return (
    <>
      <style>{globalStyles}</style>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="app-shell" id="main-content">
        <Routes>
          {/* Public */}
          <Route path="/" element={<main className="landing"><LandingPage /></main>} />
          <Route path="/auth/phone" element={<main className="landing"><PhonePage /></main>} />
          <Route path="/auth/otp" element={<main className="landing"><OtpPage /></main>} />
          <Route path="/auth/pin-setup" element={<main className="landing"><PinSetupPage /></main>} />
          <Route path="/auth/pin-login" element={<main className="landing"><PinLoginPage /></main>} />
          <Route path="/org/login" element={<OrganizationLoginPage />} />
          <Route path="/org/signup" element={<OrganizationSignupPage />} />
          <Route path="/org/dashboard" element={<OrganizationDashboardPage />} />
          {/* Protected */}
          <Route path="/dashboard" element={<Navigate to="/dashboard/home" replace />} />
          <Route path="/dashboard/legacy" element={<DashboardPage />} />
          <Route path="/dashboard/home" element={<DashboardHomePage />} />
          <Route path="/dashboard/search-documents" element={<DashboardSearchDocumentsPage />} />
          <Route path="/dashboard/vault" element={<DashboardVaultPage />} />
          <Route path="/dashboard/request" element={<DashboardRequestPage />} />
          <Route path="/aadhaar/verify" element={<main className="landing"><AadhaarVerifyPage /></main>} />
          <Route path="/aadhaar/otp" element={<main className="landing"><AadhaarOtpPage /></main>} />
          <Route path="/vault/education" element={<EducationPage />} />
          <Route path="/vault/healthcare" element={<HealthcarePage />} />
          <Route path="/vault/finance" element={<FinancePage />} />
          <Route path="/vault/employment" element={<EmploymentPage />} />
          <Route path="/consents" element={<ConsentsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  )
}

export default App
