
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  getProfile,
  updateProfile,
} from '../../api/profile'

import type { ProfileData } from '../../api/profile'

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

  // Load existing profile
  useEffect(() => {
    async function loadProfile() {
      try {
        const data: ProfileData = await getProfile()

        // If profile is already complete, go to dashboard
        if (data.isProfileComplete) {
          navigate('/user/dashboard', {
            replace: true,
          })
          return
        }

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
        console.error('Failed to load profile:', err)

        setError(
          'Unable to load your profile. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [navigate])

  // Handle input changes
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Submit profile
  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault()

    setError('')
    setSuccess('')

    // Validate required fields
    if (!form.fullName.trim() || !form.bio.trim()) {
      setError('Full name and bio are required.')
      return
    }

    // Validate age
    const ageValue = form.age.trim()
      ? Number(form.age)
      : null

    if (
      ageValue !== null &&
      (!Number.isInteger(ageValue) ||
        ageValue < 13 ||
        ageValue > 120)
    ) {
      setError('Age must be between 13 and 120.')
      return
    }

    // Validate resume URL
    if (
      form.resumeUrl.trim() &&
      !/^https?:\/\//i.test(form.resumeUrl.trim())
    ) {
      setError('Resume URL must start with http:// or https://')
      return
    }

    setSaving(true)

    try {
      const savedProfile = await updateProfile({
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

      // Check completion using backend response
      if (savedProfile.isProfileComplete) {
        setSuccess('Profile completed successfully!')

        navigate('/user/dashboard', {
          replace: true,
        })
      } else {
        setError(
          'Please complete your full name and bio.'
        )
      }
    } catch (err: unknown) {
      console.error('Profile update failed:', err)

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
        setError('Something went wrong. Please try again.')
      }
    } finally {
      setSaving(false)
    }
  }

  // Reusable field label
  function FieldLabel({
    htmlFor,
    children,
    required = false,
  }: {
    htmlFor: string
    children: React.ReactNode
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

  // Loading screen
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

  return (
    <div className={`min-h-screen ${colors.bg} px-5 py-12`}>
      <div className="mx-auto max-w-2xl">

        {/* Header */}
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

        {/* Profile Form */}
        <form
          onSubmit={handleSubmit}
          className={`
            ${cardStyles.base}
            ${cardStyles.paddingLg}
            ${shadows.subtle}
            space-y-6
          `}
        >

          {/* Full Name */}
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

          {/* Bio */}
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

          {/* Age */}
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

          {/* Location */}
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

          {/* Languages */}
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

          {/* Phone */}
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

          {/* Resume URL */}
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

          {/* Error Message */}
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

          {/* Success Message */}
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

          {/* Submit Button */}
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
