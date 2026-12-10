import { useEffect, useState } from 'react'
import { CarFront, Moon, Sun } from 'lucide-react'
import { OwnerDashboard } from './components/OwnerDashboard'
import { RenterMarketplace } from './components/RenterMarketplace'
import './App.css'

export const UZBEKISTAN_REGIONS = [
  'Toshkent shahri',
  'Toshkent viloyati',
  'Andijon viloyati',
  'Buxoro viloyati',
  "Farg'ona viloyati",
  'Jizzax viloyati',
  'Xorazm viloyati',
  'Namangan viloyati',
  'Navoiy viloyati',
  'Qashqadaryo viloyati',
  "Qoraqalpog'iston Respublikasi",
  'Samarqand viloyati',
  'Sirdaryo viloyati',
  'Surxondaryo viloyati',
] as const

export type UzbekistanRegion = (typeof UZBEKISTAN_REGIONS)[number]

export type Car = {
  id: string
  name: string
  image: string
  category: 'Sedan' | 'Hatchback' | 'SUV / Krossover' | 'Elektromobil' | 'Elektromobil / Gibrid' | 'Biznes-klass' | 'Biznes-klass / SUV'
  region: UzbekistanRegion
  year: number
  transmission: 'Avtomat' | 'Mexanika'
  price: number
  available: boolean
}

export type RentalRequest = {
  id: string
  carId: string
  carName: string
  renterName: string
  phone: string
  region: UzbekistanRegion
  months: number
  total: number
  status: 'Kutilmoqda' | 'Tasdiqlangan' | 'Rad etilgan'
}

const mockCars: Car[] = [
  { id: 'uz-1', name: 'Chevrolet Matiz Best', image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80', category: 'Hatchback', region: 'Toshkent shahri', year: 2018, transmission: 'Mexanika', price: 2200000, available: true },
  { id: 'uz-2', name: 'Chevrolet Spark (Ravon R2)', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80', category: 'Hatchback', region: 'Andijon viloyati', year: 2022, transmission: 'Avtomat', price: 2800000, available: true },
  { id: 'uz-3', name: 'Chevrolet Nexia 3 (Ravon R3)', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80', category: 'Sedan', region: 'Samarqand viloyati', year: 2023, transmission: 'Avtomat', price: 3200000, available: true },
  { id: 'uz-4', name: 'Chevrolet Cobalt', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=800&q=80', category: 'Sedan', region: 'Farg\'ona viloyati', year: 2024, transmission: 'Avtomat', price: 3600000, available: true },
  { id: 'uz-5', name: 'Chevrolet Lacetti / Gentra', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80', category: 'Sedan', region: 'Toshkent viloyati', year: 2024, transmission: 'Avtomat', price: 4000000, available: false },
  { id: 'uz-6', name: 'Chevrolet Onix Premier', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80', category: 'Sedan', region: 'Namangan viloyati', year: 2024, transmission: 'Avtomat', price: 4800000, available: true },
  { id: 'uz-7', name: 'Chevrolet Tracker 2 Redline', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80', category: 'SUV / Krossover', region: 'Buxoro viloyati', year: 2024, transmission: 'Avtomat', price: 6200000, available: true },
  { id: 'uz-8', name: 'Chevrolet Malibu 2 XL Turbo', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80', category: 'Biznes-klass', region: 'Toshkent shahri', year: 2024, transmission: 'Avtomat', price: 8500000, available: true },
  { id: 'uz-9', name: 'Chevrolet Equinox RS', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80', category: 'SUV / Krossover', region: 'Qashqadaryo viloyati', year: 2024, transmission: 'Avtomat', price: 9500000, available: true },
  { id: 'uz-10', name: 'BYD Song Plus Champion DMI', image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80', category: 'Elektromobil / Gibrid', region: 'Toshkent shahri', year: 2025, transmission: 'Avtomat', price: 10500000, available: true },
  { id: 'uz-11', name: 'Chevrolet Traverse', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80', category: 'SUV / Krossover', region: 'Xorazm viloyati', year: 2024, transmission: 'Avtomat', price: 14000000, available: true },
  { id: 'uz-12', name: 'Chevrolet Tahoe RST', image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80', category: 'Biznes-klass / SUV', region: 'Surxondaryo viloyati', year: 2025, transmission: 'Avtomat', price: 18500000, available: true },
]

export function formatUZS(value: number) {
  return new Intl.NumberFormat('uz-UZ').format(value).replace(/,/g, ' ')
}

function App() {
  const [view, setView] = useState<'owner' | 'renter'>('renter')
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (localStorage.getItem('avtoijara-theme') as 'dark' | 'light') || 'dark')
  const [cars, setCars] = useState<Car[]>(() => {
    const saved = localStorage.getItem('avtoijara_cars_v4')
    return saved ? JSON.parse(saved) : mockCars
  })
  const [requests, setRequests] = useState<RentalRequest[]>(() => {
    const saved = localStorage.getItem('avtoijara-requests')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => { localStorage.setItem('avtoijara_cars_v4', JSON.stringify(cars)) }, [cars])
  useEffect(() => { localStorage.setItem('avtoijara-requests', JSON.stringify(requests)) }, [requests])
  useEffect(() => {
    localStorage.setItem('avtoijara-theme', theme)
    document.body.className = theme
  }, [theme])

  return (
    <div className={theme === 'dark' ? 'min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,.12),transparent_28%),#09090b]' : 'min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,.10),transparent_28%),#f8fafc]'}>
      <header className="sticky top-0 z-40 border-b border-white/5 bg-zinc-950/75 backdrop-blur-xl light:bg-white/75">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <button onClick={() => setView('renter')} className="flex items-center gap-2" aria-label="Bosh sahifa">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-lg shadow-violet-900/30">
              <CarFront size={21} />
            </span>
            <span className="hidden text-left sm:block"><b className="block text-sm tracking-wide">AvtoIjara</b><small className="text-[10px] text-zinc-500">UZPREMIUM RENTALS</small></span>
          </button>

          <div className="absolute left-1/2 hidden -translate-x-1/2 rounded-full border border-white/10 bg-white/5 p-1 md:flex">
            <button onClick={() => setView('owner')} className={`rounded-full px-4 py-2 text-sm transition ${view === 'owner' ? 'bg-violet-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-200'}`}>Ijaraga beruvchi</button>
            <button onClick={() => setView('renter')} className={`rounded-full px-4 py-2 text-sm transition ${view === 'renter' ? 'bg-violet-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-200'}`}>Ijaraga oluvchi</button>
          </div>

          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-violet-500/50 hover:text-violet-400">
            {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </nav>
        <div className="flex border-t border-white/5 p-2 md:hidden">
          <button onClick={() => setView('owner')} className={`flex-1 rounded-lg py-2 text-sm ${view === 'owner' ? 'bg-violet-600' : 'text-zinc-500'}`}>Ijaraga beruvchi</button>
          <button onClick={() => setView('renter')} className={`flex-1 rounded-lg py-2 text-sm ${view === 'renter' ? 'bg-violet-600' : 'text-zinc-500'}`}>Ijaraga oluvchi</button>
        </div>
      </header>

      <main>
        {view === 'owner' ? (
          <OwnerDashboard cars={cars} setCars={setCars} requests={requests} setRequests={setRequests} />
        ) : (
          <RenterMarketplace cars={cars} setRequests={setRequests} />
        )}
      </main>
    </div>
  )
}

export default App
