import { useEffect, useState } from 'react'
import { MapPin, Minus, Plus, X } from 'lucide-react'
import type { Car, RentalRequest } from '../App'
import { formatUZS } from '../App'
import { CarImage } from './CarImage'

interface Props {
  car: Car
  onClose: () => void
  onSubmit: (request: RentalRequest) => void
}

export function BookingModal({ car, onClose, onSubmit }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('+998 ')
  const [months, setMonths] = useState(3)

  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [onClose])

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!name.trim() || phone.replace(/\D/g, '').length < 12) return
    onSubmit({ id: crypto.randomUUID(), carId: car.id, carName: car.name, renterName: name.trim(), phone, region: car.region, months, total: car.price * months, status: 'Kutilmoqda' })
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-md" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="glass-panel w-full max-w-lg overflow-hidden rounded-3xl">
        <div className="flex items-center justify-between border-b border-white/8 px-5 py-4"><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-violet-400">Ijaraga olish</p><h2 className="mt-1 text-xl font-semibold">{car.name}</h2></div><button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-zinc-400 hover:text-white"><X size={18}/></button></div>
        <form onSubmit={submit} className="p-5 sm:p-6">
          <div className="mb-5 grid grid-cols-[92px_1fr] gap-4"><CarImage car={car} /><div className="rounded-xl border border-white/8 bg-white/[.035] p-3"><small className="text-zinc-500">Oylik narx</small><b className="mt-1 block text-violet-400">{formatUZS(car.price)} UZS</b></div></div>
          <div className="space-y-4"><div><label className="mb-2 block text-xs text-zinc-400">To‘liq ism</label><input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Azizbek Karimov" /></div><div><label className="mb-2 block text-xs text-zinc-400">Telefon raqam</label><input className="field" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+998 90 123 45 67" /></div></div>
          <div className="mt-5 rounded-2xl border border-white/8 p-4"><div className="mb-3 flex items-center justify-between"><span className="text-sm text-zinc-400">Ijarа muddati</span><b className="text-violet-400">{months} oy</b></div><div className="flex items-center gap-3"><button type="button" onClick={() => setMonths(Math.max(1, months - 1))} className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-zinc-400 hover:text-violet-400"><Minus size={16}/></button><input type="range" min="1" max="12" value={months} onChange={(e) => setMonths(Number(e.target.value))} className="w-full accent-violet-500"/><button type="button" onClick={() => setMonths(Math.min(12, months + 1))} className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-zinc-400 hover:text-violet-400"><Plus size={16}/></button></div></div>
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-violet-500/15 bg-violet-500/[.06] px-4 py-3 text-sm"><MapPin size={16} className="text-violet-400"/><span className="text-zinc-500">Olib ketish hududi:</span><b className="text-violet-400">{car.region}</b></div>
          <div className="mt-5 flex items-center justify-between rounded-2xl bg-violet-500/10 px-4 py-3"><div><small className="text-zinc-500">Umumiy summa</small><p className="text-lg font-bold text-violet-400">{formatUZS(car.price * months)} UZS</p></div><button className="gradient-btn rounded-xl px-5 py-3 text-sm font-semibold">So‘rov yuborish</button></div>
        </form>
      </div>
    </div>
  )
}
