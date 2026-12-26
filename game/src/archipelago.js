export const islands = [
  ['Post Office',-805,140,'#ff6261'], ['Bakery',-224,-183,'#ff98b7'],
  ['Lighthouse',599,-91,'#ff5644'], ['Market',753,102,'#ad72ed'], ['Workshop',206,-279,'#22c5a8']
].map(([name,x,y,color],id)=>({id,name,x,y,color}))
export const parcels=[1,3,4,1,2,3,2,4,3,1,4,2]
export const upgrades=[['Swift saddle',12],['Double cargo',24],['Endless glide',36]]
export const currents=[[-530,-28],[-187,109],[-30,-264],[425,170],[-555,-242]]
export const stars=[[-677,57],[-480,-61],[-370,-131],[-585,-227],[-427,-345],[-218,91],[55,172],[342,76],[436,25],[523,-55],[331,-329],[547,-368],[766,-18],[906,-143],[894,249],[565,223],[315,228],[-277,262],[-699,274]]
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
export const clamp=(x,min,max)=>Math.max(min,Math.min(max,x))