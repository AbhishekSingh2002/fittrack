import React, { useState } from 'react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { cn } from '@/lib/utils'

const genders = ['Male', 'Female', 'Non-binary', 'Prefer not to say']

export default function PersonalDetailsStep({ onNext, onBack, data }) {
  const [form, setForm] = useState({
    dob: data?.dob || '',
    gender: data?.gender || '',
    height: data?.height || 170,
    weight: data?.weight || 70,
    heightUnit: data?.heightUnit || 'cm',
    weightUnit: data?.weightUnit || 'kg',
  })
  const [errors, setErrors] = useState({})

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const validate = () => {
    const e = {}
    if (!form.dob) e.dob = 'Required'
    if (!form.gender) e.gender = 'Select a gender'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (validate()) onNext(form)
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Tell us about yourself
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          We use this to personalize your fitness plan.
        </p>
      </div>

      <div className="space-y-6">
        {/* Date of Birth */}
        <div>
          <label className="label">Date of Birth</label>
          <input
            type="date"
            value={form.dob}
            onChange={e => set('dob', e.target.value)}
            max={new Date(Date.now() - 13 * 365.25 * 24 * 3600 * 1000).toISOString().split('T')[0]}
            className={cn('input-field', errors.dob && 'border-red-400 focus:ring-red-400/40')}
          />
          {errors.dob && <p className="text-xs text-red-500 mt-1.5">⚠ {errors.dob}</p>}
        </div>

        {/* Gender */}
        <div>
          <label className="label">Gender</label>
          <div className="flex flex-wrap gap-2">
            {genders.map(g => (
              <button
                key={g}
                type="button"
                onClick={() => set('gender', g)}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200',
                  form.gender === g
                    ? 'bg-primary-500 border-primary-500 text-white shadow-glow-sm'
                    : 'border-gray-200 dark:border-[#333] text-gray-600 dark:text-gray-400 hover:border-primary-300 dark:hover:border-primary-700'
                )}
              >
                {g}
              </button>
            ))}
          </div>
          {errors.gender && <p className="text-xs text-red-500 mt-1.5">⚠ {errors.gender}</p>}
        </div>

        {/* Height */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="label mb-0">Height</label>
            <div className="flex rounded-lg overflow-hidden border border-gray-200 dark:border-[#333]">
              {['cm', 'ft'].map(u => (
                <button
                  key={u}
                  type="button"
                  onClick={() => set('heightUnit', u)}
                  className={cn(
                    'px-3 py-1 text-xs font-semibold transition-colors',
                    form.heightUnit === u ? 'bg-primary-500 text-white' : 'bg-white dark:bg-[#1a1a1a] text-gray-500 dark:text-gray-400'
                  )}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={form.heightUnit === 'cm' ? 100 : 4}
                max={form.heightUnit === 'cm' ? 250 : 7}
                step={form.heightUnit === 'cm' ? 1 : 0.1}
                value={form.height}
                onChange={e => set('height', Number(e.target.value))}
                className="flex-1 accent-primary-500"
              />
              <div className="w-20 px-3 py-2 rounded-xl border border-gray-200 dark:border-[#333] bg-white dark:bg-[#1a1a1a] text-center font-bold text-gray-900 dark:text-white text-sm">
                {form.heightUnit === 'cm' ? `${form.height}cm` : `${form.height.toFixed(1)}ft`}
              </div>
            </div>
          </div>
        </div>

        {/* Weight */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="label mb-0">Weight</label>
            <div className="flex rounded-lg overflow-hidden border border-gray-200 dark:border-[#333]">
              {['kg', 'lbs'].map(u => (
                <button
                  key={u}
                  type="button"
                  onClick={() => set('weightUnit', u)}
                  className={cn(
                    'px-3 py-1 text-xs font-semibold transition-colors',
                    form.weightUnit === u ? 'bg-primary-500 text-white' : 'bg-white dark:bg-[#1a1a1a] text-gray-500 dark:text-gray-400'
                  )}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={form.weightUnit === 'kg' ? 30 : 66}
              max={form.weightUnit === 'kg' ? 300 : 660}
              step={1}
              value={form.weight}
              onChange={e => set('weight', Number(e.target.value))}
              className="flex-1 accent-primary-500"
            />
            <div className="w-20 px-3 py-2 rounded-xl border border-gray-200 dark:border-[#333] bg-white dark:bg-[#1a1a1a] text-center font-bold text-gray-900 dark:text-white text-sm">
              {form.weight}{form.weightUnit}
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <div className="flex gap-3 mt-8">
        <Button variant="secondary" size="lg" onClick={onBack} className="flex-1">← Back</Button>
        <Button size="lg" onClick={handleNext} className="flex-[2]">Continue →</Button>
      </div>
    </div>
  )
}
