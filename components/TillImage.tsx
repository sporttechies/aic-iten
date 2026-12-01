'use client'

import { useEffect, useState } from 'react'

/* Put your Till number image at public/till-number.png */
export default function TillImage() {
  const [state, setState] = useState<'loading' | 'ok' | 'missing'>('loading')

  useEffect(() => {
    const img = new window.Image()
    img.onload = () => setState('ok')
    img.onerror = () => setState('missing')
    img.src = '/till-number.png'
  }, [])

  if (state === 'missing') {
    return (
      <div className="mx-auto my-[22px] max-w-[420px] border-2 border-dashed border-line px-5 py-10 text-center text-mut">
        Add your Till number image as <b>public/till-number.png</b>
      </div>
    )
  }
  if (state === 'loading') return null
  return (
    <img
      className="mx-auto my-[22px] block w-full max-w-[420px] border border-line bg-white"
      src="/till-number.png"
      alt="M-Pesa Till number for AIC Fellowship Iten"
    />
  )
}
