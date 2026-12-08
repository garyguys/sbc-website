// =============================================================================
// Seniors Professional Network — member roster
// -----------------------------------------------------------------------------
// Last reconciled: September 2026, against the "SPN Member Profile - Public
// Directory" form responses and the SPN main roster spreadsheet.
// Roster changes December 2026, from the Sept-Nov meeting minutes and the
// member mailing list: Keri Severinski (Bria) and Vanessa King (Alternatives)
// removed; Hipolito Reyes, Rani Sidhu, Kelsey Geertsma, Alisa Kozyreva,
// Bridget McLachlan, Michelle Bennett, Zahra Abdulla and Harpreet Kang added with contact details only, pending their profile answers.
//
// EVERYTHING IN THIS FILE IS PUBLIC. Only put here what a member has agreed
// to publish. Internal notes, personal mobiles and home addresses stay out.
//
// FIELD NOTES (all optional except slug, name, company, email, category)
//   slug          URL segment for /directory/:slug — unique and stable. Changing
//                 a slug breaks any link already shared.
//   credentials   Post-nominals shown after the name, e.g. "CPCA, CDCP".
//   title         Job title or role.
//   company       Business or organization as it should appear publicly.
//   franchiseOf   Parent brand, when the listing is an independent franchise.
//   location      Short place name for the directory card pin, e.g. "Langley".
//                 Use for residences, clinics and anyone tied to one place.
//   areasServed   Communities covered, for the profile page.
//   tagline       One line, in the member's words.
//   blurb         Bio, one or two paragraphs. Shown under "About".
//   description   Business description, shown under "About the business".
//   services      Short phrases. Also power directory search.
//   idealClients  Who they are best placed to help.
//   gettingStarted How a new client begins working with them.
//   freeConsultation  true / false / undefined (not asked).
//   payment       Funding and payment types accepted.
//   accreditations Licences, memberships, accreditations.
//   hours         Free text.
//   languages     Languages served.
//   years         Years working with seniors, as the member phrased it.
//   established   Year the business was founded.
//   booking       Booking, intake or contact page URL.
//   bookingLabel  Text for the booking button. Default "Book or enquire".
//   social        { linkedin, facebook, instagram } URLs or handles.
//   address       Street address of the main location, shown on the profile.
//   locations     For members who look after more than one site: an array of
//                 { name, address, phone?, website? }, listed on the profile.
//   photo         Path under /public for a headshot (square, 600x600 JPEG).
//                 Cards and profiles fall back to initials when absent.
//   logo          Path under /public/members/logos for the business logo, or a
//                 list of paths when the member represents more than one brand
//                 (PNG, transparent or white background), shown on the profile.
//   business      Key of a shared record in ./businesses.js, for members who
//                 work for the same business. The business fields are filled
//                 in from there; anything set here on the person wins.
//
// ⚠️ OPEN ITEMS — search for "TODO"
//   1. Phone numbers only appear when the member supplied them on the public
//      form or the business publishes them on its own website. Roster-only
//      numbers were removed before launch (Sept 2026); add them back as
//      members confirm.
//   2. Members without a form response only have basic contact details.
// =============================================================================

export const CATEGORIES = [
    'Senior Living & Care',
    'Health & Wellness',
    'Moving & Transitions',
    'Food Services',
    'Financial Services',
    'Real Estate',
    'Legal Services',
    'Travel & Leisure',
    'End-of-Life Services',
    'Community Organizations',
];

/** Lucide icon name for each category, used on the industry grid. */
export const CATEGORY_ICONS = {
    'Senior Living & Care': 'Building2',
    'Health & Wellness': 'HeartPulse',
    'Moving & Transitions': 'Truck',
    'Food Services': 'Utensils',
    'Financial Services': 'PiggyBank',
    'Real Estate': 'House',
    'Legal Services': 'Scale',
    'Travel & Leisure': 'Plane',
    'End-of-Life Services': 'Flower2',
    'Community Organizations': 'Users',
};

const LOWER_MAINLAND = [
    'Vancouver',
    'North Shore (North and West Vancouver)',
    'Burnaby and New Westminster',
    'Tri-Cities (Coquitlam, Port Coquitlam, Port Moody)',
    'Richmond',
    'Surrey and White Rock',
    'Delta, Ladner and Tsawwassen',
    'Langley',
    'Maple Ridge and Pitt Meadows',
];

const FRASER_VALLEY = ['Abbotsford and Mission', 'Chilliwack', 'Agassiz and Hope'];

export const members = [
    // ========================= Senior Living & Care =========================
    {
        slug: 'tina-coco',
        name: 'Tina Coco',
        title: 'Sales Advisor',
        company: 'Aspira Pacifica Retirement Community',
        email: 'tina.coco@siennaliving.ca',
        phone: '236-833-1680',
        website: 'https://www.aspiralife.ca/our-locations/british-columbia/surrey/aspira-pacifica-retirement-living/',
        category: 'Senior Living & Care',
        location: 'South Surrey',
        address: '2525 King George Blvd, Surrey, BC V4P 0C8',
        tagline: 'Independent living with assisted living services.',
        blurb:
            'Tina Coco is a dedicated Sales Advisor with four years of experience in retirement living and more than 20 years in the hospitality industry. Her career has been built around creating meaningful connections, providing exceptional service, and making people feel genuinely welcomed and cared for.\n\nTina understands that choosing a retirement community is much more than a financial decision: it is choosing a place to call home. She takes the time to listen to each individual’s needs, lifestyle and goals, helping seniors and their families navigate this important transition with confidence and peace of mind.',
        description:
            'At Sienna Senior Living, happiness doesn’t just happen. It’s what we do, who we are, and what we get back from it. It’s found in the little things we do every day: contentment, satisfaction, pride, the kind of happiness that comes from feeling safe, from achieving a goal, from making play, and from the friendships made in living rooms and kitchens. Cultivating happiness in daily life is our purpose, and it supports our vision to become Canada’s most trusted and most loved senior living provider.',
        services: [
            'Daily three-course lunch and dinner',
            'Afternoon snacks',
            '24-hour emergency response system',
            'Weekly light housekeeping and flat linen laundry',
            'All in-suite utilities, telephone, cable and internet',
            'Mini bus transportation for planned excursions',
            'Private chauffeured town car',
            'Concierge service',
            'A robust activity calendar',
            'Two safety checks per day',
            'Two full-time nurses on staff',
        ],
        idealClients:
            'Families in South Surrey, White Rock and the surrounding Lower Mainland whose aging parent is struggling to live safely and independently at home and may need assisted living within the next three to six months. Often adult children seeking a trusted, supportive community where their parent can keep their independence while receiving the right level of care.',
        gettingStarted: 'Call directly to make an appointment for a tour of Pacifica, with a complimentary lunch or dinner.',
        freeConsultation: true,
        payment: ['Private pay'],
        hours: '24 hours',
        languages: ['English'],
        years: '2 to 5 years',
        established: 2009,
        areasServed: [...LOWER_MAINLAND, ...FRASER_VALLEY, 'Sea to Sky', 'Sunshine Coast', 'Vancouver Island', 'Province wide'],
        photo: '/members/tina-coco.jpg',
        logo: '/members/logos/aspira-pacifica.png',
    },
    {
        slug: 'samantha-sigurdson',
        name: 'Samantha Sigurdson',
        credentials: 'CDCP',
        title: 'Lifestyle Consultant',
        company: 'Venvi Renaissance Langley',
        email: 'samantha.sigurdson@cogirseniorliving.ca',
        phone: '604-539-0571',
        website: 'https://venvirenaissancelangley.ca',
        category: 'Senior Living & Care',
        location: 'Langley',
        address: '6676 203 Street, Langley, BC V2Y 2Z1',
        tagline: 'Independent living with assisted living services available.',
        blurb:
            'Samantha Sigurdson has dedicated the past 10 years to working in retirement communities. Starting her career as a server, she has gained experience in reception, recreation, and now sales. Her journey through these roles has given her a well-rounded understanding of senior living and the different levels of care and support available.\n\nSamantha believes every senior and family deserves to find the right fit for their needs. She enjoys building meaningful relationships, sharing her knowledge, and helping families navigate their options with confidence. Her goal is to be a trusted resource and connect people with the right services and community, even when that may be outside her own.',
        description:
            'Venvi Renaissance Langley is a welcoming retirement community where seniors can enjoy an active, independent lifestyle in a warm and supportive environment. Located in the heart of Langley, the community offers comfortable suites, delicious dining, engaging activities, social opportunities, and amenities designed to make everyday life easier and more enjoyable.\n\nRetirement is about living life to the fullest. Residents can stay active, build friendships, explore new interests, enjoy outings, and take part in a vibrant calendar of events. Should additional support be needed, assisted living services are available on site, providing added peace of mind for residents and their families. A dedicated team is committed to creating a community where residents feel valued, connected, and at home.',
        services: [
            'Three-course lunch and dinner, continental breakfast',
            'Weekly housekeeping',
            'Weekly laundering of bedding and linens',
            'Active living programs',
            'All in-suite utilities, cable, internet and telephone',
            'Wearable safety monitor with 24-hour emergency response',
            'Exclusive bus outings',
            'Twice-daily wellness checks',
            'Access to all amenity spaces',
            'Concierge services',
            'Professional on-site management',
            'Assisted living services available on site',
        ],
        idealClients:
            'Seniors and their families in Langley and the surrounding Lower Mainland who are ready to embrace a vibrant, connected retirement lifestyle: a welcoming community with social activities, delicious meals, daily support, and the freedom to remain independent, with assisted living services available on site if needs change.',
        gettingStarted: 'Reach out by phone or email to learn more and arrange a personalized tour of Renaissance Langley.',
        freeConsultation: true,
        payment: ['Private pay'],
        hours: '24 hours',
        languages: ['English'],
        years: '6 to 10 years',
        established: 2004,
        areasServed: ['Langley'],
        social: { facebook: 'https://www.facebook.com/VenviRenaissanceLangley/' },
        logo: '/members/logos/venvi-renaissance-langley.png',
    },
    {
        slug: 'tarn-rai',
        name: 'Tarn Rai',
        company: 'Rosemary Heights Seniors Village',
        email: 'trai@retirementconcepts.com',
        phone: '778-938-1342',
        website: 'https://www.retirementconcepts.com/community/rosemary-heights-seniors-village/',
        category: 'Senior Living & Care',
        location: 'Surrey',
        address: '15240 34th Avenue, Surrey, BC V3Z 2J9',
        description: 'A continuum-of-care community in South Surrey where seniors can age in place. Couples can stay together on site even when their care needs differ.',
        services: ['Independent living', 'Assisted living', 'Complex care'],
    },
    {
        slug: 'michael-amirani',
        name: 'Michael Amirani',
        title: 'Community Relations Manager',
        company: 'Langley Seniors Village',
        email: 'michaelamirani@retirementconcepts.com',
        phone: '604-307-9066',
        website: 'https://www.retirementconcepts.com/community/langley-seniors-village/',
        category: 'Senior Living & Care',
        location: 'Langley',
        address: '20363 65th Avenue, Langley, BC V2Y 3E3',
        description: 'Independent living and assisted living residence in the Willoughby area of Langley. Michael also looks after Guildford Seniors Village in Surrey and Dufferin Care Centre in Coquitlam.',
        services: ['Independent living', 'Assisted living'],
    },
    {
        slug: 'shally-prasad',
        name: 'Shally Prasad',
        title: 'Sales and Community Relations Manager',
        company: 'Bolivar Creek Retirement Residence',
        email: 'shally.prasad@ppsl.com',
        phone: '604-336-9798',
        website: 'https://bolivarcreek.ca',
        booking: 'https://bolivarcreek.ca/book-a-tour',
        category: 'Senior Living & Care',
        location: 'North Surrey',
        address: '10928 132nd Street, Surrey, BC V3T 0R3',
        tagline: 'A welcoming independent living community where seniors can age in place.',
        blurb:
            'Shally Prasad has worked with seniors for over three years. After leaving accounting, she began her career in retirement living as a contract office manager. She now works in independent living and is passionate about helping seniors maintain their independence and quality of life. Her personal experience supporting her father, who lives with dementia, has deepened her compassion and understanding of seniors and their families. Through her work and involvement with the Seniors Professional Network, Shally continues to build meaningful connections and find ways to improve the lives of older adults.',
        description:
            'Bolivar Creek Retirement Residence is a welcoming, newer independent living community in North Surrey, designed for seniors who value their independence while enjoying the comfort, connection and convenience of community living. Residents enjoy thoughtfully designed suites, daily dining, bi-weekly housekeeping, social and recreational activities, fitness opportunities and 24/7 on-site support.\n\nWhat makes Bolivar Creek unique is its ability to support seniors as their needs change. Residents have access to private home support services that can provide additional assistance and help them age in place. The community also features a new on-site pharmacy, with an on-site medical clinic planned.',
        services: [
            'Independent living for seniors 55+',
            'Daily meals',
            'Weekly housekeeping',
            '24/7 on-site staff',
            'Two daily wellness checks',
            'Social and recreational activities',
            'Fitness and wellness programs',
            'Utilities, Wi-Fi and basic cable',
            'Storage lockers and parking',
            'Private home support services',
            'On-site pharmacy',
        ],
        idealClients:
            'Seniors 55+ in Surrey and surrounding communities who are independent and looking to downsize into a safe, social, maintenance-free lifestyle, and families helping a parent find a comfortable long-term home where they can age in place.',
        gettingStarted:
            'Contact Bolivar Creek by phone or email to learn more and arrange a personalized tour. We’ll answer questions, discuss available suites and services, and help guide you through the next steps at your own pace.',
        freeConsultation: true,
        payment: ['Private pay'],
        accreditations: ['Independent living community for adults 55+'],
        hours: 'Monday to Friday, 9:00 a.m. to 4:30 p.m., or by appointment outside these hours.',
        languages: ['English', 'Hindi'],
        years: '2 to 5 years',
        established: 2018,
        areasServed: LOWER_MAINLAND,
        social: { facebook: 'https://www.facebook.com/profile.php?id=61573587983375' },
        bookingLabel: 'Book a tour',
    },
    {
        // Form response 2026-09-16
        slug: 'natasha-stott',
        name: 'Natasha Stott',
        title: 'Sales Manager',
        company: 'Pacific Carlton & Sunnyside Manor',
        photo: '/members/natasha-stott.jpg',
        logo: ['/members/logos/pacific-carlton.png', '/members/logos/sunnyside-manor.png'],
        email: 'sales@pacificcarlton.com',
        phone: '604-838-5442',
        website: 'https://pacificcarlton.com',
        booking: 'https://pacificcarlton.com/book-a-tour/',
        bookingLabel: 'Book a tour',
        category: 'Senior Living & Care',
        location: 'South Surrey',
        tagline: 'All-inclusive independent living in the heart of South Surrey.',
        blurb:
            'Natasha is passionate about helping seniors and their families navigate one of life’s most significant transitions. Known for her caring and empathetic approach, she takes the time to listen, answer questions, and ensure each person feels informed and supported throughout the process.\n\nShe understands that moving to a senior living community is more than a change of address. It is a lifestyle transition that involves many emotional and practical considerations. From exploring options to downsizing and navigating the transition, Natasha provides guidance, reassurance, and support every step of the way, helping families feel confident and excited about the next chapter in their lives.',
        description:
            'Both Sunnyside Manor and Pacific Carlton are ideally situated on quiet residential streets in the heart of South Surrey, just minutes from shopping, services, restaurants, and everyday amenities. The all-inclusive independent living communities offer a range of thoughtfully designed suites, from cozy studios to spacious two-bedroom units with full kitchens, in-suite laundry, and two bathrooms.\n\nAs a Canadian-owned, locally operated non-profit organization, the communities are dedicated to providing seniors with the very best in independent living. Residents enjoy a warm and welcoming community, exceptional services and amenities, and the peace of mind that comes with a comfortable, maintenance-free lifestyle. The goal is to help every resident feel at home while embracing an active, independent, and fulfilling next chapter in life.',
        services: ['All-inclusive independent living', 'Studio to two-bedroom suites with full kitchens and in-suite laundry', 'Canadian-owned, locally operated non-profit'],
        payment: ['Private pay'],
        languages: ['English'],
        years: '6 to 10 years',
        areasServed: ['Surrey and White Rock'],
        social: { facebook: 'https://www.facebook.com/PacificCarlton/' },
        locations: [
            { name: 'Pacific Carlton', address: '15366 17th Avenue, Surrey, BC V4A 1T9', phone: '604-531-1160', website: 'https://www.pacificcarlton.com' },
            { name: 'Sunnyside Manor', address: '15340 17th Avenue, Surrey, BC V4A 1T9', phone: '604-531-7470', website: 'https://sunnysidemanor.com' },
        ],
    },
    {
        slug: 'cassandra-stephens',
        name: 'Cassandra Stephens',
        company: 'Chartwell Langley Gardens',
        email: 'castephens@chartwell.com',
        phone: '604-676-3098', // published on chartwell.com
        website: 'https://chartwell.com/bc/langley/langley-gardens',
        category: 'Senior Living & Care',
        location: 'Langley',
        address: '8888 202nd Street, Langley, BC V1M 4A7',
        description: 'A Langley retirement residence offering independent living and assisted living through to memory living and long-term care, so support can grow as needs change.',
        services: ['Independent living', 'Assisted living', 'Memory living', 'Long-term care'],
    },
    {
        // Added December 2026 from the member list; community confirmed by
        // Garrett. Profile answers pending.
        slug: 'bridget-mclachlan',
        name: 'Bridget McLachlan',
        company: 'Chartwell Crescent Gardens',
        email: 'bmclachlan@chartwell.com',
        website: 'https://chartwell.com',
        category: 'Senior Living & Care',
        location: 'South Surrey',
    },
    {
        // First attended November 2026. Form response and headshot 2026-12-08.
        slug: 'alisa-kozyreva',
        name: 'Alisa Kozyreva',
        title: 'Sales Advisor',
        company: 'Aspira Peninsula Retirement Living',
        email: 'alisa.kozyreva@siennaliving.ca',
        phone: '236-333-5149',
        website: 'https://aspiralife.ca/communities/aspira-peninsula-retirement-living/',
        category: 'Senior Living & Care',
        location: 'South Surrey',
        address: '2088 152nd Street, Surrey, BC V4A 9Z4',
        tagline: 'Helping seniors and families find the right fit in retirement living.',
        blurb:
            'Alisa is a Sales Advisor at Aspira Peninsula Retirement Living. Her background spans hotels, moving services, property management and operations management at an independent living community, so she brings a practical understanding of what it takes to make a new place feel like home. In her current role, she helps seniors and their families explore their options and plan their next chapter with confidence.\n\nAlisa enjoys working with seniors because she values their stories and the trust built through personal connections. Her approach is warm, honest and focused on helping each person feel heard, supported and at ease throughout the move.',
        services: [
            'Retirement living consultations',
            'Community and suite tours',
            'Guidance on suite options and pricing',
            'Support with applications and lease paperwork',
            'Wellness assessments for optional care services',
            'Move-in planning with residents, families and the community team',
        ],
        idealClients:
            'Seniors looking for independent living with optional support, and adult children helping a parent move closer to family. Often they are finding home upkeep, cooking or living alone harder, and want a welcoming community, practical guidance and a clear plan for their next move.',
        gettingStarted:
            'Call or email Alisa to discuss your needs, preferred timing and budget. From there, book a personal tour of Peninsula Retirement Living, explore the available suites and enjoy a complimentary lunch to get a feel for the community.',
        freeConsultation: true,
        payment: ['Private pay', 'Government programs or grants'],
        hours: 'Monday to Friday, 9:00 a.m. to 5:00 p.m.',
        languages: ['English', 'Russian', 'Ukrainian'],
        years: '6 to 10 years',
        areasServed: ['Surrey and White Rock'],
        photo: '/members/alisa-kozyreva.jpg',
    },
    {
        // Added December 2026. Joined September 2026 for Suncrest. Title and
        // phone from her email signature; email is Suncrest's general address.
        slug: 'michelle-bennett',
        name: 'Michelle Bennett',
        title: 'Community Relations & Sales Advisor',
        company: 'Suncrest Retirement Community',
        email: 'suncrestbc@telus.net',
        phone: '604-240-8160',
        category: 'Senior Living & Care',
        location: 'Surrey',
    },

    // ========================== Health & Wellness ===========================
    {
        slug: 'karen-tyrell',
        name: 'Karen Tyrell',
        credentials: 'CPCA, CDCP',
        title: 'Dementia Consultant & Educator',
        company: 'Personalized Dementia Solutions Inc.',
        email: 'info@DementiaSolutions.ca',
        phone: '1-888-502-1321',
        website: 'https://www.dementiasolutions.ca',
        booking: 'https://dementiasolutions.ca/contact-4/',
        category: 'Health & Wellness',
        tagline: 'Because no family should have to navigate dementia alone.',
        blurb:
            'Karen Tyrell, CPCA, CDCP, is a Dementia Consultant, Educator, Advocate and Speaker with over 30 years of experience in seniors’ care. She is the founder and CEO of Personalized Dementia Solutions Inc., which provides practical education, compassionate guidance and personalized support that empowers families and care teams to confidently navigate every stage of the dementia journey.\n\nKaren is the author of Cracking the Dementia Code: Creative Solutions to Cope with Changed Behaviours, a book that reflects her dedication to innovative, non-drug approaches for understanding and addressing behaviour changes in those living with symptoms of dementia.',
        description:
            'Dementia Solutions provides personalized guidance, education and support to individuals and families navigating dementia. It helps families understand dementia, respond to changing needs and make informed decisions throughout the journey, from early concerns and diagnosis to ongoing care and support.\n\nRather than one-size-fits-all advice, it takes time to understand each family’s unique situation, challenges and goals, providing clear, compassionate strategies they can put into practice. By supporting both the person living with dementia and those who care for them, Dementia Solutions helps families feel more prepared, confident and less alone.',
        services: [
            'One-to-one private consulting for families',
            'Online Family Support Membership (group support)',
            'Dementia education',
            'Staff workshops',
            'Community talks',
        ],
        idealClients:
            'Families caring for a loved one with dementia in the early to moderate stages, who are struggling to keep stress levels low and harmony in the home.',
        gettingStarted: 'Book a free 20-minute phone or Zoom call.',
        freeConsultation: true,
        payment: ['Private pay', 'Extended health or insurance'],
        accreditations: ['BC Care Providers Association'],
        hours: 'By appointment',
        languages: ['English'],
        years: 'Over 20 years',
        established: 2009,
        areasServed: [...LOWER_MAINLAND, ...FRASER_VALLEY, 'Sea to Sky', 'Sunshine Coast', 'Vancouver Island', 'Province wide', 'North America'],
        social: {
            linkedin: 'https://www.linkedin.com/in/karen-tyrell/',
            facebook: 'https://www.facebook.com/Personalized.Dementia.Solutions.Inc',
            instagram: 'dementia__help',
        },
        bookingLabel: 'Book a free call',
        photo: '/members/karen-tyrell.jpg',
        logo: '/members/logos/dementia-solutions.png',
    },
    {
        slug: 'diane-hill-doell',
        name: 'Diane Hill Doell',
        credentials: 'LPN, CFCS (US)',
        title: 'Owner/Operator',
        company: 'Advanced Foot Care by Nurses Inc.',
        email: 'diane@advancedfootcarebynurses.ca',
        phone: '604-533-3829',
        website: 'https://www.advancedfootcarebynurses.ca',
        category: 'Health & Wellness',
        location: 'Langley',
        address: '4109 205A Street, Langley, BC',
        tagline: 'Nursing foot care, in clinic or at home.',
        blurb:
            'Podiatric nurse with 23 years’ experience, holding US certification as a Foot Care Specialist. Medical foot care in a nurse-run clinic specializing in diabetic foot care, deformity care, and ingrown and fungal nail care. Certified compression garment fitter. Clinic and in-home appointments available. An income-tax-deductible medical expense; extended coverage may be available.',
        description:
            'Advanced Foot Care by Nurses Inc. is your first stop on the journey to longevity and better health, tailored to the changing foot care needs of today’s active senior. We help identify clinical need and refer on to the appropriate health professional for early intervention.',
        services: [
            'Assessment',
            'Fungal nail care',
            'Ingrown nail care',
            'Callus, corn and deformity care',
            'Compression garment fitting',
            'Offloading, padding and digital moulds',
            'Swift microwave therapy',
            'ToeFX',
        ],
        idealClients: 'Anyone with a foot care concern that cannot be addressed by the salon industry.',
        gettingStarted: 'Self-referral. Call 604-533-3829 or book through the online portal on the website.',
        freeConsultation: false,
        payment: ['Private pay', 'Veterans Affairs Canada'],
        accreditations: [
            'BBB Accredited',
            'Foot Care Nurses Association of BC',
            'Canadian Association of Foot Care Nurses',
            'American Foot Care Nurses Association',
        ],
        hours: 'By appointment',
        languages: ['English'],
        years: 'Over 20 years',
        established: 2013,
        areasServed: ['Surrey and White Rock', 'Langley'],
        social: {
            linkedin: 'https://www.linkedin.com/company/advanced-foot-care-by-nurses-inc-bc./',
            instagram: 'advancedfootcarebynursesincbc',
        },
        photo: '/members/diane-hill-doell.jpg',
        logo: '/members/logos/advanced-foot-care.png',
    },
    {
        slug: 'harleen-kalra',
        name: 'Harleen Kalra',
        business: 'physiatrix-rehab',
        company: 'Physiatrix Rehab',
        email: 'harleen@physiatrixrehab.com',
        phone: '604-728-7626',
        category: 'Health & Wellness',
    },
    {
        // Added December 2026; first attended November 2026.
        // TODO: email is Harleen's until Harp's own address is supplied.
        slug: 'harpreet-kang',
        name: 'Harpreet Kang',
        title: 'Community Relations Manager',
        business: 'physiatrix-rehab',
        company: 'Physiatrix Rehab',
        email: 'harleen@physiatrixrehab.com',
        category: 'Health & Wellness',
    },
    {
        slug: 'sunny-upadhyay',
        name: 'Sunny Upadhyay',
        company: 'Save On Scooters & Medical Equipment Inc.',
        email: 's@updy.me',
        phone: '604-541-7550',
        website: 'https://www.saveonscooters.ca',
        category: 'Health & Wellness',
        location: 'South Surrey',
        address: '15231 16 Avenue, Surrey, BC V4A 1R6',
        description: 'Mobility scooters, power chairs, wheelchairs and walkers for seniors and anyone with mobility challenges, for sale or rental, with free local delivery. Over 25 years serving Surrey, White Rock, Langley, Delta and Tsawwassen.',
        services: ['Mobility scooters', 'Power chairs', 'Manual wheelchairs', 'Walkers', 'Accessories', 'Rentals', 'Free local delivery'],
        hours: 'Monday to Friday, 9:00 a.m. to 5:00 p.m.',
        areasServed: ['Surrey and White Rock', 'Langley', 'Delta, Ladner and Tsawwassen'],
    },
    {
        // Form response 2026-09-28
        slug: 'shalini-charla',
        name: 'Shalini Charla',
        title: 'Program Coordinator',
        business: 'adult-cognitive-wellness-centre',
        company: 'Adult Cognitive Wellness Centre',
        email: 'info@adultcognitivewellnesscentre.ca',
        phone: '778-549-6413',
        category: 'Health & Wellness',
        blurb:
            'I joined the Adult Cognitive Wellness Centre in 2020 and have had the privilege of growing with the program from its early days. I began by supporting clients during activities and providing one-to-one assistance when needed. Over time, I became more involved in client intake, family communication and program coordination.\n\nWhat I enjoy most about working with older adults is building genuine relationships and seeing how meaningful engagement can positively change someone’s mood and day, because dementia care should feel like connection, not isolation. Even on busy days, I still enjoy spending time with clients, joining activities and sharing conversations. The Adult Cognitive Wellness Centre brings innovation to dementia care.',
        languages: ['English', 'Punjabi', 'Hindi', 'Farsi'],
        years: '2 to 5 years',
        // Headshot to follow.
    },
    {
        // Added December 2026; first attended November 2026. Email is the
        // centre's general address until Zahra's own is supplied.
        slug: 'zahra-abdulla',
        name: 'Zahra Abdulla',
        title: 'Outreach Specialist',
        business: 'adult-cognitive-wellness-centre',
        company: 'Adult Cognitive Wellness Centre',
        email: 'info@adultcognitivewellnesscentre.ca',
        category: 'Health & Wellness',
    },

    {
        slug: 'ethan-martin',
        name: 'Ethan Martin',
        title: 'Owner and Director',
        business: 'comfort-keepers',
        company: 'Comfort Keepers',
        email: 'ethanmartin@comfortkeepersvancouver.ca',
        phone: '604-541-8653',
        category: 'Health & Wellness',
        years: '11 to 20 years',
        photo: '/members/ethan-martin.jpg',
        blurb:
            'Ethan Martin is the Director of Comfort Keepers Home Care, serving seniors and families across the Lower Mainland. His career began in orthopaedics and orthotics before joining his family-owned Comfort Keepers business, where he discovered a passion for supporting people and helping seniors live with dignity, independence, and quality of life.\n\nEthan is committed to building a culture rooted in honesty, integrity, compassion, and respect, values that guide both his leadership and his approach to serving the community. He believes strong relationships between care providers, families, healthcare professionals, and community organizations are essential to supporting seniors.',
    },
    {
        slug: 'erica-kerry',
        name: 'Erica Kerry',
        title: 'Business Development Manager',
        business: 'comfort-keepers',
        company: 'Comfort Keepers',
        email: 'erica@comfortkeepersvancouver.ca',
        phone: '604-541-8653', // office line
        category: 'Health & Wellness',
    },

    // ========================== Moving & Transitions ========================
    {
        slug: 'terrie-orthner',
        name: 'Terrie Orthner',
        title: 'Co-Founder and Director',
        business: 'next-phase-navigators',
        company: 'Next Phase Navigators',
        email: 'terrie@nextphasenavigators.ca',
        phone: '604-250-4860',
        category: 'Moving & Transitions',
        languages: ['English'],
        years: '11 to 20 years',
        blurb:
            'Terrie Orthner is the co-founder of Next Phase Navigators and an experienced senior living professional with a passion for helping older adults and their families navigate change. Drawing on years of experience in senior living, sales, community outreach and her own family’s aging journey, Terrie understands how overwhelming these decisions can feel. She offers warm, practical guidance with retirement living options, housing transitions, appointments, companionship, advocacy and family support.\n\nTerrie believes every senior deserves to feel heard, respected and included. Her goal is to make the aging journey feel less complicated and ensure families never have to navigate it alone.',
        social: { linkedin: 'https://www.linkedin.com/in/terrie-orthner-333787152' },
        photo: '/members/terrie-orthner.jpg',
    },
    {
        slug: 'sonia-hansen',
        name: 'Sonia Hansen',
        title: 'Co-Founder and Director',
        business: 'next-phase-navigators',
        company: 'Next Phase Navigators',
        email: 'sonia@nextphasenavigators.ca',
        phone: '250-490-1838',
        category: 'Moving & Transitions',
        languages: ['English', 'Portuguese'],
        years: '6 to 10 years',
        photo: '/members/sonia-hansen.jpg',
        blurb:
            'Sonia Hansen is Co-Founder and Director of Next Phase Navigators, with over eight years of leadership experience in senior living. She guides older adults and families as they explore housing and aging-in-place options, arrange trusted services, plan transitions and advocate for their needs.\n\nSonia’s commitment to this work is rooted in both professional knowledge and personal experience. While supporting her mother through falls, a Parkinson’s diagnosis and a move to assisted living from another province, she saw how complex the process can be. Sonia now offers clear, compassionate and unbiased guidance so families can make informed decisions and move forward with confidence and peace of mind.',
    },
    {
        slug: 'garrett-robertson',
        name: 'Garrett Robertson',
        title: 'Director',
        business: 'get-started-home-services',
        company: 'Get Started Home Services',
        email: 'admin@getstartedhomeservices.com',
        phone: '604-996-8512',
        category: 'Moving & Transitions',
        languages: ['English'],
        years: '6 to 10 years',
        photo: '/members/garrett-robertson.jpg',
        blurb: 'Garrett Robertson is the director of Get Started Home Services, which he has been building since 2020, originally alongside his mother Dawn. He is hands-on in the work: meeting families at the kitchen table, walking the home, writing the plan, and being on site with the crew on moving day. Based in Surrey, he also co-founded and chairs the Seniors Professional Network, bringing together the professionals a family is likely to need when a senior’s living situation changes.',
    },
    {
        slug: 'dawn-robertson',
        name: 'Dawn Robertson',
        business: 'get-started-home-services',
        company: 'Get Started Home Services',
        email: 'admin@getstartedhomeservices.com',
        phone: '604-996-8512',
        category: 'Moving & Transitions',
        photo: '/members/dawn-robertson.jpg',
    },
    // ============================= Food Services ============================
    {
        // Two INDEPENDENT Heart to Home Meals franchises are in the network.
        // They must stay visibly distinct so families contact the right one.
        // Form response 2026-09-27
        slug: 'youla-thomas',
        name: 'Youla Thomas',
        title: 'Franchise Owner',
        company: 'Heart to Home Meals — Vancouver',
        franchiseOf: 'Heart to Home Meals',
        email: 'vancouver@hearttohomemeals.ca',
        phone: '778-308-4351',
        website: 'https://www.hearttohomemeals.ca',
        category: 'Food Services',
        location: 'Vancouver',
        address: '#1 - 8207 Swenson Way, Delta, BC V4G 1J5',
        tagline: 'Delicious and nutritious meals made for seniors and delivered right to your door.',
        blurb:
            'Youla Thomas is the Franchise Owner of Heart to Home Meals Vancouver. Youla and her husband, Vivek Thomas, opened the first Heart to Home Meals franchise in BC in 2022. As the primary caregivers for their own parents, they realized the urgent need for a consistent service delivering nutritious meals to seniors in their homes. They believe that nutritious meals bring stability to a senior’s health and their ability to lead a healthy, independent life.',
        description:
            'At Heart to Home Meals, we believe life should get easier as you age. That’s why we prepare nutritious, healthy meals for seniors that are easy to order and delivered free of charge. Heart to Home Meals has operated on the East Coast for over 14 years and has 20 franchisees across Canada, and we are more than just a delivery service: we believe in building relationships.\n\nFrom seniors being discharged from hospital to an adult child in Nova Scotia ordering meals for Mum in Vancouver, our flexible, no-contract meal delivery service is a great fit for any senior. Our office is based in Delta, and we serve Vancouver, Delta, Richmond, White Rock, Burnaby, New Westminster, and North and West Vancouver. We are a registered provider with Veterans Affairs Canada.',
        services: [
            'No contract',
            'No subscription',
            'Free delivery right to the door',
            'Meals placed right into your freezer',
            'The same driver every time',
            'Minced and puréed meals',
        ],
        idealClients:
            'Seniors living independently in their own homes; people being discharged from hospital; seniors living with chronic illnesses that prevent them from cooking; people with mobility challenges; adult children and seniors with developmental disabilities living independently; people with swallowing or chewing difficulties; veterans; and people recovering from dental surgery.',
        gettingStarted:
            'Call, email or visit our website and we will mail you a free menu.',
        freeConsultation: true,
        payment: ['Private pay', 'Veterans Affairs Canada', 'Cash, cheque or credit card'],
        hours: 'Monday to Friday, 8:30 a.m. to 5:00 p.m. Closed weekends and public holidays.',
        languages: ['English'],
        years: '11 to 20 years',
        established: 2022,
        areasServed: [
            'Vancouver',
            'North Shore (North and West Vancouver)',
            'Burnaby and New Westminster',
            'Richmond',
            'Surrey and White Rock',
            'Delta, Ladner and Tsawwassen',
        ],
        // TODO social: the form gave the Facebook page name only ("Heart to
        // Home Meals Vancouver"), not a link. Add facebook: '<url>' when known.
        booking: 'https://www.hearttohomemeals.ca/my-menu-online',
        bookingLabel: 'View the menu',
        logo: '/members/logos/heart-to-home-meals.png',
        // Headshot to follow.
    },
    {
        slug: 'harvin-bhathal',
        name: 'Harvin Bhathal',
        company: 'Heart to Home Meals — Fraser Valley',
        franchiseOf: 'Heart to Home Meals',
        email: 'harvinbhathal.media@gmail.com',
        phone: '604-243-8855', // published Heart to Home Meals Fraser Valley line
        website: 'https://www.hearttohomemeals.ca',
        category: 'Food Services',
        location: 'Fraser Valley',
        description: 'Over 200 chef-crafted frozen meals for seniors, delivered free to the door by a familiar driver who will even put them in the freezer. Order online or by phone, as often as you like, with lunch and dinner mains, breakfasts, soups, desserts and snacks.',
        services: ['Free home delivery', 'Order online or by phone', 'Low sodium, high fibre and vegetarian options', 'Higher protein and carb-controlled options', 'Allergen-aware choices', 'Texture-modified meals'],
    },

    // ========================== Financial Services ==========================
    {
        slug: 'moreen-perimal',
        name: 'Moreen Perimal',
        title: 'Reverse Mortgage Specialist',
        company: 'Dominion Lending Centres',
        email: 'mp@mortgagesbymoreen.com',
        phone: '604-374-6193',
        website: 'https://www.mortgagesbymoreen.com',
        category: 'Financial Services',
        description: 'A mortgage brokerage working with more than 26 lenders to find the right fit, with a focus on reverse mortgages that let seniors access the equity in their home. Also handles refinancing, renewals, debt consolidation and home equity lines of credit.',
        services: ['Reverse mortgages (CHIP)', 'Home equity lines of credit', 'Mortgage refinancing and renewals', 'Debt consolidation', 'Mortgage pre-approval'],
    },
    {
        // Added December 2026; attended October and November 2026. Details
        // from her email signature. Profile answers pending.
        slug: 'kelsey-geertsma',
        name: 'Kelsey Geertsma',
        credentials: 'PFP',
        title: 'Financial Planner',
        company: 'RBC Royal Bank',
        email: 'kelsey.geertsma@rbc.com',
        phone: '604-830-6197',
        category: 'Financial Services',
        location: 'Surrey',
        address: 'Sullivan Square Branch, 15365 Highway 10, Surrey, BC',
    },
    {
        // Added December 2026. Works with Moreen. Phone from her email
        // signature ("DLC A Better Way"). Profile answers pending.
        slug: 'rani-sidhu',
        name: 'Rani Sidhu',
        title: 'Mortgage Broker',
        company: 'Dominion Lending Centres',
        email: 'ranisidhu5036@gmail.com',
        phone: '604-726-5036',
        category: 'Financial Services',
    },

    // ============================= Real Estate ==============================
    {
        // Form response 2026-09-15
        slug: 'sadhana-kumar',
        name: 'Sadhana Kumar',
        credentials: 'SRES, CPCA, EPC',
        title: 'Realtor and Seniors Real Estate Specialist',
        company: 'Sadhana Kumar Real Estate, eXp Realty',
        email: 'info@soldbysadhana.com',
        phone: '604-762-6125',
        website: 'https://www.soldbysadhana.com',
        booking: 'https://www.soldbysadhana.com/contact.php',
        bookingLabel: 'Get in touch',
        category: 'Real Estate',
        location: 'Surrey',
        address: 'eXp Realty, 115 - 7565 132 Street, Surrey, BC V3W 1K5',
        tagline: 'Over 20 years as a Realtor, SRES certified, helping seniors move with care and confidence.',
        blurb:
            'Sadhana is a Realtor with over 20 years of experience and a certified Seniors Real Estate Specialist (SRES), serving older adults and families throughout Greater Vancouver and the Fraser Valley. She guides clients through downsizing, relocating, and transitions to independent living, assisted living, or memory care.\n\nSadhana works alongside trusted move managers and lifestyle consultants to ease the stress of every stage of a move, understanding these transitions are personal, not just transactional. Guided by empathy and integrity, she helps families move forward with clarity and confidence.',
        description:
            'A move later in life is rarely just about the house. It is about letting go of memories, adjusting to change, and finding a new place to feel at home. That is why Sadhana works closely with trusted move managers and lifestyle consultants, coordinating every detail so families can focus on each other instead of logistics.\n\nShe listens first, moves at her clients’ pace, and treats every transition, whether to a smaller home, independent living, assisted living, or memory care, with the patience and compassion it deserves. For Sadhana, this work is not just about closing a sale. It is about helping people feel supported through one of life’s biggest changes.',
        services: [
            'Home evaluation and sale',
            'Buyer representation',
            'Downsizing guidance',
            'Coordination with move managers, lifestyle consultants and other professionals',
        ],
        idealClients:
            'Seniors 55+ and their adult children across Greater Vancouver and the Fraser Valley who are facing a move, whether downsizing to a smaller home or transitioning to independent living, assisted living, or memory care, often prompted by a health change or a family decision that a home no longer fits.',
        gettingStarted:
            'We usually start with a phone conversation to understand your needs, then arrange an in-home meeting at a time that works best for you. No pressure, just a conversation.',
        freeConsultation: true,
        hours: 'By appointment',
        languages: ['English', 'Hindi'],
        years: '6 to 10 years',
        established: 2004,
        areasServed: [...LOWER_MAINLAND, 'Abbotsford and Mission'],
        social: {
            linkedin: 'https://www.linkedin.com/in/soldbysadhana/',
            facebook: 'https://www.facebook.com/SadhanaDKumar',
            instagram: 'soldbysadhana',
        },
        photo: '/members/sadhana-kumar.jpg',
        logo: '/members/logos/sadhana-kumar.png',
    },

    // ============================ Legal Services ============================
    {
        // Form response 2026-09-16
        slug: 'mimi-wang',
        name: 'Mimi Wang',
        credentials: 'BCom, JD',
        title: 'Probate Lawyer',
        company: 'Maximus Law',
        email: 'wang@maximuslaw.ca',
        phone: '778-386-6963',
        website: 'https://www.maximuslaw.ca',
        category: 'Legal Services',
        tagline: 'Probate and administration grant applications: helping you move the estate forward with clarity and care.',
        blurb:
            'Mimi Wang is the principal lawyer at Maximus Law, where she focuses on probate and administration grant applications. She helps executors and administrators navigate the court application process with clarity, care, and practical guidance.\n\nMimi enjoys working with seniors because she values the trust they place in their advisors and believes legal services should feel approachable, respectful, and easy to understand. Her practice is intentionally focused, allowing her to give clients personal attention while helping families and friends move the estate forward efficiently during an important time in their lives.',
        description:
            'Maximus Law is a focused probate practice helping executors and administrators obtain grants of probate and administration in British Columbia. The firm serves seniors, families, and individuals entrusted with settling the affairs of someone who has passed away.\n\nRather than offering broad estate administration or litigation services, Maximus Law concentrates on non-contested court applications required to obtain an estate grant. Clients receive direct, personal guidance from the principal lawyer throughout the application process. With an emphasis on clarity and care, Maximus Law aims to make an unfamiliar legal process easier to understand and manage, helping clients move the estate forward efficiently and with confidence.',
        services: [
            'Probate grant applications',
            'Administration grant applications',
            'Court forms and filing',
            'Will and estate document review',
            'Identifying estate assets and liabilities for the application',
            'Required notices to beneficiaries and other parties',
            'Communication with financial institutions and other third parties',
            'Guidance throughout the non-contested estate grant process',
        ],
        idealClients:
            'Executors and administrators in Greater Vancouver who need to obtain a grant of probate or administration after the death of a family member or friend, particularly seniors and families looking for clear, personal guidance through a non-contested court application without engaging a lawyer for ongoing estate administration.',
        gettingStarted:
            'Email Ms. Wang to request an Executor’s Checklist to help you prepare. Once you have reviewed the checklist, the next step is a brief phone call to discuss your situation and determine whether an initial consultation should be arranged.',
        freeConsultation: true,
        accreditations: ['Member in good standing with the Law Society of British Columbia'],
        hours: 'By appointment only',
        languages: ['English', 'Mandarin'],
        years: '11 to 20 years',
        areasServed: [...LOWER_MAINLAND, 'Abbotsford and Mission'],
        social: { linkedin: 'https://www.linkedin.com/in/mimi-w-9b69161b/' },
    },

    // =========================== Travel & Leisure ===========================
    {
        slug: 'yvonna-camire',
        name: 'Yvonna Camire',
        company: 'Paramount Cruise & Travel',
        email: 'yvonnac@shaw.ca',
        phone: '604-575-6200', // published on wegothere.ca
        website: 'https://wegothere.ca',
        category: 'Travel & Leisure',
        description: 'Pre-planned, luxury motorcoach tours and cruises, organized so that travellers can relax and enjoy the trip without the logistics.',
        services: ['Motorcoach tours', 'Cruises', 'Pre-planned group travel'],
    },

    // ========================= End-of-Life Services =========================
    {
        // Took over from Vanessa King, October 2026.
        // Form response 2026-12-08; headshot and logo emailed the same day.
        slug: 'hipolito-reyes',
        name: 'Hipolito Reyes',
        title: 'Manager, Community Outreach & Advance Planning',
        company: 'Alternatives Funeral & Cremation Services',
        email: 'h.reyes@myalternatives.ca',
        phone: '778-999-3181',
        website: 'https://www.myalternatives.ca',
        category: 'End-of-Life Services',
        location: 'Aldergrove',
        address: '3070 275A Street, Aldergrove, BC V4W 3L4',
        blurb:
            'Hipolito Reyes is the Community Outreach Manager at Alternatives Funeral & Cremation Services, dedicated to supporting seniors and families with compassion, dignity and respect. Through community engagement, educational seminars and personalized guidance, he helps individuals understand the importance of funeral pre-planning and make informed decisions.\n\nHis passion for working with seniors stems from his appreciation for their life experiences and his commitment to ensuring they feel valued, supported and empowered. Fluent in English and Spanish, Hipolito builds meaningful relationships within diverse communities.',
        description:
            'Alternatives Funeral & Cremation Services provides compassionate, personalized and affordable funeral, cremation and advance funeral planning services to individuals, seniors and families from all cultural and religious backgrounds. The company is committed to helping families navigate life’s most difficult transitions with dignity, respect and peace of mind.\n\nWhat sets Alternatives apart is its personalized approach, transparent pricing, flexible service options and commitment to culturally sensitive care. Through community outreach, educational seminars and multilingual support, Alternatives empowers seniors and their families to make informed decisions, honour their traditions and plan confidently for the future, while reducing the emotional and financial burden on their loved ones.',
        services: [
            'Cremation services',
            'Burial services',
            'Advance funeral planning',
            'Memorial services',
            'Celebrations of life',
            'Traditional funeral ceremonies',
            'International repatriation of human remains and ashes',
        ],
        idealClients:
            'Seniors, retirees, individuals and families seeking compassionate, affordable and personalized funeral and cremation services, including those interested in advance funeral planning, reducing the emotional and financial burden on loved ones, and receiving culturally sensitive guidance with dignity, respect and peace of mind.',
        gettingStarted:
            'Contact us by phone or email to schedule a complimentary, no-obligation consultation. In that meeting you can discuss your needs, explore the service options, receive personalized guidance and make informed decisions in a comfortable environment.',
        freeConsultation: true,
        payment: ['Private pay', 'Extended health or insurance', 'Government programs or grants', 'Payment plans available', 'Visa and Mastercard'],
        accreditations: ['Licensed and regulated by Consumer Protection BC (licence 16036)'],
        hours: '24 hours a day, 365 days a year',
        languages: ['English', 'Tagalog', 'Spanish'],
        years: 'Under 2 years',
        established: 1992,
        areasServed: [...LOWER_MAINLAND, ...FRASER_VALLEY, 'Sea to Sky', 'Sunshine Coast', 'Vancouver Island'],
        social: {
            // The form gave names, not links, for LinkedIn and Facebook. The
            // Facebook page is the company one from his email signature.
            facebook: 'https://www.facebook.com/myalternatives',
            instagram: 'hipolitoreyes_alternatives',
        },
        photo: '/members/hipolito-reyes.jpg',
        logo: '/members/logos/alternatives.png',
    },

    // ======================= Community Organizations ========================
    {
        slug: 'rod-tondevold',
        name: 'Rod Tondevold',
        company: "Men's Shed WRSS",
        email: 'rod.tondevold@gmail.com',
        phone: '672-762-2047',
        website: 'https://www.wrssms.ca',
        category: 'Community Organizations',
        location: 'White Rock, South Surrey',
        description: 'A community group that creates a supportive environment where men can engage with others, combat isolation, discover new opportunities and take part in purposeful activities that promote personal growth and community connection.',
    },
    {
        slug: 'louise-taylor',
        name: 'Louise Taylor',
        title: 'Director, Community Engagement',
        company: 'Brella Community Services Society',
        email: 'louise.taylor@brellasociety.ca',
        phone: '604-240-2842',
        website: 'https://www.brellasociety.ca',
        category: 'Community Organizations',
        location: 'White Rock',
        address: '15008 26th Avenue, Surrey, BC V4P 3H5',
        languages: ['English'],
        blurb:
            'Louise Taylor is a passionate and purpose-driven leader committed to improving the lives of older adults through innovation, collaboration and community engagement. With a strong focus on strategy and measurable outcomes, she excels at building relationships, inspiring action, and identifying opportunities, both big and small, to create lasting positive change.\n\nA ten-year resident of White Rock, Louise has volunteered and fundraised for various organizations for more than 30 years. She is a charity auctioneer who got her start working aboard cruise ships, and the founder of the Ladner Village Market.',
        description:
            'Brella helps older adults, caregivers and families lead full, engaged and meaningful lives through community-based programs, dementia support, caregiver services, wellness initiatives and volunteer opportunities. For nearly 50 years, Brella has been creating caring communities where older adults can thrive.\n\nThrough its partnership with Crescent Housing Society, Brella also supports affordable, supportive housing for older adults in South Surrey and White Rock, where residents benefit from accessible housing, community connections, wellness programs and opportunities to age in place with dignity and independence. Crescent’s Ocean Park community offers 256 below-market independent living suites for adults 55+, in a parklike setting next to Crescent Park with beaches, walking paths and transit close by.',
        services: [
            'Community-based programs for older adults',
            'Dementia support',
            'Caregiver services',
            'Wellness initiatives',
            'Volunteer opportunities',
            'Affordable, supportive housing through Crescent Housing Society',
        ],
        // Location Details form response 2026-09-14
        locations: [
            {
                name: 'Crescent Housing Society, Ocean Park',
                address: '12850 26th Avenue, Surrey, BC V4P 1S1',
                phone: '604-538-9669',
            },
        ],
        established: 1977,
        photo: '/members/louise-taylor.jpg',
        logo: '/members/logos/brella.png',
    },
];

/** Members grouped in CATEGORIES order, skipping empty categories. */
export const membersByCategory = () =>
    CATEGORIES
        .map((category) => ({
            category,
            members: members.filter((m) => m.category === category),
        }))
        .filter((g) => g.members.length > 0);

export const getMemberBySlug = (slug) => members.find((m) => m.slug === slug) || null;

/** Other members of the same business record, if any. */
export const colleaguesOf = (m) =>
    m?.business ? members.filter((o) => o.business === m.business && o.slug !== m.slug) : [];

/** Members with the same company, whether via a shared record or the same company name. */
export const sameBusiness = (a, b) => (a.business && a.business === b.business) || a.company === b.company;

/** Full display name including credentials, e.g. "Karen Tyrell, CPCA, CDCP". */
export const displayName = (m) => (m.credentials ? `${m.name}, ${m.credentials}` : m.name);

/** Two-letter initials for the avatar fallback. */
export const initials = (name) =>
    name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

/** Everything a search query should match against, lower-cased. */
export const searchIndex = (m) =>
    [
        m.name,
        m.credentials,
        m.company,
        m.franchiseOf,
        m.title,
        m.category,
        m.location,
        m.tagline,
        ...(m.services || []),
        ...(m.areasServed || []),
        m.blurb,
    ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
