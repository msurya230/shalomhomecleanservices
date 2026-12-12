import { useRef, useState, type FormEvent } from 'react'
import { bookingForm, propertyTypes, services, site } from '../data/site'

type State = 'idle' | 'pending' | 'success' | 'error'

function whatsappUrl(data: FormData) {
  const field = (key: string) => String(data.get(key) ?? '').trim()
  const lines = [
    '*New Booking Request — Shalom Home Cleaning*',
    '',
    `*Name:* ${field('name')}`,
    `*Phone:* ${field('phone')}`,
    `*Service:* ${field('service')}`,
    `*Property:* ${field('property')}`,
  ]
  if (field('date')) lines.push(`*Preferred Date:* ${field('date')}`)
  if (field('message')) lines.push(`*Message / Address:* ${field('message')}`)
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
}

export function EnquiryForm() {
  const [state, setState] = useState<State>('idle')
  const submitting = useRef(false)
  const [whatsappLink, setWhatsappLink] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current || state === 'success') return
    const data = new FormData(event.currentTarget)
    if (String(data.get('bot-field') ?? '')) return
    // Open WhatsApp synchronously, inside the click, so popup blockers allow it.
    const waUrl = whatsappUrl(data)
    const waWindow = window.open(waUrl, '_blank')
    if (waWindow) waWindow.opener = null
    const body = new URLSearchParams()
    data.forEach((value, key) => body.append(key, String(value)))
    submitting.current = true
    setState('pending')
    // Also keep a copy of the request in Netlify Forms. WhatsApp is the main
    // channel, so a failed save does not block the customer.
    try {
      const response = await fetch(bookingForm.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok || /\bdata-netlify\s*=/i.test(await response.text()))
        throw new Error('Booking was not accepted')
    } catch {
      // ignore: the WhatsApp message carries the booking
    } finally {
      submitting.current = false
    }
    setWhatsappLink(waUrl)
    setState('success')
    // If the popup was blocked, send the visitor to WhatsApp in this tab.
    if (!waWindow) window.location.href = waUrl
  }

  if (state === 'success') {
    return (
      <div
        role="status"
        className="flex h-full flex-col items-center justify-center rounded-3xl bg-white p-10 text-center shadow-2xl shadow-brand-blue/10"
      >
        <div className="mb-5 grid h-20 w-20 place-items-center rounded-full bg-brand-green/15 text-4xl">
          ✅
        </div>
        <h3 className="font-display text-3xl font-extrabold mb-2">
          Thank you!
        </h3>
        <p className="text-slate-600 mb-6 max-w-sm">
          Your booking details are ready in WhatsApp. Just tap <b>Send</b> in
          the chat and our team will confirm the date, time and price shortly.
        </p>
        {whatsappLink && (
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mb-4 !bg-[#25D366]"
          >
            💬 Open WhatsApp again
          </a>
        )}
        <button
          type="button"
          className="font-semibold text-brand-blue underline"
          onClick={() => setState('idle')}
        >
          Send another request
        </button>
      </div>
    )
  }

  return (
    <form
      name={bookingForm.name}
      method="POST"
      action={bookingForm.endpoint}
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
      aria-busy={state === 'pending'}
      onChange={() => {
        if (!submitting.current && state === 'error') setState('idle')
      }}
      className="rounded-3xl bg-white p-6 sm:p-9 shadow-2xl shadow-brand-blue/10"
    >
      <input type="hidden" name="form-name" value={bookingForm.name} />
      <p hidden>
        <label>
          Leave this empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <h3 className="font-display text-2xl font-extrabold mb-1">
        Book a Cleaning
      </h3>
      <p className="text-sm text-slate-500 mb-6">
        Fill in your details and we’ll get back to you within 30 minutes.
      </p>
      <fieldset
        disabled={state === 'pending'}
        className="grid gap-4 sm:grid-cols-2 disabled:opacity-70"
      >
        <legend className="sr-only">Your booking details</legend>
        <div>
          <label htmlFor="b-name" className="form-label">
            Your Name
          </label>
          <input
            id="b-name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            placeholder="Full name"
            className="form-input"
          />
        </div>
        <div>
          <label htmlFor="b-phone" className="form-label">
            Phone Number
          </label>
          <input
            id="b-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            pattern="[0-9+\s\-]{10,15}"
            title="Enter a valid phone number"
            placeholder="10-digit mobile"
            className="form-input"
          />
        </div>
        <div>
          <label htmlFor="b-service" className="form-label">
            Service Required
          </label>
          <select
            id="b-service"
            name="service"
            required
            defaultValue=""
            className="form-input"
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.title}>{s.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="b-property" className="form-label">
            Property Type
          </label>
          <select
            id="b-property"
            name="property"
            required
            defaultValue=""
            className="form-input"
          >
            <option value="" disabled>
              Select property type
            </option>
            {propertyTypes.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="b-date" className="form-label">
            Preferred Date
          </label>
          <input id="b-date" name="date" type="date" className="form-input" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="b-message" className="form-label">
            Message / Address
          </label>
          <textarea
            id="b-message"
            name="message"
            rows={3}
            maxLength={2000}
            placeholder="Tell us about your space and your area"
            className="form-input"
          />
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className="btn-primary w-full">
            {state === 'pending' ? 'Opening WhatsApp…' : 'Send Booking Request →'}
          </button>
        </div>
      </fieldset>
      {state === 'error' && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
          We couldn’t send your request. Please try again, or call us directly
          on {site.phoneDisplay}.
        </p>
      )}
    </form>
  )
}
