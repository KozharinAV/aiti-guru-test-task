import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLoginMutation } from '@/store/api/authApi'
import { useActions } from '@/store'
import { LoginTexts, LOGIN_ERROR_TRANSLATIONS } from '@/constants/texts'
import type { LoginFormErrors } from '@/components/Login/types'

export type { LoginFormErrors } from '@/components/Login/types'

export const useLoginForm = () => {
  const [errors, setErrors] = useState<LoginFormErrors>({})

  const [login, { isLoading }] = useLoginMutation()
  const { setCredentials } = useActions()
  const navigate = useNavigate()

  const handleSubmit = async (values: { username: string; password: string; remember: boolean }) => {
    setErrors({})

    const username = values.username?.trim() ?? ''
    const password = values.password ?? ''

    const fieldErrors: LoginFormErrors = {}
    if (!username) fieldErrors.username = LoginTexts.UsernameRequired
    if (!password) fieldErrors.password = LoginTexts.PasswordRequired
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors)
      return
    }

    try {
      const result = await login({ username, password }).unwrap()
      
      setCredentials({
        token: result.token,
        user: {
          id: result.id,
          username: result.username,
          email: result.email,
        },
        rememberMe: values.remember || false,
      })
      
      navigate('/')
    } catch (error: any) {
      const rawMessage = error?.data?.message?.trim?.() ?? ''
      const translated = typeof rawMessage === 'string' && LOGIN_ERROR_TRANSLATIONS[rawMessage]
      const message = translated || rawMessage || LoginTexts.LoginError

      if (rawMessage === 'Username and password required') {
        setErrors({
          username: LoginTexts.UsernameRequired,
          password: LoginTexts.PasswordRequired,
        })
      } else {
        setErrors({
          username: message,
          password: message,
        })
      }
      throw error
    }
  }

  const clearFieldError = (field: 'username' | 'password') => {
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  return {
    errors,
    isLoading,
    handleSubmit,
    clearFieldError,
  }
}
