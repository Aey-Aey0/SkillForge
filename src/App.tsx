import GreetingBanner from './GreetingBanner'
import { headerData } from './headerData'

export default function App() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <GreetingBanner {...headerData} />
    </main>
  )
}
