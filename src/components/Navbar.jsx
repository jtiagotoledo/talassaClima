import { Thermometer, CloudRain, Sun, Wind } from "lucide-react"

function Navbar() {

  return (
    <div className="flex bg-slate-500 border border-slate-700 h-16">
      <div className="flex items-center w-full justify-between p-4">
        <h1 className="text-zinc-100 font-serif text-lg">Talassa Clima</h1>
        <div className="flex gap-4">
          <Thermometer className="text-zinc-100" />
          <Sun className="text-zinc-100" />
          <Wind className="text-zinc-100" />
          <CloudRain className="text-zinc-100" />
        </div>
      </div>
    </div>
  )
}

export default Navbar;