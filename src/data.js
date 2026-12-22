// Source images supplied by the client. Rectangles are non-destructive presentation crops.
const brochure = 'images/brand-brochure.webp';
const bridal = 'images/bridal-flyer.webp';
const editorial = 'images/wedding-editorial.webp';
const crop = (src, width, height, x, y, w, h, alt) => ({src,width,height,x,y,w,h,alt});
const b = (x,y,w,h,alt) => crop(brochure,1254,1254,x,y,w,h,alt);
export const imagery = {
  logo: b(438,7,57,66,'Kabod Stylez crowned KS monogram'),
  hero: crop(bridal,906,1280,0,0,444,614,'Bride wearing a detailed ivory lace gown'),
  bridal: b(12,733,175,209,'Bridal makeup and crystal hair accessories'),
  table: b(950,115,298,157,'Ivory floral centrepieces and gold wedding table settings'),
  ceremony: b(950,280,141,203,'Ivory floral ceremony backdrop'),
  lounge: b(1096,280,152,203,'Elegant reception lounge with white flowers'),
  ballroom: b(632,165,304,167,'Candlelit wedding reception with champagne draping'),
  aisle: b(1039,822,201,90,'A warmly lit reception aisle with chandeliers'),
  clothes: b(190,732,113,209,'Wedding dress and bridal shoes'),
  car: b(12,947,175,86,'White wedding car with red ribbon'),
  flowers: b(951,658,84,155,'White roses and candlelight'),
  microphone: b(1141,947,104,82,'Microphone detail from service brochure'),
  makeup: crop(editorial,905,1280,0,208,464,670,'Close-up of bridal makeup and ivory bouquet'),
  portrait: b(106,10,204,399,'Bride holding a white rose bouquet'),
};
export const business = {
  name: 'Kabod Stylez',
  location: 'Lusaka, Zambia',
  phone: '+260 97 999 3600',
  whatsapp: '260979993600',
  instagram: 'https://www.instagram.com/kabodstylez/',
};
export const services = [
 {title:'Weddings & planning',image:imagery.ballroom,description:'From the first conversation to the final dance, a celebration planned around your story.',items:['Wedding planning & coordination','Event management','Vendor coordination','Day-of event management']},
 {title:'Decor & styling',image:imagery.table,description:'Beautifully considered spaces, floral details and an atmosphere that feels like you.',items:['Wedding & event decor','Floral arrangements','Backdrops & ceremony setups','Table settings & centrepieces','Themed decor concepts','Lighting & ambiance']},
 {title:'Bridal & lifestyle',image:imagery.bridal,description:'Thoughtful preparation and styling so you can look and feel your best.',items:['Bridal makeup','Wedding dresses & outfits','Bride & groom preparation','Wedding car hire','Photography']},
 {title:'Beyond weddings',image:imagery.lounge,description:'Personal and professional occasions brought to life with creativity and care.',items:['Birthdays & family celebrations','Corporate events','MC services','Director of programs']},
];
export const gallery = [
 {title:'Champagne reception',category:'Decor',image:imagery.ballroom},
 {title:'The bridal look',category:'Bridal',image:imagery.bridal},
 {title:'The reception table',category:'Decor',image:imagery.table},
 {title:'An intimate ceremony',category:'Weddings',image:imagery.ceremony},
 {title:'Bridal finishing touches',category:'Bridal',image:imagery.makeup},
 {title:'A grand arrival',category:'Weddings',image:imagery.car},
 {title:'A welcoming lounge',category:'Decor',image:imagery.lounge},
 {title:'The dress details',category:'Bridal',image:imagery.clothes},
 {title:'The walk down the aisle',category:'Weddings',image:imagery.aisle},
];
export const packages = [
 {name:'The Signature',sub:'Essential elegance',items:['Event planning & coordination','Venue sourcing support','Standard decor & styling','Vendor coordination','Day-of event management']},
 {name:'The Luxe',sub:'Elevated experience',items:['Full planning & coordination','Premium decor & styling','Vendor management','Guest experience planning','Day-of event management with personal touches'],featured:true},
 {name:'The Royal',sub:'The ultimate experience',items:['Full planning & design','Luxury decor & styling','Premium vendor access','Guest management','Entertainment & MC','Day-of event management','VIP experience']},
];
export function whatsapp(message='Hello Kabod Stylez! I would like to discuss an upcoming event.'){
 return 'https://wa.me/'+business.whatsapp+'?text='+encodeURIComponent(message);
}
