import { useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { Check, CirclePlus, Image, MapPin, Trash2, X } from 'lucide-react'
import type { Car, RentalRequest } from '../App'
import { formatUZS, UZBEKISTAN_REGIONS } from '../App'
import { CarImage } from './CarImage'

interface Props {
  cars: Car[]
  setCars: Dispatch<SetStateAction<Car[]>>
  requests: RentalRequest[]
  setRequests: Dispatch<SetStateAction<RentalRequest[]>>
}

const presets = [
  'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
]

export function OwnerDashboard({ cars, setCars, requests, setRequests }: Props) {
  const [ownerRegionFilter, setOwnerRegionFilter] = useState('Barcha viloyatlar')
  const [form, setForm] = useState({ name: '', image: presets[0], category: 'Sedan' as Car['category'], region: 'Toshkent shahri' as Car['region'], year: 2025, transmission: 'Avtomat' as Car['transmission'], price: '' })

  const update = (key: keyof typeof form, value: string | number) => setForm((old) => ({ ...old, [key]: value }))

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.name || !form.image || !form.price) return
    setCars((old) => [{ id: crypto.randomUUID(), name: form.name, image: form.image, category: form.category, region: form.region, year: Number(form.year), transmission: form.transmission, price: Number(form.price), available: true }, ...old])
    setForm({ name: '', image: presets[0], category: 'Sedan', region: 'Toshkent shahri', year: 2025, transmission: 'Avtomat', price: '' })
  }

  const toggleAvailable = (id: string) => setCars((old) => old.map((car) => car.id === id ? { ...car, available: !car.available } : car))
  const removeCar = (id: string) => setCars((old) => old.filter((car) => car.id !== id))

  const handleRequest = (request: RentalRequest, approved: boolean) => {
    setRequests((old) => old.map((item) => item.id === request.id ? { ...item, status: approved ? 'Tasdiqlangan' : 'Rad etilgan' } : item))
    if (approved) setCars((old) => old.map((car) => car.id === request.carId ? { ...car, available: false } : car))
  }

  const pending = requests.filter((item) => item.status === 'Kutilmoqda')
  const filteredCars = ownerRegionFilter === 'Barcha viloyatlar' ? cars : cars.filter((car) => car.region === ownerRegionFilter)

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.24em] text-violet-500">Boshqaruv paneli</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Ijaraga beruvchi</h1>
        </div>
        <div className="hidden rounded-2xl border border-white/8 bg-white/[.04] px-5 py-3 text-right sm:block"><small className="text-zinc-500">Jami avtalar</small><b className="ml-3 text-xl">{cars.length}</b></div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <section className="glass-panel h-fit rounded-3xl p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/15 text-violet-400"><CirclePlus size={20}/></span><div><h2 className="font-semibold">Yangi mashina qo‘shish</h2><p className="text-xs text-zinc-500">Avtomobilni ijaraga joylashtiring</p></div></div>
          <form onSubmit={submit} className="space-y-4">
            <div><label className="mb-2 block text-xs font-medium text-zinc-400">Mashina modeli</label><input className="field" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Masalan, BYD Song Plus" /></div>
            <div><label className="mb-2 block text-xs font-medium text-zinc-400">Rasm havolasi</label><input className="field" value={form.image} onChange={(e) => update('image', e.target.value)} placeholder="https://..." /></div>
            <div className="grid grid-cols-6 gap-2">
              {presets.map((image, index) => <button type="button" key={image} onClick={() => update('image', image)} className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 ${form.image === image ? 'border-violet-500' : 'border-transparent'}`}><CarImage src={image} alt={`Preset ${index + 1}`} className="h-full w-full object-cover" /></button>)}
            </div>
            {form.image && <div className="overflow-hidden rounded-2xl border border-white/8 bg-zinc-900"><CarImage src={form.image} alt="Mashina ko'rinishi" className="h-36 w-full object-cover" /></div>}
            <div className="grid grid-cols-2 gap-3">
              <div><label className="mb-2 block text-xs text-zinc-400">Kategoriya</label><select className="field" value={form.category} onChange={(e) => update('category', e.target.value)}><option>Sedan</option><option>Hatchback</option><option>SUV / Krossover</option><option>Elektromobil</option><option>Elektromobil / Gibrid</option><option>Biznes-klass</option><option>Biznes-klass / SUV</option></select></div>
              <div><label className="mb-2 block text-xs text-zinc-400">Chiqarilgan yili</label><input className="field" type="number" min="2000" max="2027" value={form.year} onChange={(e) => update('year', Number(e.target.value))}/></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="mb-2 block text-xs text-zinc-400">Transmissiya</label><select className="field" value={form.transmission} onChange={(e) => update('transmission', e.target.value)}><option>Avtomat</option><option>Mexanika</option></select></div>
              <div><label className="mb-2 block text-xs text-zinc-400">Narx / oy</label><input className="field" type="number" min="0" value={form.price} onChange={(e) => update('price', e.target.value)} placeholder="3500000" /></div>
            </div>
            <div><label className="mb-2 block text-xs text-zinc-400">Viloyat / Hudud *</label><select required className="field" value={form.region} onChange={(e) => update('region', e.target.value)}>{UZBEKISTAN_REGIONS.map((region) => <option key={region} value={region}>{region}</option>)}</select></div>
            <button className="gradient-btn w-full rounded-xl py-3 text-sm font-semibold">Mashina qo‘shish</button>
          </form>
        </section>

        <div className="space-y-6">
          <section className="glass-panel overflow-hidden rounded-3xl">
            <div className="flex items-center justify-between border-b border-white/8 px-5 py-4"><div><h2 className="font-semibold">Mening parkim</h2><p className="mt-1 text-xs text-zinc-500">Mashina holatini boshqarish</p></div><div className="relative"><MapPin className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-violet-400" size={14}/><select value={ownerRegionFilter} onChange={(e) => setOwnerRegionFilter(e.target.value)} className="field min-w-44 appearance-none py-2 pl-9 pr-3 text-xs"><option>Barcha viloyatlar</option>{UZBEKISTAN_REGIONS.map((region) => <option key={region}>{region}</option>)}</select></div></div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="text-xs uppercase tracking-wider text-zinc-500"><tr><th className="px-5 py-3 font-medium">Mashina</th><th className="px-4 py-3 font-medium">Narx / oy</th><th className="px-4 py-3 font-medium">Holat</th><th className="px-5 py-3 text-right font-medium">Amallar</th></tr></thead>
                <tbody className="divide-y divide-white/6">
                  {filteredCars.map((car) => <tr key={car.id} className="group"><td className="px-5 py-3"><div className="flex items-center gap-3"><CarImage src={car.image} alt={car.name} className="h-12 w-16 rounded-xl object-cover"/><div><b className="block">{car.name}</b><small className="mt-1 flex items-center gap-1 text-zinc-500"><span>{car.year} • {car.transmission}</span><span className="ml-1 inline-flex items-center gap-1 rounded-full bg-violet-500/10 px-2 py-0.5 text-[10px] text-violet-400"><MapPin size={10}/>{car.region}</span></small></div></div></td><td className="px-4 py-3 font-medium">{formatUZS(car.price)} <small className="text-zinc-500">so'm</small></td><td className="px-4 py-3"><span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${car.available ? 'bg-emerald-500/12 text-emerald-400' : 'bg-rose-500/12 text-rose-400'}`}>{car.available ? 'Bo‘sh' : 'Band'}</span></td><td className="px-5 py-3"><div className="flex justify-end gap-2"><button onClick={() => toggleAvailable(car.id)} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-400 transition hover:border-violet-500/50 hover:text-violet-400">{car.available ? 'Band qilish' : 'Bo‘sh qilish'}</button><button onClick={() => removeCar(car.id)} className="grid h-9 w-9 place-items-center rounded-lg text-zinc-500 transition hover:bg-rose-500/10 hover:text-rose-400" aria-label="O'chirish"><Trash2 size={16}/></button></div></td></tr>)}
                </tbody>
              </table>
            </div>
          </section>

          <section className="glass-panel rounded-3xl p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between"><div><h2 className="font-semibold">Kiruvchi so‘rovlar</h2><p className="mt-1 text-xs text-zinc-500">Ijaraga olish uchun yangi arizalar</p></div>{pending.length > 0 && <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs text-violet-400">{pending.length} ta yangi</span>}</div>
            {requests.length === 0 ? <div className="grid place-items-center rounded-2xl border border-dashed border-white/10 py-10 text-center"><div className="grid h-12 w-12 place-items-center rounded-full bg-white/5 text-zinc-500"><Image size={20}/></div><p className="mt-3 text-sm text-zinc-500">Hozircha so‘rovlar yo‘q</p></div> : <div className="space-y-3">{requests.map((request) => <div key={request.id} className="flex flex-col gap-4 rounded-2xl border border-white/7 bg-white/[.025] p-4 sm:flex-row sm:items-center sm:justify-between"><div><b>{request.carName}</b><p className="mt-1 text-xs text-zinc-500">{request.renterName} • {request.phone} • {request.months} oy <span className="ml-1 inline-flex items-center gap-1 text-violet-400"><MapPin size={11}/>{request.region}</span></p><p className="mt-2 text-sm font-semibold text-violet-400">{formatUZS(request.total)} UZS</p></div>{request.status === 'Kutilmoqda' ? <div className="flex gap-2"><button onClick={() => handleRequest(request, false)} className="flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 text-xs text-zinc-400 hover:border-rose-500/40 hover:text-rose-400"><X size={14}/>Rad etish</button><button onClick={() => handleRequest(request, true)} className="flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-400"><Check size={14}/>Tasdiqlash</button></div> : <span className={`rounded-full px-3 py-1 text-xs ${request.status === 'Tasdiqlangan' ? 'bg-emerald-500/12 text-emerald-400' : 'bg-rose-500/12 text-rose-400'}`}>{request.status}</span>}</div>)}</div>}
          </section>
        </div>
      </div>
    </div>
  )
}
