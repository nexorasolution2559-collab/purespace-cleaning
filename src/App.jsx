import Navbar from './components/Navbar'
import { Hero, Services, Results } from './sections/Top'
import { Why, Steps, Gallery, Trust } from './sections/Middle'
import { Contact, Footer } from './sections/Contact'
export default function App() {
  return (<>
    <Navbar />
    <main><Hero /><Services /><Results /><Why /><Steps /><Gallery /><Trust /><Contact /></main>
    <Footer />
  </>)
}
