import ServicePage from '../components/ServicePage'
import { services } from '../data/services'
import pico1 from '../assets/pico1.webp'
import pico2 from '../assets/pico2.jpg'
import pico3 from '../assets/pico3.avif'
import pico4 from '../assets/pico4.jpg'
import pico7 from '../assets/pico7.jpg'
import pico9 from '../assets/pico9.jpg'

const service = services.find((s) => s.id === 'jigjog')

const gallery = [pico1, pico2, pico3, pico4, pico7, pico9]

export default function Jigjog() {
  return <ServicePage service={service} gallery={gallery} />
}
