
import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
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

const emptyForm: FormData = {
  fullName: '',
  age: '',
  location: '',
  languages: '',
  bio: '',
  phone: '',
  resumeUrl: '',
}

export default function ProfileDetails() {
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [form, setForm] = useState<FormData>(emptyForm)
  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const fileRef = useRef<HTMLInputElement>(null)

  async function loadProfile() {
    try {
      setLoading(true)
      const data = await getProfile()

      setProfile(data)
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
      console.error('Profile loading failed:', err)
      setError('Unable to load your profile.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProfile()
  }, [])

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  async function handleSave(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!form.fullName.trim() || !form.bio.trim()) {
      setError('Full name and bio are required.')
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

      await updateProfile({
        fullName: form.fullName.trim(),
        age,
        location: form.location.trim(),
        languages: form.languages
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
        bio: form.bio.trim(),
        phone: form.phone.trim(),
        resumeUrl: form.resumeUrl.trim() || null,
      })

      await loadProfile()
      setEditing(false)
      setSuccess('Your profile has been updated successfully.')
    } catch (err: any) {
      console.error('Profile update failed:', err)
      setError(
        err.response?.data?.error || 'Failed to update your profile.'
      )
    } finally {
      setSaving(false)
    }
  }

  async function handlePhotoChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setError('')
    setSuccess('')

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5 MB.')
      return
    }

    try {
      setSaving(true)
      await uploadProfilePhoto(file)
      await loadProfile()
      setSuccess('Profile photo updated successfully.')
    } catch (err: any) {
      console.error('Photo upload failed:', err)
      setError(
        err.response?.data?.error || 'Failed to update profile photo.'
      )
    } finally {
      setSaving(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  async function handleDeletePhoto() {
    if (!window.confirm('Are you sure you want to remove your profile photo?')) {
      return
    }

    try {
      setSaving(true)
      setError('')
      await deleteProfilePhoto()
      await loadProfile()
      setSuccess('Profile photo removed.')
    } catch (err: any) {
      setError(
        err.response?.data?.error || 'Failed to remove profile photo.'
      )
    } finally {
      setSaving(false)
    }
  }

  function cancelEdit() {
    if (profile) {
      setForm({
        fullName: profile.fullName ?? '',
        age: profile.age?.toString() ?? '',
        location: profile.location ?? '',
        languages: profile.languages?.join(', ') ?? '',
        bio: profile.bio ?? '',
        phone: profile.phone ?? '',
        resumeUrl: profile.resumeUrl ?? '',
      })
    }

    setEditing(false)
    setError('')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[#777870]">Loading profile...</p>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="p-8">
        <p className="text-[#C84444]">{error || 'Profile not found.'}</p>
        <button onClick={loadProfile} className={buttonStyles.primary}>
          Try Again
        </button>
      </div>
    )
  }

  const fields = [
    ['Full Name', profile.fullName],
    ['Email Address', profile.email],
    ['Username', profile.username ? `@${profile.username}` : null],
    ['Age', profile.age?.toString()],
    ['Location', profile.location],
    ['Phone Number', profile.phone],
    ['Languages', profile.languages?.join(', ')],
    ['Resume', profile.resumeUrl],
  ]

  return (
    <div className="min-h-screen bg-[#F5F4EF] p-4 md:p-8">
      <div className="max-w-5xl mx-auto">

        {/* Page Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <p className="text-sm text-[#777870] mb-2">ACCOUNT SETTINGS</p>
            <h1 className="text-3xl font-semibold text-[#171816]">
              My Profile
            </h1>
            <p className="text-sm text-[#777870] mt-2">
              View and manage your personal information.
            </p>
          </div>

          {!editing && (
            <button
              onClick={() => {
                setError('')
                setSuccess('')
                setEditing(true)
              }}
              className={buttonStyles.primary}
            >
              Edit Profile
            </button>
          )}
        </div>

        {error && (
          <div className="p-4 mb-5 rounded-md bg-[#F7EBEB] text-[#C84444] text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="p-4 mb-5 rounded-md bg-[#E8F3EC] text-[#27804B] text-sm">
            {success}
          </div>
        )}

        {/* Profile Photo Card */}
        <section className={`${cardStyles.base} ${cardStyles.paddingLg} mb-6`}>
          <div className="flex flex-wrap items-center gap-6">
            <div className="w-28 h-28 rounded-full overflow-hidden bg-[#F5F4EF] border border-[#D8D7CF] flex items-center justify-center">
              {profile.photoUrl ? (
                <img
                  src={profile.photoUrl}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-3xl text-[#777870]">
                  {profile.fullName?.charAt(0).toUpperCase() || '?'}
                </span>
              )}
            </div>

            <div className="flex-1">
              <h2 className="text-xl font-semibold text-[#171816]">
                {profile.fullName}
              </h2>
              <p className="text-sm text-[#777870] mt-1">
                {profile.email}
              </p>
              <span className={`${badgeStyles.success} mt-3`}>
                Profile Complete
              </span>

              {editing && (
                <div className="flex flex-wrap gap-3 mt-4">
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    disabled={saving}
                    className={buttonStyles.secondary}
                  >
                    Change Photo
                  </button>

                  {profile.photoUrl && (
                    <button
                      type="button"
                      onClick={handleDeletePhoto}
                      disabled={saving}
                      className={buttonStyles.danger}
                    >
                      Remove Photo
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Profile Information */}
        <section className={`${cardStyles.base} ${cardStyles.paddingLg}`}>
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-semibold text-[#171816]">
                Personal Information
              </h2>
              <p className="text-sm text-[#777870] mt-1">
                Your personal and professional details.
              </p>
            </div>

            {editing && (
              <span className={badgeStyles.warning}>Editing</span>
            )}
          </div>

          {editing ? (
            <form onSubmit={handleSave}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    className={inputStyles.base}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    value={profile.email}
                    disabled
                    className={`${inputStyles.base} bg-[#F5F4EF]`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Username
                  </label>
                  <input
                    value={profile.username ?? ''}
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
                    className={inputStyles.base}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Phone Number
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className={inputStyles.base}
                  />
                </div>

                <div className="md:col-span-2">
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
                  <p className="text-xs text-[#777870] mt-1">
                    Separate languages with commas.
                  </p>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">
                    About Me / Bio *
                  </label>
                  <textarea
                    name="bio"
                    value={form.bio}
                    onChange={handleChange}
                    rows={5}
                    className={inputStyles.base}
                    required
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

              <div className="flex justify-end gap-3 mt-8">
                <button
                  type="button"
                  onClick={cancelEdit}
                  disabled={saving}
                  className={buttonStyles.secondary}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className={buttonStyles.primary}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          ) : (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {fields.map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs uppercase tracking-wide text-[#999994] mb-2">
                      {label}
                    </p>
                    {label === 'Resume' && value ? (
                      <a
                        href={value}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-[#7C8066] underline break-all"
                      >
                        View Resume
                      </a>
                    ) : (
                      <p className="text-sm text-[#171816] break-words">
                        {value || 'Not provided'}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="border-t border-[#D8D7CF] mt-7 pt-6">
                <p className="text-xs uppercase tracking-wide text-[#999994] mb-2">
                  About Me
                </p>
                <p className="text-sm text-[#171816] leading-7 whitespace-pre-wrap">
                  {profile.bio || 'No bio added.'}
                </p>
              </div>

              <div className="flex justify-end mt-8">
                <button
                  onClick={() => setEditing(true)}
                  className={buttonStyles.primary}
                >
                  Edit Profile
                </button>
              </div>
            </div>
          )}
        </section>

      </div>
    </div>
  )
}
