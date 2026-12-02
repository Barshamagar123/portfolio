import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  getProfile,
  updateProfile,
  uploadProfilePhoto,
  deleteProfilePhoto,
  type ProfileData,
} from '../../api/profile'

import {
  buttonStyles,
  inputStyles,
  cardStyles,
  badgeStyles,
} from '../../styles/components'

type FormData = {
  fullName: string
  age: string
  location: string
  languages: string
  bio: string
  phone: string
  resumeUrl: string
}

const initialForm: FormData = {
  fullName: '',
  age: '',
  location: '',
  languages: '',
  bio: '',
  phone: '',
  resumeUrl: '',
}

export default function ProfileSetup() {
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [step, setStep] = useState(1)
  const [form, setForm] = useState<FormData>(initialForm)
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [photoUrl, setPhotoUrl] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadProfile() {
      try {
        const data = await getProfile()

        if (!active) return

        if (data.isProfileComplete) {
          navigate('/user/dashboard', { replace: true })
          return
        }

        setProfile(data)
        setPhotoUrl(data.photoUrl)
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
        if (active) setError('Unable to load your profile. Please try again.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProfile()

    return () => {
      active = false
    }
  }, [navigate])

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function savePersonalDetails() {
    setError('')

    if (!form.fullName.trim()) {
      setError('Please enter your full name.')
      return
    }

    if (!form.bio.trim()) {
      setError('Please enter your bio.')
      return
    }

    const age = form.age.trim() ? Number(form.age) : null

    if (age !== null && (!Number.isInteger(age) || age < 13 || age > 120)) {
      setError('Age must be between 13 and 120.')
      return
    }

    if (
      form.resumeUrl.trim() &&
      !/^https?:\/\//i.test(form.resumeUrl.trim())
    ) {
      setError('Resume URL must start with http:// or https://')
      return
    }

    try {
      setSaving(true)

      const updated = await updateProfile({
        fullName: form.fullName.trim(),
        age,
        location: form.location.trim(),
        languages: form.languages
          .split(',')
          .map((language) => language.trim())
          .filter(Boolean),
        bio: form.bio.trim(),
        phone: form.phone.trim(),
        resumeUrl: form.resumeUrl.trim() || null,
      })

      setProfile((prev) => ({ ...prev, ...updated }))
      setStep(2)
    } catch (err: any) {
      console.error('Profile update failed:', err)
      setError(
        err.response?.data?.error || 'Failed to save your personal details.'
      )
    } finally {
      setSaving(false)
    }
  }

  function handlePhotoSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setError('')

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5 MB.')
      return
    }

    setSelectedFile(file)
    setPreviewUrl(URL.createObjectURL(file))
  }

  async function savePhoto() {
    setError('')

    if (!selectedFile && !photoUrl) {
      setError('Please upload a profile photo before continuing.')
      return
    }

    try {
      setSaving(true)

      if (selectedFile) {
        const result = await uploadProfilePhoto(selectedFile)
        setPhotoUrl(result.photoUrl)
        setSelectedFile(null)
        setPreviewUrl(null)
      }

      setStep(3)
    } catch (err: any) {
      console.error('Photo upload failed:', err)
      setError(
        err.response?.data?.error || 'Failed to upload your profile photo.'
      )
    } finally {
      setSaving(false)
    }
  }

  async function removePhoto() {
    setError('')

    try {
      if (photoUrl) {
        setSaving(true)
        await deleteProfilePhoto()
      }

      setPhotoUrl(null)
      setSelectedFile(null)
      setPreviewUrl(null)

      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    } catch (err: any) {
      console.error('Photo deletion failed:', err)
      setError(
        err.response?.data?.error || 'Failed to remove your profile photo.'
      )
    } finally {
      setSaving(false)
    }
  }

  async function finishSetup() {
    setError('')

    try {
      setSaving(true)

      const latestProfile = await getProfile()

      if (!latestProfile.fullName?.trim()) {
        setError('Your full name is required.')
        setStep(1)
        return
      }

      if (!latestProfile.bio?.trim()) {
        setError('Your bio is required.')
        setStep(1)
        return
      }

      if (!latestProfile.photoUrl?.trim()) {
        setError('Your profile photo is required.')
        setStep(2)
        return
      }

      navigate('/user/dashboard', { replace: true })
    } catch (err: any) {
      console.error('Profile completion failed:', err)
      setError('Unable to verify your profile. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const displayedPhoto = previewUrl || photoUrl

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F4EF]">
        <p className="text-[#777870]">Loading your profile...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F5F4EF] px-4 py-10">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm text-[#777870] mb-2">PORTFOLIOHUB</p>
          <h1 className="text-3xl font-semibold text-[#171816]">
            Complete your profile
          </h1>
          <p className="text-[#777870] mt-2">
            Set up your profile before accessing your dashboard.
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-3 mb-8">
          {['Personal Details', 'Profile Photo', 'Review'].map(
            (label, index) => {
              const number = index + 1

              return (
                <div key={label} className="flex-1">
                  <div
                    className={`h-1.5 rounded-full mb-2 ${
                      step >= number ? 'bg-[#171816]' : 'bg-[#D8D7CF]'
                    }`}
                  />
                  <p
                    className={`text-xs ${
                      step === number
                        ? 'font-semibold text-[#171816]'
                        : 'text-[#777870]'
                    }`}
                  >
                    {number}. {label}
                  </p>
                </div>
              )
            }
          )}
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-5 p-4 rounded-md bg-[#F7EBEB] text-[#C84444] text-sm">
            {error}
          </div>
        )}

        {/* Step 1 */}
        {step === 1 && (
          <div className={`${cardStyles.base} ${cardStyles.paddingLg}`}>
            <div className="mb-6">
              <span className={badgeStyles.primary}>STEP 01</span>
              <h2 className="text-xl font-semibold text-[#171816] mt-3">
                Personal details
              </h2>
              <p className="text-sm text-[#777870] mt-1">
                Tell us a little about yourself.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full name *
                </label>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className={inputStyles.base}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Email address
                </label>
                <input
                  value={profile?.email ?? ''}
                  disabled
                  className={`${inputStyles.base} bg-[#F5F4EF]`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Age
                </label>
                <input
                  name="age"
                  type="number"
                  value={form.age}
                  onChange={handleChange}
                  placeholder="Your age"
                  className={inputStyles.base}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Location
                </label>
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Kathmandu, Nepal"
                  className={inputStyles.base}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone number
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  className={inputStyles.base}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Languages
                </label>
                <input
                  name="languages"
                  value={form.languages}
                  onChange={handleChange}
                  placeholder="English, Nepali"
                  className={inputStyles.base}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">
                  About me / Bio *
                </label>
                <textarea
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Write a short introduction about yourself..."
                  className={inputStyles.base}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">
                  Resume URL
                </label>
                <input
                  name="resumeUrl"
                  value={form.resumeUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/resume.pdf"
                  className={inputStyles.base}
                />
              </div>
            </div>

            <div className="flex justify-end mt-8">
              <button
                onClick={savePersonalDetails}
                disabled={saving}
                className={buttonStyles.primary}
              >
                {saving ? 'Saving...' : 'Save & Continue'}
              </button>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className={`${cardStyles.base} ${cardStyles.paddingLg}`}>
            <div className="mb-6">
              <span className={badgeStyles.primary}>STEP 02</span>
              <h2 className="text-xl font-semibold text-[#171816] mt-3">
                Upload your profile photo
              </h2>
              <p className="text-sm text-[#777870] mt-1">
                A professional photo helps visitors recognize you.
              </p>
            </div>

            <div className="flex flex-col items-center py-8">
              <div className="w-36 h-36 rounded-full overflow-hidden bg-[#F5F4EF] border border-[#D8D7CF] flex items-center justify-center mb-5">
                {displayedPhoto ? (
                  <img
                    src={displayedPhoto}
                    alt="Profile preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-4xl text-[#999994]">
                    {form.fullName.charAt(0).toUpperCase() || '?'}
                  </span>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoSelect}
                className="hidden"
              />

              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={saving}
                  className={buttonStyles.secondary}
                >
                  {displayedPhoto ? 'Change Photo' : 'Choose Photo'}
                </button>

                {displayedPhoto && (
                  <button
                    type="button"
                    onClick={removePhoto}
                    disabled={saving}
                    className={buttonStyles.danger}
                  >
                    Remove Photo
                  </button>
                )}
              </div>

              <p className="text-xs text-[#777870] mt-4">
                JPG, PNG or WEBP. Maximum size: 5 MB.
              </p>

              <span className={`${badgeStyles.warning} mt-4`}>
                Profile photo is required
              </span>
            </div>

            <div className="flex justify-between mt-6">
              <button
                onClick={() => {
                  setError('')
                  setStep(1)
                }}
                className={buttonStyles.secondary}
              >
                Back
              </button>

              <button
                onClick={savePhoto}
                disabled={saving || (!selectedFile && !photoUrl)}
                className={buttonStyles.primary}
              >
                {saving ? 'Uploading...' : 'Save & Continue'}
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className={`${cardStyles.base} ${cardStyles.paddingLg}`}>
            <div className="mb-6">
              <span className={badgeStyles.success}>STEP 03</span>
              <h2 className="text-xl font-semibold text-[#171816] mt-3">
                Review your profile
              </h2>
              <p className="text-sm text-[#777870] mt-1">
                Check your information before completing setup.
              </p>
            </div>

            <div className="flex items-center gap-5 mb-8 p-5 bg-[#F5F4EF] rounded-md">
              {photoUrl && (
                <img
                  src={photoUrl}
                  alt="Your profile"
                  className="w-20 h-20 rounded-full object-cover"
                />
              )}

              <div>
                <h3 className="font-semibold text-lg text-[#171816]">
                  {form.fullName}
                </h3>
                <p className="text-sm text-[#777870]">{profile?.email}</p>
                <span className={`${badgeStyles.success} mt-2`}>
                  Photo uploaded
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {[
                ['Full Name', form.fullName],
                ['Age', form.age || 'Not provided'],
                ['Location', form.location || 'Not provided'],
                ['Languages', form.languages || 'Not provided'],
                ['Phone', form.phone || 'Not provided'],
                ['Bio', form.bio],
                ['Resume URL', form.resumeUrl || 'Not provided'],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-3 gap-3 border-b border-[#D8D7CF] pb-3"
                >
                  <p className="text-sm text-[#777870]">{label}</p>
                  <p className="text-sm text-[#171816] col-span-2 break-words">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-between mt-8">
              <button
                onClick={() => {
                  setError('')
                  setStep(2)
                }}
                className={buttonStyles.secondary}
              >
                Back
              </button>

              <button
                onClick={finishSetup}
                disabled={saving}
                className={buttonStyles.primary}
              >
                {saving ? 'Finishing...' : 'Complete Setup'}
              </button>
            </div>
          </div>
        )}

        <p className="text-center text-xs text-[#999994] mt-6">
          You can update your profile information later from your dashboard.
        </p>
      </div>
    </div>
  )
}