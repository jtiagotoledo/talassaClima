import Navbar from "./components/Navbar"
import Card from "./components/Card"

function App() {

  return (
    <div className="flex min-h-screen flex-col bg-slate-900">
      <Navbar/>
        <main className="flex-1 w-full flex flex-wrap items-center justify-center gap-8 p-6">
          <Card></Card>
          <Card></Card>
        </main>
    </div>
  )
}

export default App
