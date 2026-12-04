'use client'

import { useState } from 'react'
import { LockKeyhole } from 'lucide-react'
import { Trail, useStore } from './apo-shell'

export function Account() {
  const [demo, setDemo] = useState(false)
  const { ready } = useStore()
  return <main id="main" className="wrap inner-page"><Trail current="Особистий кабінет"/><div className="page-heading"><span className="eyebrow">ОСОБИСТИЙ КАБІНЕТ</span><h1>Вхід до кабінету</h1></div><form className="panel account-panel" onSubmit={event => { event.preventDefault(); event.currentTarget.reset(); setDemo(true) }}><span className="benefit-icon"><LockKeyhole size={22}/></span><h2>Демонстраційна форма</h2><p>Використовуйте вигадані дані. Реального входу та перевірки пароля немає.</p><div className="form-fields"><label>Електронна пошта<input required type="email" placeholder="demo@example.com" autoComplete="username"/></label><label>Пароль<input type="password" required autoComplete="current-password"/></label></div><button className="action primary" disabled={!ready}>Спробувати вхід</button><p className="muted" role="status">{demo ? 'Демо-форму перевірено в браузері. Вхід не виконано, дані не надіслано.' : ''}</p></form></main>
}
