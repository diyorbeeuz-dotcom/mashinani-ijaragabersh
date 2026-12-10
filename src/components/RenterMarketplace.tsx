import { useMemo, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { CalendarDays, CheckCircle2, ChevronDown, MapPin, Search, Settings2, SlidersHorizontal } from 'lucide-react'
import type { Car, RentalRequest } from '../App'
import { formatUZS, UZBEKISTAN_REGIONS } from '../App'
import { BookingModal } from './BookingModal'
import { CarImage } from './CarImage'

interface Props {
  cars: Car[]
  setRequests: Dispatch<SetStateAction<RentalRequest[]>>
}

export function RenterMarketplace({ cars, setRequests }: Props) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Barchasi')
  const [availableOnly, setAvailableOnly] = useState(false)
  const [sort, setSort] = useState('standart')
  const [selectedCar, setSelectedCar] = useState<Car | null>(null)
  const [toast, setToast] = useState(false)
  const [region, setRegion] = useState('Barcha viloyatlar')

  const filtered = useMemo(() => {
    let result = cars.filter((car) => car.name.toLowerCase().includes(search.toLowerCase()) && (region === 'Barcha viloyatlar' || car.region === region) && (category === 'Barchasi' || (category === 'SUV' ? car.category === 'SUV / Krossover' : category === 'Elektromobil' ? car.category === 'Elektromobil' || car.category === 'Elektromobil / Gibrid' : car.category === category)) && (!availableOnly || car.available))
    if (sort === 'cheap') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'expensive') result = [...result].sort((a, b) => b.price - a.price)
    return result
  }, [cars, search, category, availableOnly, sort, region])

  const submitRequest = (request: RentalRequest) => {
    setRequests((old) => [request, ...old])
    setSelectedCar(null)
    setToast(true)
    window.setTimeout(() => setToast(false), 3500)
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
      {toast && <div className="fixed right-4 top-20 z-50 flex items-center gap-3 rounded-2xl border border-emerald-500/20 bg-zinc-950 px-4 py-3 text-sm shadow-2xl shadow-emerald-950/30"><span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500/15 text-emerald-400"><CheckCircle2 size={17}/></span><div><b className="block">So‘rov yuborildi</b><small className="text-zinc-500">Egasi tez orada javob beradi</small></div></div>}

      <section className="relative mb-8 overflow-hidden rounded-[28px] border border-violet-200/70 bg-gradient-to-br from-white to-violet-50 px-6 py-9 text-zinc-950 sm:px-10 lg:min-h-[190px] lg:py-12 dark:border-white/7 dark:bg-zinc-950 dark:text-white">
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-violet-600/15 blur-3xl"/><div className="absolute bottom-0 right-32 h-32 w-64 rounded-full bg-fuchsia-600/10 blur-3xl"/>
        <div className="relative max-w-xl"><p className="text-xs font-bold uppercase tracking-[.25em] text-violet-400">Premium mashinalar</p><h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">Sizga mos mashina</h1><p className="mt-3 max-w-md text-sm text-zinc-600 dark:text-zinc-400">O‘zbekiston bo‘ylab qulay ijaraga mashinalar. Ishonchli, tez va shaffof.</p></div>
      </section>

      <section className="glass-panel mb-7 rounded-2xl p-3 sm:flex sm:items-center sm:gap-3">
        <div className="relative flex-1"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18}/><input value={search} onChange={(e) => setSearch(e.target.value)} className="field pl-11" placeholder="Mashina nomini izlash..." /></div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-0 sm:flex">
          <div className="relative"><MapPin className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-violet-400" size={15}/><select value={region} onChange={(e) => setRegion(e.target.value)} className="field appearance-none pl-9 pr-9"><option>Barcha viloyatlar</option>{UZBEKISTAN_REGIONS.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500" size={15}/></div>
          <div className="relative"><select value={category} onChange={(e) => setCategory(e.target.value)} className="field appearance-none pr-9"><option>Barchasi</option><option>Sedan</option><option>SUV</option><option>Elektromobil</option></select><ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500" size={15}/></div>
          <div className="relative"><select value={sort} onChange={(e) => setSort(e.target.value)} className="field appearance-none pr-9"><option value="standart">Tavsiya etilgan</option><option value="cheap">Arzonroq</option><option value="expensive">Qimmatroq</option></select><SlidersHorizontal className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500" size={15}/></div>
        </div>
        <label className="mt-3 flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-white/8 px-3 py-3 text-xs text-zinc-400 sm:mt-0"><input type="checkbox" checked={availableOnly} onChange={(e) => setAvailableOnly(e.target.checked)} className="accent-violet-500"/>Faqat bo‘sh mashinalar</label>
      </section>

      <div className="mb-5 flex items-end justify-between"><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-zinc-500">Katalog</p><h2 className="mt-1 text-xl font-semibold">Mavjud mashinalar <span className="text-zinc-500">({filtered.length})</span></h2></div><button onClick={() => { setSearch(''); setCategory('Barchasi'); setRegion('Barcha viloyatlar'); setAvailableOnly(false); setSort('standart') }} className="text-xs text-violet-400 hover:text-violet-300">Filtrlarni tozalash</button></div>

      {filtered.length === 0 ? <div className="grid min-h-72 place-items-center rounded-3xl border border-dashed border-white/10 text-center"><div><Settings2 className="mx-auto text-zinc-600"/><p className="mt-3 text-zinc-500">Mos mashina topilmadi</p></div></div> : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((car) => (
            <div key={car.id} className="card-glow overflow-hidden rounded-3xl border border-zinc-200 bg-white text-zinc-950 shadow-sm dark:border-white/8 dark:bg-zinc-900/70 dark:text-white">
              <div className="relative h-56 overflow-hidden"><CarImage src={car.image} alt={car.name} className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"/><div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"/><span className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold shadow-lg ${car.available ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>{car.available ? 'Bo‘sh' : 'Band'}</span><span className="absolute bottom-4 right-4 rounded-lg border border-white/10 bg-black/45 px-2 py-1 text-xs text-zinc-200 backdrop-blur-md">{car.year}</span></div>
              <div className="p-5"><div className="mb-4 flex items-start justify-between gap-3"><div><h3 className="text-lg font-semibold">{car.name}</h3><span className="mt-2 inline-flex items-center gap-1 rounded-full bg-violet-500/10 px-2.5 py-1 text-[11px] font-medium text-violet-600 dark:text-violet-400"><MapPin size={11}/>{car.region}</span><p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500"><span>{car.category}</span><span>•</span><span>{car.transmission}</span></p></div></div><div className="flex items-end justify-between border-t border-white/7 pt-4"><div><small className="text-zinc-500">Oylik ijara</small><p className="mt-1 font-bold text-violet-400">{formatUZS(car.price)} <span className="text-xs">UZS / oy</span></p></div><button disabled={!car.available} onClick={() => setSelectedCar(car)} className="gradient-btn rounded-xl px-4 py-3 text-xs font-semibold disabled:cursor-not-allowed"><span className="flex items-center gap-2"><CalendarDays size={15}/>Ijaraga olish</span></button></div></div>
            </div>
          ))}
        </div>
      )}

      {selectedCar && <BookingModal car={selectedCar} onClose={() => setSelectedCar(null)} onSubmit={submitRequest}/>} 
    </div>
  )
}
