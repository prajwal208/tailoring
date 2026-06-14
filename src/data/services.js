import pico1 from '../assets/pico1.webp'
import pico2 from '../assets/pico2.jpg'
import pico4 from '../assets/pico4.jpg'
import pico5 from '../assets/pico5.jpg'
import pico7 from '../assets/pico7.jpg'

export const services = [
  {
    id: 'jigjog',
    name: 'Jigjog',
    slug: '/jigjog',
    tagline: 'Precision jigjog stitching for women\'s & girls\' wear',
    shortDesc:
      'Expert jigjog stitching exclusively for women\'s and girls\' sarees, blouses, cholis, and ethnic outfits — neat, durable finishes every time.',
    image: pico1,
    features: [
      'Jigjog edge finishing on women\'s saree pallu & borders',
      'Decorative stitch patterns on blouses, cholis & lehengas',
      'Girls\' frock & pavadai jigjog stitching',
      'Colour-matched thread for a flawless finish',
      'Quick turnaround for everyday & festive wear',
    ],
  },
  {
    id: 'picofall',
    name: 'Pico Fall',
    slug: '/picofall',
    tagline: 'Beautiful pico fall for every woman\'s saree',
    shortDesc:
      'Professional pico fall attachment and saree border finishing for women and girls — because a well-draped saree starts with the perfect hem.',
    image: pico2,
    features: [
      'Pico fall on cotton, silk, chiffon & synthetic sarees',
      'Neat hem rolls with matching thread for ladies\' sarees',
      'Border reinforcement for bridal & heavy sarees',
      'Fall fabric selection & attachment for all ages',
      'Repair & re-stitching of worn pico falls',
    ],
  },
  {
    id: 'alteration',
    name: 'Alteration',
    slug: '/alteration',
    tagline: 'Perfect fit for women\'s & girls\' garments',
    shortDesc:
      'From minor tweaks to full resizing — we alter blouses, cholis, kurtis, salwar suits, lehengas, and girls\' dresses to fit you perfectly.',
    image: pico7,
    features: [
      'Blouse & choli fitting for women of all ages',
      'Kurti, salwar kameez & lehenga alterations',
      'Girls\' frock, skirt & school uniform adjustments',
      'Waist, bust, shoulder & sleeve modifications',
      'Custom stitching for weddings & festivals',
    ],
  },
]

export const galleryImages = {
  hero: pico2,
  accent: pico4,
  workshop: pico5,
}
