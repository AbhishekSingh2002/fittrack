import React, { useState, useRef, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Upload, User } from 'lucide-react'
import { profileSchema } from '@/lib/validations'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const notificationItems = [
  { key: 'workouts', label: 'Workout Reminders', desc: 'Daily reminders to hit your sessions' },
  { key: 'nutrition', label: 'Meal Logging', desc: 'Reminders to log breakfast, lunch & dinner' },
  { key: 'progress', label: 'Weekly Progress', desc: 'Your weekly performance summary' },
  { key: 'community', label: 'Community Activity', desc: 'Likes, comments & challenge updates' },
]

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 flex-shrink-0 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/40',
        checked ? 'bg-primary-500' : 'bg-gray-200 dark:bg-gray-700'
      )}
    >
      <span
        className={cn(
          'pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-lg transform transition-transform duration-200 translate-y-0.5',
          checked ? 'translate-x-5' : 'translate-x-0.5'
        )}
      />
    </button>
  )
}

export default function ProfileSetupStep({ onNext, onBack, onSkip, data }) {
  const [avatar, setAvatar] = useState(data?.avatar || null)
  const [isDragging, setIsDragging] = useState(false)
  const [notifications, setNotifications] = useState(data?.notifications || {
    workouts: true, nutrition: true, progress: true, community: false,
  })
  const fileInputRef = useRef()

  const { register, handleSubmit, formState: { errors, isValid } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { username: data?.username || '', bio: data?.bio || '', notifications },
    mode: 'onChange',
  })

  const handleFile = useCallback((file) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => setAvatar(e.target.result)
      reader.readAsDataURL(file)
    }
  }, [])

  const onDrop = (e) => {
    e.preventDefault(); setIsDragging(false)
    handleFile(e.dataTransfer.files[0])
  }

  const toggleNotif = (key) => setNotifications(n => ({ ...n, [key]: !n[key] }))

  const onSubmit = (values) => {
    onNext({ ...values, avatar, notifications })
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Set up your profile
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Almost done! Let's personalize your FitTrack experience.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Avatar upload */}
        <div className="flex flex-col items-center gap-4">
          <div
            className={cn(
              'relative w-24 h-24 rounded-full border-2 border-dashed flex items-center justify-center cursor-pointer transition-all',
              isDragging ? 'border-primary-500 bg-primary-50 dark:bg-primary-950' : 'border-gray-200 dark:border-[#333] hover:border-primary-300 dark:hover:border-primary-700',
              avatar && 'border-solid border-primary-500'
            )}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={e => { e.preventDefault(); setIsDragging(true) }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
          >
            {avatar ? (
              <img src={avatar} alt="Avatar" className="w-full h-full rounded-full object-cover" />
            ) : (
              <div className="text-center">
                <User size={28} className="text-gray-300 dark:text-gray-600 mx-auto mb-1" />
                <Upload size={14} className="text-gray-400 mx-auto" />
              </div>
            )}
          </div>
          <div className="text-center">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-sm text-primary-600 dark:text-primary-400 font-semibold hover:underline"
            >
              {avatar ? 'Change photo' : 'Upload photo'}
            </button>
            <p className="text-xs text-gray-400 mt-0.5">PNG, JPG up to 5MB</p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={e => handleFile(e.target.files?.[0])}
          />
        </div>

        <Input
          label="Username"
          placeholder="alexjohnson"
          hint="Only letters, numbers, and underscores"
          error={errors.username?.message}
          {...register('username')}
        />

        <div>
          <label className="label">Short Bio <span className="text-gray-400 font-normal">(optional)</span></label>
          <textarea
            placeholder="Marathon runner, gym rat, pizza lover 🍕"
            maxLength={160}
            className="input-field resize-none h-20"
            {...register('bio')}
          />
          {errors.bio && <p className="text-xs text-red-500 mt-1">⚠ {errors.bio.message}</p>}
        </div>

        {/* Notifications */}
        <div>
          <label className="label mb-3">Notification Preferences</label>
          <div className="space-y-3">
            {notificationItems.map(item => (
              <div key={item.key} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-[#1a1a1a] border border-gray-100 dark:border-[#222]">
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">{item.label}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{item.desc}</div>
                </div>
                <Toggle checked={notifications[item.key]} onChange={() => toggleNotif(item.key)} />
              </div>
            ))}
          </div>
        </div>

        {/* Skip option */}
        <div className="text-center">
          <button
            type="button"
            onClick={onSkip}
            className="text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 underline underline-offset-2 transition-colors"
          >
            Skip for now
          </button>
        </div>

        {/* Nav */}
        <div className="flex gap-3">
          <Button type="button" variant="secondary" size="lg" onClick={onBack} className="flex-1">← Back</Button>
          <Button type="submit" size="lg" variant="gradient" className="flex-[2]" disabled={!isValid}>
            🎉 Complete Setup
          </Button>
        </div>
      </form>
    </div>
  )
}
