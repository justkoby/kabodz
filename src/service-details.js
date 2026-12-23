import {imagery} from './data.js';
import {real} from './portfolio.js';
export const serviceDetails = [
{
 slug:'wedding-planning', title:'Wedding Planning & Coordination', image:real.couple, short:'From the first inspiration to the last dance, we bring your wedding vision to life.',
 intro:"We offer comprehensive wedding planning services, taking couples through every stage of their wedding journey, from the initial concept to the final celebration. Our approach is centred on understanding each couple's vision and transforming it into a beautifully structured, thoughtfully executed and memorable occasion.",
 groups:[{heading:'Our wedding planning services include',items:[
 ['Concept Development',"Understanding the couple's preferences, expectations, personalities and desired wedding experience."],
 ['Mood Board Creation','Developing visual inspiration boards that communicate the proposed colour palette, décor direction, floral arrangements, styling and overall wedding aesthetic.'],
 ['Wedding Blueprint','Creating a detailed wedding plan outlining the event concept, structure, requirements, responsibilities, timelines and execution strategy.'],
 ['Budget Planning','Developing and managing a wedding budget, allocating resources and helping clients make informed financial decisions.'],
 ['Venue Sourcing',"Identifying, researching and recommending suitable venues based on guest capacity, accessibility, location, budget and the couple's preferred atmosphere."],
 ['Vendor Sourcing & Management','Identifying, recommending, negotiating with and coordinating professional vendors, including caterers, decorators, photographers, videographers, makeup artists, entertainers and other service providers.'],
 ['Venue Visits & Assessments','Conducting site visits to assess suitability, measurements, layouts, facilities, logistics and setup requirements.'],
 ['Guest Management','Assisting with guest lists, seating arrangements, invitations, RSVP tracking and guest experience planning.'],
 ['Wedding Timeline Development','Preparing comprehensive schedules covering pre-wedding activities, ceremony proceedings, reception activities and vendor arrival times.'],
 ['Logistics & Coordination','Managing transportation arrangements, accommodation requirements, vendor movements, deliveries and other operational details.'],
 ['Wedding Rehearsals','Coordinating rehearsals and ensuring the bridal party, family representatives and key participants understand their roles.'],
 ['On-the-Day Coordination','Supervising the execution of the wedding, coordinating vendors, managing timelines and addressing unforeseen challenges.']
 ]}],
 closing:'Our goal is to give couples the freedom to enjoy their special day while we take responsibility for the planning, structure and coordination behind the scenes.'
},
{
 slug:'event-management', title:'Event Management', image:{...real.eventDay,video:'portfolio/event-management.mp4'}, short:'Professional organisation and seamless execution for celebrations of every scale.',
 intro:'Our event management service focuses on the professional organisation, administration and execution of events. We take responsibility for ensuring that every component comes together seamlessly, allowing clients to concentrate on their guests and the purpose of the occasion.',
 groups:[{heading:'Our event management services include', items:[
 'Initial client consultation and event requirements assessment.',
 'Event concept development and planning structure.',
 'Preparation of event proposals, budgets and operational plans.',
 'Venue identification, booking and site inspections.',
 'Vendor identification, engagement and coordination.',
 'Development of event programmes and operational schedules.',
 'Management of event logistics, equipment and transportation.',
 'Coordination of event setup, installations and technical requirements.',
 'Supervision of décor, catering, sound, lighting and other service providers.',
 'Guest registration, reception and seating coordination.',
 'Management of event flow and programme transitions.',
 'On-site event supervision and troubleshooting.',
 'Post-event supervision, breakdown and vendor close-out.'
 ]}],
 closing:'From intimate gatherings to large-scale celebrations, we ensure that every event is professionally managed, well-structured and executed with attention to detail.'
},
{
 slug:'reception-styling', title:'Reception Styling & Décor', image:real.reception, short:'Beautifully considered spaces, floral details and an atmosphere that feels like you.',
 intro:"At KABOD STYLEZ, we believe that the visual presentation of an event contributes significantly to the experience it creates. Our styling and décor service transforms ordinary venues into beautiful, immersive spaces that reflect the client's vision, theme and personality.",
 second:'We approach every design with creativity, attention to detail and a commitment to achieving a cohesive aesthetic.',
 groups:[{heading:'Our styling and décor services include',items:[
 ['Creative Concept Development','Establishing the overall visual direction and design identity of the event.'],
 ['Mood Boards & Design Presentations','Developing visual references to communicate proposed styling, colour combinations, textures, flowers and decorative elements.'],
 ['Colour Palette Selection',"Creating harmonious colour combinations that complement the event's theme and atmosphere."],
 ['Venue Transformation','Planning the visual arrangement and decorative treatment of the event space.'],
 ['Stage & Backdrop Design','Designing statement stages, focal backdrops, floral installations and customised decorative features.'],
 ['Table Styling','Designing elegant table arrangements, including centrepieces, table linen, charger plates, cutlery, glassware and finishing details.'],
 ['Floral Arrangements','Incorporating fresh or artificial floral elements into the overall design.'],
 ['Entrance & Walkway Styling','Creating beautiful entrances, guest walkways, aisle arrangements and statement installations.'],
 ['Lighting & Ambience','Incorporating decorative lighting, candles, chandeliers and other lighting elements to enhance the atmosphere.'],
 ['Décor Installation & Dismantling','Overseeing the installation, final presentation and removal of decorative elements.']
 ]}],
 closing:'Whether the desired aesthetic is modern luxury, timeless elegance, romantic, contemporary or traditional, we create environments that leave lasting impressions.'
},
{
 slug:'family-celebrations', title:'Birthdays & Family Celebrations', image:{direct:true,src:'portfolio/family-celebrations.png',alt:'Couple cutting a birthday cake at a family celebration',position:'center 35%'}, short:"Meaningful celebrations for life's most precious milestones.",
 intro:"We specialise in creating beautiful and memorable experiences for life's most meaningful milestones. From intimate birthday dinners to grand celebrations, anniversaries, baby showers, bridal showers, engagement parties and family gatherings, we bring creativity and organisation to every occasion.",
 groups:[{heading:'Our services include',items:[
 'Event concept development and theme selection.',
 'Personalised mood boards and styling proposals.',
 'Venue sourcing and booking assistance.',
 'Budget development and event planning.',
 'Décor, floral arrangements and venue styling.',
 'Cake table and dessert station styling.',
 'Catering and refreshments coordination.',
 'Entertainment, music and programme planning.',
 'Photography and videography coordination.',
 'Guest invitations, RSVP management and seating arrangements.',
 'Vendor sourcing and coordination.',
 'Event-day management and supervision.'
 ]}],
 closing:"We understand that every celebration is personal. Our approach is therefore tailored to the occasion, ensuring that every detail reflects the host's preferences and creates a memorable experience for everyone in attendance."
},
{
 slug:'corporate-events',title:'Corporate Events', image:real.outdoor, short:'Thoughtful, professionally executed events reflecting your organisation and objectives.',
 intro:'We provide professional event planning and management solutions for businesses, organisations, institutions and corporate clients. Our services are designed to support organisations in delivering well-organised, visually impressive and professionally executed events that communicate their brand identity and objectives.',
 groups:[{heading:'Our corporate event services include',items:[
 'Corporate event concept development and strategic planning.',
 'Conference, workshop and seminar planning.',
 'Product launches and brand activation events.',
 'Award ceremonies and recognition events.',
 'Annual general meetings and corporate functions.',
 'Executive dinners and networking events.',
 'Venue sourcing, assessment and booking.',
 'Event budgeting and resource allocation.',
 'Corporate branding and event identity coordination.',
 'Stage, backdrop and venue styling.',
 'Audio-visual, sound and lighting coordination.',
 'Registration desks and delegate management.',
 'Speaker, guest and VIP coordination.',
 'Programme development and event scheduling.',
 'Catering and hospitality arrangements.',
 'Technical and logistical coordination.',
 'On-site event management and supervision.'
 ]}],
 closing:'We recognise the importance of professionalism, punctuality, presentation and seamless execution in corporate environments. Our team works to ensure that every event reflects positively on the organisation and achieves its intended purpose.'
},
{
 slug:'mc-programmes',title:'MC & Director of Programmes', image:{direct:true,src:'portfolio/mc-programmes.png',alt:'MC and celebration hosting at a wedding',position:'center 25%'}, short:'Professional hosting, programme direction and effortless transitions.',
 intro:'A well-executed event requires more than beautiful décor and proper organisation. It also requires effective communication, audience engagement and a professionally managed programme.',
 second:'Through our MC and Director of Programmes services, we provide the structure, energy and direction needed to keep events engaging, organised and flowing according to schedule.',
 groups:[
 {heading:'MC services include',items:[
 'Professional hosting and presentation.',
 'Welcoming guests and introducing the purpose of the event.',
 'Introducing speakers, performers and special guests.',
 'Audience engagement and interaction.',
 'Managing transitions between programme segments.',
 'Maintaining the appropriate atmosphere and tone.',
 'Making announcements and communicating important information.',
 'Managing unexpected programme changes professionally.'
 ]},
 {heading:'Director of Programmes services include',items:[
 'Developing and structuring the event programme.',
 'Preparing detailed running orders and programme schedules.',
 'Coordinating speakers, performers and programme participants.',
 'Managing stage entries, exits and transitions.',
 'Briefing the MC, technical team and relevant participants.',
 'Monitoring programme timing and ensuring adherence to schedules.',
 'Coordinating entertainment, speeches, presentations and special activities.',
 'Liaising with event management and technical teams.',
 'Managing programme adjustments and ensuring continuity.'
 ]}
 ],
 closing:'Our objective is to ensure that every event has a clear direction, a well-managed programme and an engaging experience from commencement to conclusion.'
},
{
 slug:'engagement-services',title:'Engagement Services', image:{direct:true,src:'portfolio/engagement-main.png',alt:'Elegant engagement celebration moment',position:'center 30%'}, secondaryImage:{direct:true,src:'portfolio/engagement-secondary.jpeg',alt:'Engagement celebration styling by Kabod Stylez',position:'center 35%'}, short:'Intimate proposals, traditional engagements and celebration styling crafted around your story.',
 intro:'An engagement is more than a formal announcement of love; it is the beautiful beginning of two families coming together to celebrate a lifetime commitment. At KABOD STYLEZ, we are committed to making this special milestone elegant, seamless and memorable.',
 second:'Our Engagement Planning Package is thoughtfully designed to take the pressure off the couple and their families while ensuring that every detail is professionally planned, coordinated and beautifully executed.',
 groups:[{heading:'Our engagement services include',items:[
 ['Proposal & Engagement Concept','Developing personalised concepts, themes and mood boards that reflect your relationship and story.'],
 ['Traditional & Modern Engagement Planning','Coordinating family traditions, protocols, timelines and modern celebration touches seamlessly.'],
 ['Venue Sourcing & Transformation','Selecting and styling intimate or grand spaces with floral backdrops, lighting and elegant tablescapes.'],
 ['Décor, Florals & Signage','Curating statement backdrops, candlelit settings, custom monograms and floral installations.'],
 ['Vendor & Entertainment Coordination','Managing catering, photography, videography, music and hosting so every moment flows effortlessly.'],
 ['Guest Hospitality & On-the-Day Management','Overseeing arrivals, seating, programme flow and full on-site coordination from start to finish.']
 ]}],
 closing:'Whether you envision a quiet, romantic setting or a vibrant celebration with family and friends, we bring elegance, structure and heart to your engagement.'
},
{
 slug:'bridal-beauty',title:'Bridal & Beauty', image:{direct:true,src:'hero/DSCF0114.jpg.webp',alt:'Bridal styling and beauty by Kabod Stylez',position:'center 25%'}, short:'Bridal makeup, styling and the finishing touches for your special day.',
 intro:'Look beautiful. Feel confident. Be you. Explore bridal makeup, wedding outfits and preparation services for your wedding journey.',
 groups:[{heading:'Bridal & lifestyle services',items:['Bridal makeup','Wedding dresses & outfits','Bride and groom preparation','Wedding car hire','Photography','Personalised wedding experiences']}],
 closing:'Contact us to discuss your preferred look and the bridal services you need.'
}
];
export const commitment = [
 'KABOD STYLEZ is a premium one-stop shop for weddings, events and lifestyle experiences in Lusaka. We plan, style and run celebrations with elegant design and seamless execution.',
 'Our vision is to be the leading events and lifestyle brand known for excellence, creativity and exceptional client experiences.',
 'Our mission is to bring your dream events to life with professionalism, attention to detail and a touch of luxury.'
];
