import { Thermometer } from "lucide-react"

function Navbar() {

  return (
    <div className="flex bg-slate-500 border border-slate-700 h-16">
      <div className="flex items-center w-full justify-between p-4">
        <h1 className="text-zinc-100 font-serif">Talassa Clima</h1>
        <Thermometer className="text-zinc-100"/>
      </div>
    </div>
  )
}

export default Navbar