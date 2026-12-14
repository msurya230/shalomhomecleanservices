// All editable business content for the Shalom Home Cleaning Services site lives here.

export const img = (file: string, width: number) =>
  `/.netlify/images?url=/img/${file}&w=${width}&fm=webp&q=80`

export const site = {
  name: 'Shalom Home Cleaning Services',
  shortName: 'Shalom Cleaning Services',
  description:
    'Shalom Home Cleaning Services offers professional home deep cleaning, kitchen, bathroom, sofa, office and pest control services. Call 9100146148 to book.',
  phone: '9100146148',
  phone1: '8297249672',
  phoneDisplay: '+91 91001 46148',
  whatsapp: '919100146148',
  hours: ['Mon – Sat: 8:00 AM – 8:00 PM','Sun: 8:00 AM – 8:00 PM'],
  email: 'shalomhc92@gmail.com',
  serviceArea: 'Homes, apartments, villas & offices in and around Vijayawada city and at your locations',
}

export const nav = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '1500+', label: 'Happy Homes' },
  { value: '8+', label: 'Services Offered' },
  { value: '20+', label: 'Trained Staff' },
]

export const services = [
  {
    title: 'Home Deep Cleaning',
    icon: '🏠',
    image: 'hero.png',
    description:
      'Top-to-bottom cleaning for apartments, villas and independent houses — floors, walls, fans, windows, kitchen and bathrooms.',
  },
  {
    title: 'Kitchen Cleaning',
    icon: '🍳',
    image: 'kitchen.png',
    description:
      'Degreasing and sanitising of counters, cabinets, chimney, stove, tiles and appliances for a hygienic kitchen.',
  },
  {
    title: 'Bathroom Cleaning',
    icon: '🛁',
    image: 'bathroom.png',
    description:
      'Hard-water stain removal, tile and grout scrubbing and full disinfection of fixtures, mirrors and floors.',
  },
  {
    title: 'Sofa & Carpet Cleaning',
    icon: '🛋️',
    image: 'sofa.png',
    description:
      'Deep shampooing and extraction for sofas, mattresses, carpets and curtains to remove dust, stains and allergens.',
  },
  {
    title: 'Office Cleaning',
    icon: '🏢',
    image: 'office.png',
    description:
      'Reliable cleaning for offices, shops, clinics and commercial spaces — one-time or on a regular schedule.',
  },
  {
    title: 'Window & Glass Cleaning',
    icon: '🪟',
    image: 'window.png',
    description:
      'Streak-free cleaning of windows, glass partitions, grills and balcony railings, inside and out.',
  },
  {
    title: 'Floor Scrubbing & Polishing',
    icon: '✨',
    image: 'floor.png',
    description:
      'Machine scrubbing and polishing for marble, granite, vitrified tiles and wooden floors to restore their shine.',
  },
  {
    title: 'Pest Control',
    icon: '🛡️',
    image: 'pest.png',
    description:
      'Safe, effective treatment for cockroaches, ants, termites, mosquitoes and rodents — family and pet friendly.',
  },
  {
    title: 'Ac Cleaning',
    icon: '🛡️',
    image: 'acclean.png',
    description:
      'Keep your home cool and comfortable with our professional AC services. Our trained technicians handle installation, servicing for all major AC brands.',
  },
]

export const aboutFeatures = [
  'Trained Professionals',
  'Eco-Friendly Products',
  'Modern Equipment',
  'Affordable Pricing',
  'On-Time Service',
  '100% Satisfaction',
]

export const reasons = [
  {
    title: 'Verified Staff',
    icon: '🧑‍🔧',
    color: 'brand-blue',
    description: 'Every cleaner is background-verified, uniformed and trained.',
  },
  {
    title: 'On-Time, Every Time',
    icon: '⏰',
    color: 'brand-orange',
    description: 'We respect your schedule and arrive exactly when promised.',
  },
  {
    title: 'Safe & Eco-Friendly',
    icon: '🌿',
    color: 'brand-green',
    description: 'Non-toxic products that are safe for kids, elders and pets.',
  },
  {
    title: 'Honest Pricing',
    icon: '💰',
    color: 'brand-blue',
    description: 'Clear quotes up front with no hidden charges or surprises.',
  },
]

export const gallery = [
  { image: 'hero.png', label: 'Full Home Deep Clean', wide: true },
  { image: 'kitchen.png', label: 'Kitchen Deep Cleaning' },
  { image: 'bathroom.png', label: 'Bathroom Cleaning' },
  { image: 'beforeafter.png', label: 'Before & After', wide: true },
  { image: 'sofa.png', label: 'Sofa Shampooing' },
  { image: 'about.png', label: 'Our Professional Team' },
  { image: 'window.png', label: 'Window Cleaning' },
  { image: 'floor.png', label: 'Floor Polishing' },
  { image: 'office.png', label: 'Office Cleaning' },
  { image: 'pest.png', label: 'Pest Control' },
  { image: 'acclean.png', label: 'Ac Cleaning' },
]

// Sample testimonials — replace with real customer reviews.
export const testimonials = [
  {
    name: 'Priya R.',
    when: '2 months ago',
    text: 'The team arrived on time and cleaned our 3 BHK flat thoroughly. The kitchen and bathrooms look brand new. Highly recommend Shalom!',
  },
  {
    name: 'Suresh K.',
    when: '5 months ago',
    text: 'Very professional sofa and carpet cleaning at a reasonable price. All the old stains are gone and the room smells fresh.',
  },
  {
    name: 'Anitha M.',
    when: '1 month ago',
    text: 'We booked a move-in deep clean for our new villa. Every corner, window and fixture was spotless. Polite and hardworking staff.',
  },
  {
    name: 'Ravi T.',
    when: '3 weeks ago',
    text: 'Regular office cleaning from Shalom keeps our workplace neat and hygienic. Reliable service and easy to coordinate.',
  },
]

export const propertyTypes = [
  '1 BHK',
  '2 BHK',
  '3 BHK',
  '4+ BHK / Villa',
  'Independent House',
  'Office / Commercial',
  'No of Acs 1',
  'No of Acs 2',
  'No of Acs 3',
  'No of Acs 4 / Above ',
]

export const bookingForm = {
  name: 'booking',
  endpoint: '/__forms.html',
}
