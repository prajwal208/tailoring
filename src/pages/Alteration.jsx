import ServicePage from '../components/ServicePage'
import { services } from '../data/services'
import pico1 from '../assets/pico1.webp'
import pico3 from '../assets/pico3.avif'
import pico5 from '../assets/pico5.jpg'
import pico8 from '../assets/pico8.jpg'
import pico10 from '../assets/pico10.jpg'
import pico11 from '../assets/pico11.jpg'
import pico12 from '../assets/pico12.jpg'

const service = services.find((s) => s.id === 'alteration')

const gallery = [pico1, pico3, pico5, pico8, pico10, pico11, pico12]

export default function Alteration() {
  return <ServicePage service={service} gallery={gallery} />
}
