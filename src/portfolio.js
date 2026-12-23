const assetPath=(path)=>globalThis.__KABOD_ASSETS__?.[path]||path;
export const photo=(file,alt,position='center')=>({direct:true,src:assetPath('portfolio/'+file),alt,position});
export const real={
 couple:photo('couple.jpeg','Couple in elegant wedding attire','center 47%'),
 reception:photo('reception.jpeg','White floral reception stage and gold monogram dance floor','center 55%'),
 bridal:photo('bridal-preparation.jpg','Bride in a white gown','center 30%'),
 brideArrival:photo('bridal-arrival.jpg','Bride seated inside a vehicle','center 36%'),
 table:photo('table-details.jpg','Styled wedding table with floral centrepiece','center 50%'),
 decor:photo('decor-installation.jpg','Team preparing a floral installation','center 52%'),
 receptionTour:photo('reception-tour.jpg','Reception hall with dressed tables','center 52%'),
 arrivals:photo('guest-arrivals.jpg','Reception venue ready for arrivals','center 54%'),
 vendors:photo('vendor-meeting.jpg','Vendor team meeting before the event','center 50%'),
 walkthrough:photo('on-site-walkthrough.jpg','Kabod Stylez team member at a reception venue','center 32%'),
 aboutPortrait:photo('about-portrait.jpg','Kabod Stylez team member in a teal dress','center 22%'),
 outdoor:photo('outdoor-coordination.jpg','Outdoor venue coordination','center 43%'),
 eventDay:photo('event-day.jpg','On-site event coordination','center 40%')
};
const clip=(title,category,id,poster,description)=>({title,category,video:assetPath('portfolio/'+id+'.mp4'),image:poster,description});
export const portfolio=[
 {title:'A celebration of togetherness',category:'Weddings',image:real.couple,description:'A portrait capturing the elegance of a couple’s celebration.'},
 clip('Engagement celebration','Weddings','engagement-services',photo('engagement-secondary.jpeg','Engagement celebration styled by Kabod Stylez','center 35%'),'Highlights from a joyful engagement celebration.'),
 {title:'An ivory and gold reception',category:'Décor',image:real.reception,description:'Floral installations, white draping and a personalised dance floor.'},
 clip('A reception in detail','Décor','reception-tour',real.receptionTour,'A closer look at the finished venue.'),
 clip('Bridal preparations','Weddings','bridal-preparation',real.bridal,'The finishing touches before the celebration.'),
 clip('The art of table styling','Décor','table-details',real.table,'Elegant table settings and floral details.'),
 clip('On-the-day coordination','Behind the scenes','event-day',real.eventDay,'A short glimpse of on-site event management.'),
 clip('Preparing the venue','Behind the scenes','decor-installation',real.decor,'Behind the scenes during floral setup.'),
 clip('Vendor briefing','Behind the scenes','vendor-meeting',real.vendors,'Meeting with the team to align expectations.'),
 clip('The bridal arrival','Weddings','bridal-arrival',real.brideArrival,'A memorable moment on the wedding journey.'),
 clip('Managing arrivals','Behind the scenes','guest-arrivals',real.arrivals,'Getting the space ready for guests.'),
 clip('On-site walkthrough','Behind the scenes','on-site-walkthrough',real.walkthrough,'A closer look at the planning team in action.'),
 clip('Outdoor event coordination','Behind the scenes','outdoor-coordination',real.outdoor,'Working on-site at an outdoor venue.'),
];
export const testimonials=[
 {title:'Feedback from the couple',video:assetPath('portfolio/couple-feedback.mp4'),image:photo('couple-feedback.jpg','Couple speaking after their event','center 40%')},
 {title:'A guest’s experience',video:assetPath('portfolio/guest-feedback.mp4'),image:photo('guest-feedback.jpg','Guest sharing feedback after the event','center 35%')}
];
