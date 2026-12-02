
import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent, ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  getProfile,
  updateProfile,
} from '../../api/profile'

import {
  colors,
  shadows,
  text,
} from '../../styles/theme'

import {
  buttonStyles,
  inputStyles,
  cardStyles,
} from '../../styles/components'

export default function ProfileSetup() {
  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [form, setForm] = useState({
    fullName: '',
    age: '',
    location: '',
    languages: '',
    bio: '',
    phone: '',
    resumeUrl: '',
  })

  // ==========================================
  // LOAD PROFILE FROM DATABASE
  // ==========================================

  useEffect(() => {
    let isMounted = true

    async function loadProfile() {
      try {
        setLoading(true)
        setError('')

        const data = await getProfile()

        console.log('PROFILE RESPONSE:', data)
        console.log(
          'PROFILE COMPLETION:',
          data.isProfileComplete
        )

        if (!isMounted) return

        // If profile is already completed,
        // redirect user to dashboard.
        if (data.isProfileComplete === true) {
          navigate('/user/dashboard', {
            replace: true,
          })
          return
        }

        // If profile is incomplete,
        // load previously saved information.
        setForm({
          fullName: data.fullName ?? '',
          age: data.age?.toString() ?? '',
          location: data.location ?? '',
          languages: data.languages?.join(', ') ?? '',
          bio: data.bio ?? '',
          phone: data.phone ?? '',
          resumeUrl: data.resumeUrl ?? '',
        })
      } catch (err) {
        console.error('PROFILE FETCH ERROR:', err)

        if (isMounted) {
          setError(
            'Unable to load your profile. Please try again.'
          )
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadProfile()

    return () => {
      isMounted = false
    }
  }, [navigate])

  // ==========================================
  // HANDLE INPUT CHANGES
  // ==========================================

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // ==========================================
  // SUBMIT PROFILE
  // ==========================================

  async function handleSubmit(
    e: FormEvent<HTMLFormElement>
  ) {
    e.preventDefault()

    setError('')
    setSuccess('')

    // Validate required fields
    if (
      !form.fullName.trim() ||
      !form.bio.trim()
    ) {
      setError('Full name and bio are required.')
      return
    }

    // Validate age
    const ageValue = form.age.trim()
      ? Number(form.age)
      : null

    if (
      ageValue !== null &&
      (
        !Number.isInteger(ageValue) ||
        ageValue < 13 ||
        ageValue > 120
      )
    ) {
      setError('Age must be between 13 and 120.')
      return
    }

    // Validate resume URL
    if (
      form.resumeUrl.trim() &&
      !/^https?:\/\//i.test(form.resumeUrl.trim())
    ) {
      setError(
        'Resume URL must start with http:// or https://'
      )
      return
    }

    try {
      setSaving(true)

      // STEP 1: SAVE PROFILE TO DATABASE
      await updateProfile({
        fullName: form.fullName.trim(),
        bio: form.bio.trim(),
        age: ageValue,
        location: form.location.trim(),
        languages: form.languages
          .split(',')
          .map((language) => language.trim())
          .filter(Boolean),
        phone: form.phone.trim(),
        resumeUrl: form.resumeUrl.trim() || null,
      })

      // STEP 2: FETCH PROFILE AGAIN
      // This verifies the actual saved database data.
      const savedProfile = await getProfile()

      console.log(
        'SAVED PROFILE RESPONSE:',
        savedProfile
      )

      // STEP 3: CHECK COMPLETION
      if (savedProfile.isProfileComplete === true) {
        setSuccess('Profile completed successfully!')

        // STEP 4: GO TO DASHBOARD
        navigate('/user/dashboard', {
          replace: true,
        })
      } else {
        setError(
          'Your profile is still incomplete. Please check your full name and bio.'
        )
      }
    } catch (err: unknown) {
      console.error('PROFILE UPDATE ERROR:', err)

      if (
        typeof err === 'object' &&
        err !== null &&
        'response' in err
      ) {
        const response = (
          err as {
            response?: {
              data?: {
                error?: string
              }
            }
          }
        ).response

        setError(
          response?.data?.error ||
          'Failed to save your profile. Please try again.'
        )
      } else {
        setError(
          'Something went wrong. Please try again.'
        )
      }
    } finally {
      setSaving(false)
    }
  }

  // ==========================================
  // REUSABLE FIELD LABEL
  // ==========================================

  function FieldLabel({
    htmlFor,
    children,
    required = false,
  }: {
    htmlFor: string
    children: ReactNode
    required?: boolean
  }) {
    return (
      <label
        htmlFor={htmlFor}
        className={`${text.label} mb-2 block`}
      >
        {children}

        {required && (
          <span className={`ml-1 ${colors.danger}`}>
            *
          </span>
        )}
      </label>
    )
  }

  // ==========================================
  // LOADING SCREEN
  // ==========================================

  if (loading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${colors.bg}`}
      >
        <p className={text.muted}>
          Loading your profile...
        </p>
      </div>
    )
  }

  // ==========================================
  // PROFILE SETUP PAGE
  // ==========================================

  return (
    <div className={`min-h-screen ${colors.bg} px-5 py-12`}>
      <div className="mx-auto max-w-2xl">

        {/* HEADER */}
        <div className="mb-8">
          <p className={text.metaMono}>
            PROFILE SETUP
          </p>

          <h1 className={`${text.h1} mt-3`}>
            Let's build your profile
          </h1>

          <p className={`${text.muted} mt-3`}>
            Add your information to get your portfolio dashboard ready.
          </p>
        </div>

        {/* PROFILE FORM */}
        <form
          onSubmit={handleSubmit}
          className={`
            ${cardStyles.base}
            ${cardStyles.paddingLg}
            ${shadows.subtle}
            space-y-6
          `}
        >

          {/* FULL NAME */}
          <div>
            <FieldLabel htmlFor="fullName" required>
              Full Name
            </FieldLabel>

            <input
              id="fullName"
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className={inputStyles.base}
            />
          </div>

          {/* BIO */}
          <div>
            <FieldLabel htmlFor="bio" required>
              Professional Bio
            </FieldLabel>

            <textarea
              id="bio"
              name="bio"
              value={form.bio}
              onChange={handleChange}
              placeholder="Tell us about yourself and your work..."
              rows={5}
              required
              className={`${inputStyles.base} resize-y`}
            />
          </div>

          {/* AGE */}
          <div>
            <FieldLabel htmlFor="age">
              Age
            </FieldLabel>

            <input
              id="age"
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              min="13"
              max="120"
              placeholder="Enter your age"
              className={inputStyles.base}
            />
          </div>

          {/* LOCATION */}
          <div>
            <FieldLabel htmlFor="location">
              Location
            </FieldLabel>

            <input
              id="location"
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Kathmandu, Nepal"
              className={inputStyles.base}
            />
          </div>

          {/* LANGUAGES */}
          <div>
            <FieldLabel htmlFor="languages">
              Languages
            </FieldLabel>

            <input
              id="languages"
              type="text"
              name="languages"
              value={form.languages}
              onChange={handleChange}
              placeholder="English, Nepali, Hindi"
              className={inputStyles.base}
            />

            <p className={`${text.subtle} mt-2`}>
              Separate languages with commas.
            </p>
          </div>

          {/* PHONE */}
          <div>
            <FieldLabel htmlFor="phone">
              Phone Number
            </FieldLabel>

            <input
              id="phone"
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className={inputStyles.base}
            />
          </div>

          {/* RESUME URL */}
          <div>
            <FieldLabel htmlFor="resumeUrl">
              Resume URL
            </FieldLabel>

            <input
              id="resumeUrl"
              type="url"
              name="resumeUrl"
              value={form.resumeUrl}
              onChange={handleChange}
              placeholder="https://example.com/my-resume.pdf"
              className={inputStyles.base}
            />
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div
              className={`
                rounded-[6px] p-3 text-sm
                ${colors.dangerBg}
                ${colors.danger}
              `}
            >
              {error}
            </div>
          )}

          {/* SUCCESS MESSAGE */}
          {success && (
            <div
              className={`
                rounded-[6px] p-3 text-sm
                ${colors.successBg}
                ${colors.success}
              `}
            >
              {success}
            </div>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={saving}
            className={`${buttonStyles.primary} w-full`}
          >
            {saving
              ? 'Saving Profile...'
              : 'Save Profile & Continue'}
          </button>

          <p className={`${text.subtle} text-center`}>
            Fields marked with * are required.
          </p>

        </form>
      </div>
    </div>
  )
}
