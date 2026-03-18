import { useNavigate } from 'react-router-dom'
import styles from './Profile.module.css'

const PLANS = [
  { id: 'basic',    label: 'Basic',    price: '$6.99',  quality: 'HD',     screens: 1 },
  { id: 'standard', label: 'Standard', price: '$13.99', quality: 'Full HD', screens: 2, current: true },
  { id: 'premium',  label: 'Premium',  price: '$19.99', quality: '4K UHD',  screens: 4 },
]

export default function Profile({ watchlistCount = 0 }) {
  const navigate = useNavigate()

  return (
    <main className={styles.main}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.avatar}>JD</div>
        <div>
          <h1 className={styles.name}>John Doe</h1>
          <p className={styles.email}>john.doe@email.com</p>
          <span className={styles.planBadge}>Standard Plan</span>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statNum}>{watchlistCount}</span>
          <span className={styles.statLabel}>In My List</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNum}>23</span>
          <span className={styles.statLabel}>Watched</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNum}>142h</span>
          <span className={styles.statLabel}>Watch Time</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNum}>4</span>
          <span className={styles.statLabel}>Reviews</span>
        </div>
      </div>

      {/* Plans */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Subscription Plan</h2>
        <div className={styles.plans}>
          {PLANS.map(plan => (
            <div key={plan.id} className={`${styles.plan} ${plan.current ? styles.planCurrent : ''}`}>
              {plan.current && <span className={styles.planCurrentBadge}>Current Plan</span>}
              <div className={styles.planName}>{plan.label}</div>
              <div className={styles.planPrice}>{plan.price}<span>/mo</span></div>
              <ul className={styles.planFeatures}>
                <li>{plan.quality} quality</li>
                <li>{plan.screens} screen{plan.screens > 1 ? 's' : ''} at once</li>
                <li>Unlimited movies & shows</li>
                <li>Download on mobile</li>
              </ul>
              {!plan.current && (
                <button className={styles.planBtn}>Switch Plan</button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Settings */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Account Settings</h2>
        <div className={styles.settingsList}>
          {[
            'Change Email',
            'Change Password',
            'Manage Payment',
            'Notification Preferences',
            'Privacy Settings',
            'Parental Controls',
          ].map(item => (
            <button key={item} className={styles.settingItem}>
              <span>{item}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          ))}
        </div>
      </section>

      <button className={styles.signOutBtn}>Sign Out</button>
    </main>
  )
}
