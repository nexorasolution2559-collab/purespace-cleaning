// All images are remote Unsplash photos. Swap these IDs (or use files in /public) to change them.
export const img = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`
export const P = {
  home: '1600585154340-be6161a56a0c', living: '1600210492486-724fe5c67fb0', interior: '1600607687939-ce8a6c25118c',
  kitchen: '1556911220-bff31c812dba', bathroom: '1552321554-5fefe8c9ef14', cleaner: '1581578731548-c64695cc6952',
  supplies: '1527515637462-cff94eecc1ac', carpet: '1558317374-067fb5f30001', office: '1497366216548-37526070297c',
  window: '1600607687920-4e2a09cf159d', moving: '1600518464441-9154a4dea21b', lounge: '1586023492125-27b2c045efd7',
}
export const services = [
  ['Residential Cleaning', 'Regular care for houses, units and townhouses.', P.living, 'Home'],
  ['Commercial & Office Cleaning', 'Tidy, fresh workplaces for staff and visitors.', P.office, 'Building2'],
  ['Deep Cleaning', 'A detailed top-to-bottom reset for neglected spots.', P.supplies, 'Sparkles'],
  ['End of Lease Cleaning', 'Get the property ready for handover and inspection.', P.interior, 'KeyRound'],
  ['Carpet Cleaning', 'Lift dirt and freshen high-traffic carpet.', P.carpet, 'Wind'],
  ['Window Cleaning', 'Clear glass, frames and sills that let the light in.', P.window, 'AppWindow'],
  ['Bathroom & Kitchen Cleaning', 'Target grease, soap scum and grime.', P.kitchen, 'Bath'],
  ['Move-In / Move-Out Cleaning', 'Start or finish a move with a clean space.', P.moving, 'Truck'],
]
export const transforms = [['Kitchen', P.kitchen], ['Bathroom', P.bathroom], ['Carpet', P.lounge], ['Living room', P.living]]
export const suburbs = ['Brisbane CBD','South Brisbane','West End','New Farm','Fortitude Valley','Toowong','Indooroopilly','Chermside','Carindale','Sunnybank']
export const nav = [['Home','home'],['Services','services'],['About Us','about'],['Before & After','results'],['Contact','contact']]
export const PHONE = '0491 570 006', EMAIL = 'hello@purespace.example'
