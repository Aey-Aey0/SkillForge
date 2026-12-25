import GreetingBanner from './GreetingBanner'
import { headerData } from './headerData'
import Navigation from './Navigation'
import { reviewsDue } from './navigationData'

export default function App() {
  return (
    <div className="lg:flex">
      <Navigation reviewsDue={reviewsDue} />
      <main className="mx-auto w-full max-w-6xl min-w-0 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <GreetingBanner {...headerData} />
      </main>
    </div>
  )
}
