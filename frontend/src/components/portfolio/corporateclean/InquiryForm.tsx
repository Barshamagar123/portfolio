import { useState } from 'react'
import type { SectionProps } from '../types'

export default function InquiryForm({ data, accent }: SectionProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: '',
  })

  const username = (data as any).username || data.profile.fullName?.toLowerCase().replace(/\s+/g, '-') || 'user'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(`/api/inquiries/${username}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      setStatus('sent')
      setForm({ name: '', email: '', projectType: '', budget: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <section id="contact" className="bg-[#FAFAF9] border-b border-[#E5E4DD]">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="max-w-xl bg-white border border-[#E5E4DD] rounded-[12px] p-8 text-center">
            <p className="text-[15px] font-medium text-[#1C1917]">✓ Message sent</p>
            <p className="text-[13px] text-[#78716C] mt-1">Thanks — I'll be in touch soon.</p>
          </div>
        </div>
      </section>
    )
  }

  const inputCls =
    'w-full h-11 px-4 text-[14px] bg-white border border-[#E5E4DD] rounded-[8px] placeholder:text-[#A8A29E] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15 transition-colors'

  return (
    <section id="contact" className="bg-[#FAFAF9] border-b border-[#E5E4DD]">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-[20px] font-semibold text-[#1C1917] mb-2 flex items-baseline gap-3 tracking-tight">
          <span className="text-[12px] font-mono text-[#A8A29E]">06</span>
          Start a Project
        </h3>
        <p className="text-[15px] text-[#78716C] mb-8 max-w-xl">
          Tell me what you're building. I'll get back to you within 24 hours.
        </p>

        <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-medium text-[#78716C] mb-1.5">Name</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-[#78716C] mb-1.5">Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-medium text-[#78716C] mb-1.5">Project type</label>
              <input
                value={form.projectType}
                onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                placeholder="Website, branding, app..."
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-[#78716C] mb-1.5">Budget</label>
              <input
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                placeholder="Optional"
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#78716C] mb-1.5">Message</label>
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your project..."
              className={`${inputCls} h-auto py-2.5 resize-y min-h-[120px]`}
            />
          </div>

          {status === 'error' && (
            <p className="text-[13px] text-[#C84444]">Something went wrong. Please try again.</p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full h-11 px-6 rounded-[8px] text-white text-[14px] font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
            style={{ backgroundColor: accent }}
          >
            {status === 'sending' ? 'Sending...' : 'Send inquiry →'}
          </button>
        </form>
      </div>
    </section>
  )
}