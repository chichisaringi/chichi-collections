import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function Login() {
  const [isRegister, setIsRegister] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { t } = useTranslation()

  const handleSubmit = async () => {
    const endpoint = isRegister ? 'register' : 'login'
    const body = isRegister ? form : { email: form.email, password: form.password }
    try {
      const res = await fetch(`https://chichi-collections.onrender.com/api/auth/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })
      const data = await res.json()
      if (!res.ok) return setError(data.message)
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      navigate('/account')
    } catch (err) {
      setError('Something went wrong')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="w-full max-w-md">
        <h1 className="text-2xl md:text-3xl tracking-widest text-center mb-10">
          {isRegister ? t('createAccount') : t('loginTitle')}
        </h1>

        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

        {isRegister && (
          <input
            placeholder={t('fullName')}
            className="w-full border border-gray-300 px-4 py-3 mb-4 text-sm tracking-widest outline-none focus:border-black"
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
        )}

        <input
          placeholder={t('email')}
          type="email"
          className="w-full border border-gray-300 px-4 py-3 mb-4 text-sm tracking-widest outline-none focus:border-black"
          onChange={e => setForm({ ...form, email: e.target.value })}
        />

        <input
          placeholder={t('password')}
          type="password"
          className="w-full border border-gray-300 px-4 py-3 mb-6 text-sm tracking-widest outline-none focus:border-black"
          onChange={e => setForm({ ...form, password: e.target.value })}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-black text-white py-4 tracking-widest text-sm hover:bg-[#c9a84c] transition-all mb-4"
        >
          {isRegister ? t('createAccount') : t('loginTitle')}
        </button>

        <p
          className="text-center text-xs tracking-widest text-gray-500 cursor-pointer hover:text-black"
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister ? t('haveAccount') : t('noAccount')}
        </p>
      </div>
    </div>
  )
}

export default Login