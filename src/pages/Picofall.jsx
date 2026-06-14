import ServicePage from '../components/ServicePage'
import { services } from '../data/services'
import pico1 from '../assets/pico1.webp'
import pico2 from '../assets/pico2.jpg'
import pico3 from '../assets/pico3.avif'
import pico4 from '../assets/pico4.jpg'
import pico5 from '../assets/pico5.jpg'
import pico6 from '../assets/pico6.jpg'
import pico7 from '../assets/pico7.jpg'
import pico8 from '../assets/pico8.jpg'
import pico9 from '../assets/pico9.jpg'
import pico10 from '../assets/pico10.jpg'
import pico11 from '../assets/pico11.jpg'
import pico12 from '../assets/pico12.jpg'

const service = services.find((s) => s.id === 'picofall')

const gallery = [
  pico1,
  pico2,
  pico3,
  pico4,
  pico5,
  pico6,
  pico7,
  pico8,
  pico9,
  pico10,
  pico11,
  pico12,
]

export default function Picofall() {
  return <ServicePage service={service} gallery={gallery} />
}
