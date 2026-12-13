/**
 * Reusable business presets for fast demos and 1-file client customization.
 * To deploy for a paying client:
 *   1. Duplicate one preset (or edit `clientConfig` in src/config/siteConfig.js)
 *   2. Replace business details, phone/WhatsApp, services, and reviews
 *   3. Deploy to Vercel / Netlify in 2 minutes.
 */
export const PRESETS = {
  clinic: {
    id: 'clinic',
    category: 'Dental & Healthcare Clinic',
    theme: {
      primary: '#0f766e',
      primaryDark: '#115e59',
      primaryLight: '#ccfbf1',
      accent: '#f59e0b',
      bgSoft: '#f0fdfa',
    },
    business: {
      name: 'Aarav Dental & Implant Clinic',
      shortName: 'Aarav Dental',
      tagline: 'Gentle, Modern Dental Care for Your Entire Family',
      area: 'Wakad, Pune',
      address: 'Shop 12, Ground Floor, Omega Plaza, Near Bhumkar Chowk, Wakad, Pune 411057',
      phoneDisplay: '+91 72490 39080',
      phoneRaw: '917249039080',
      whatsappNumber: '917249039080',
      whatsappPrefill: 'Hi, I would like to book a dental consultation at Aarav Dental Clinic.',
      email: 'care@aaravdentalpune.in',
      mapQuery: 'Bhumkar Chowk Wakad Pune',
      googleRating: '4.9',
      reviewCount: '180+',
      yearsExperience: '9+ Years',
      happyClients: '4,500+ Patients',
    },
    seo: {
      title: 'Aarav Dental & Implant Clinic | Best Dentist in Wakad, Pune',
      description:
        'Trusted dental clinic in Wakad, Pune offering painless root canal, dental implants, braces, teeth whitening, and kids dentistry. Book on WhatsApp.',
    },
    hero: {
      badge: '4.9★ Google Rated • Wakad, Pune',
      headline: 'Confident Smiles Start With Gentle, Painless Dental Care',
      subheadline:
        'Advanced digital X-rays, strict sterilization, and transparent treatment plans near Bhumkar Chowk. Same-day emergency slots available.',
      primaryCta: 'Book Appointment on WhatsApp',
      secondaryCta: 'Call Clinic Now',
      highlights: [
        'Digital & Painless Root Canal',
        '100% Autoclave Sterilization',
        'Transparent Pricing & EMI Options',
      ],
    },
    about: {
      sectionTitle: 'Meet Dr. Sneha Deshmukh (MDS)',
      heading: 'Experienced Care You Can Trust Without Fear or Hidden Costs',
      description:
        'Founded in 2017, Aarav Dental Clinic combines modern dental technology with a calm, patient-first approach. Every procedure is explained clearly with upfront cost estimates before we begin.',
      stats: [
        { value: '9+ Yrs', label: 'Clinical Experience' },
        { value: '4,500+', label: 'Happy Patients' },
        { value: '4.9★', label: 'Google Rating' },
        { value: '0%', label: 'EMI Available' },
      ],
      features: [
        {
          title: 'Strict 4-Step Sterilization',
          detail: 'Hospital-grade autoclave & sealed instrument pouches for every patient.',
        },
        {
          title: 'Same-Day Pain Relief',
          detail: 'Dedicated daily slots for toothaches, swelling, and dental emergencies.',
        },
        {
          title: 'Evening & Weekend Hours',
          detail: 'Open until 9:00 PM on weekdays and open on Sundays by appointment.',
        },
        {
          title: 'Family-Friendly Clinic',
          detail: 'Gentle pediatric care for kids and comfortable seating for senior citizens.',
        },
      ],
    },
    servicesTitle: 'Our Dental Treatments',
    servicesSubtitle: 'Complete preventive, restorative, and cosmetic dental solutions under one roof.',
    services: [
      {
        title: 'Painless Root Canal (RCT)',
        price: 'From ₹3,500',
        description: 'Single-sitting rotary endodontics with digital X-ray precision and minimal discomfort.',
        icon: 'shield',
      },
      {
        title: 'Dental Implants & Crowns',
        price: 'From ₹18,000',
        description: 'Long-lasting titanium implants and natural-looking zirconia crowns.',
        icon: 'sparkles',
      },
      {
        title: 'Braces & Clear Aligners',
        price: 'EMI Available',
        description: 'Invisible aligners and ceramic braces tailored for teens and working professionals.',
        icon: 'smile',
      },
      {
        title: 'Scaling & Teeth Whitening',
        price: 'From ₹1,200',
        description: 'Ultrasonic plaque removal and safe whitening for a brighter, healthier smile.',
        icon: 'star',
      },
      {
        title: 'Wisdom Tooth Extraction',
        price: 'From ₹2,500',
        description: 'Minimally invasive surgical removal with quick recovery guidance.',
        icon: 'heart',
      },
      {
        title: 'Kids Dentistry',
        price: 'From ₹600',
        description: 'Cavity prevention, fluoride care, and gentle checkups for children.',
        icon: 'users',
      },
    ],
    hours: [
      { day: 'Monday – Saturday', time: '10:00 AM – 2:00 PM & 5:00 PM – 9:00 PM' },
      { day: 'Sunday', time: '10:30 AM – 1:30 PM (By Appointment)' },
    ],
    testimonials: [
      {
        name: 'Rohan Kulkarni',
        role: 'IT Professional, Wakad',
        text: 'Had a painless single-sitting root canal here. Dr. Sneha explained every step clearly and the clinic is spotless.',
      },
      {
        name: 'Priya Joshi',
        role: 'Parent, Hinjewadi',
        text: 'Brought my 7-year-old daughter for her first cavity check. She felt completely comfortable and wasn’t scared at all.',
      },
      {
        name: 'Amit Sharma',
        role: 'Business Owner, Pimple Saudagar',
        text: 'Transparent pricing with zero surprise charges. Evening hours until 9 PM made it very easy after office.',
      },
    ],
    faqs: [
      {
        q: 'Do I need a prior appointment before visiting?',
        a: 'Walk-ins are welcome, but booking via WhatsApp or phone guarantees zero waiting time.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept UPI (GPay, PhonePe), all debit/credit cards, cash, and 0% EMI on aligners and implants.',
      },
      {
        q: 'Is parking available near the clinic?',
        a: 'Yes, dedicated two-wheeler and four-wheeler parking is available right outside Omega Plaza.',
      },
      {
        q: 'How much does a basic dental checkup cost?',
        a: 'A complete oral checkup and treatment consultation is ₹300, which is adjusted if you proceed with treatment.',
      },
    ],
    contact: {
      formspreeId: '', // Optional: add Formspree ID e.g. "xabcd123"
      formTitle: 'Book Your Visit',
      formSubtitle: 'Send your preferred day & time. We confirm within 15 minutes.',
    },
  },

  coaching: {
    id: 'coaching',
    category: 'Coaching & Tuition Academy',
    theme: {
      primary: '#3730a3',
      primaryDark: '#312e81',
      primaryLight: '#e0e7ff',
      accent: '#ea580c',
      bgSoft: '#eef2ff',
    },
    business: {
      name: 'Apex Science & Board Academy',
      shortName: 'Apex Academy',
      tagline: 'Strong Concepts. Personal Attention. Proven Board & Entrance Results.',
      area: 'Kothrud, Pune',
      address: '2nd Floor, Vidya Chambers, Paud Road, Near Karve Statue, Kothrud, Pune 411038',
      phoneDisplay: '+91 72490 39080',
      phoneRaw: '917249039080',
      whatsappNumber: '917249039080',
      whatsappPrefill: 'Hi, I want details about admissions & free demo class at Apex Academy.',
      email: 'admissions@apexacademypune.in',
      mapQuery: 'Karve Statue Kothrud Pune',
      googleRating: '4.8',
      reviewCount: '140+',
      yearsExperience: '11+ Years',
      happyClients: '1,800+ Students',
    },
    seo: {
      title: 'Apex Science & Board Academy | 8th–12th, JEE & MHT-CET Coaching in Kothrud, Pune',
      description:
        'Small-batch coaching in Kothrud, Pune for Class 8–10 Boards, 11th–12th Science, MHT-CET & JEE. Book a free demo lecture on WhatsApp.',
    },
    hero: {
      badge: '4.8★ Rated by Parents • Kothrud, Pune',
      headline: 'Small-Batch Coaching That Turns Weak Subjects Into Top Scores',
      subheadline:
        'Focused batches of max 25 students for Class 8–12 (CBSE/SSC/HSC), MHT-CET, and JEE Foundation with weekly tests and parent progress reports.',
      primaryCta: 'Book Free Demo Class',
      secondaryCta: 'Call for Fee Structure',
      highlights: [
        'Max 25 Students Per Batch',
        'Weekly Tests & WhatsApp Parent Updates',
        'Dedicated Doubt-Solving Counters',
      ],
    },
    about: {
      sectionTitle: 'Why Parents Choose Apex Academy',
      heading: 'Personal Mentorship Every Student Deserves — Never Crowded Classrooms',
      description:
        'Led by Prof. Vikram Kulkarni (M.Sc. Physics, 11+ yrs teaching), Apex Academy focuses on concept clarity from basics before moving to exam-level problem solving.',
      stats: [
        { value: '25 Max', label: 'Batch Size' },
        { value: '96.4%', label: 'Top Board Score' },
        { value: '1,800+', label: 'Alumni Mentored' },
        { value: 'Weekly', label: 'Parent Reports' },
      ],
      features: [
        {
          title: 'Daily Doubt Clearing',
          detail: '30-minute post-lecture doubt window so no student falls behind.',
        },
        {
          title: 'Printed Notes & Question Banks',
          detail: 'Structured chapter-wise modules aligned with Board and CET patterns.',
        },
        {
          title: 'Bi-Weekly Parent Meetings',
          detail: 'Transparent attendance and test score tracking shared directly on WhatsApp.',
        },
        {
          title: 'Scholarship & Early-Bird Fees',
          detail: 'Merit discounts available based on previous academic scores.',
        },
      ],
    },
    servicesTitle: 'Courses & Batches Offered',
    servicesSubtitle: 'Structured academic programs designed for strong fundamentals and exam confidence.',
    services: [
      {
        title: 'Class 8, 9 & 10 (CBSE / SSC)',
        price: 'Maths & Science',
        description: 'Complete NCERT + Board paper mastery with chapter tests and prelim series.',
        icon: 'book',
      },
      {
        title: '11th & 12th Science (HSC / CBSE)',
        price: 'PCMB Batches',
        description: 'In-depth Physics, Chemistry, Maths & Biology taught from first principles.',
        icon: 'award',
      },
      {
        title: 'MHT-CET Crash & Yearlong',
        price: '99+ %ile Target',
        description: 'Speed-building MCQ drills, mock CBT tests, and rank improvement strategies.',
        icon: 'sparkles',
      },
      {
        title: 'JEE Main Foundation',
        price: '2-Year Program',
        description: 'Analytical problem-solving sessions for engineering aspirants.',
        icon: 'shield',
      },
      {
        title: '1-on-1 Remedial Mentoring',
        price: 'Flexible Slots',
        description: 'Targeted catch-up sessions for students joining mid-term or needing extra help.',
        icon: 'users',
      },
      {
        title: 'Board Prelim Test Series',
        price: 'Dec – Feb',
        description: 'Full-syllabus supervised mock exams with line-by-line paper checking.',
        icon: 'star',
      },
    ],
    hours: [
      { day: 'Monday – Saturday', time: '7:30 AM – 10:30 AM & 3:30 PM – 8:30 PM' },
      { day: 'Sunday', time: '9:00 AM – 1:00 PM (Weekly Tests & Doubt Sessions)' },
    ],
    testimonials: [
      {
        name: 'Mrs. Manisha Gokhale',
        role: 'Parent of Class 10 Student',
        text: 'My son went from 68% in 9th to 94% in 10th Boards. Weekly WhatsApp score updates kept us informed without stress.',
      },
      {
        name: 'Siddharth Nair',
        role: '99.1 %ile MHT-CET 2025',
        text: 'Small batch size meant I could ask every silly doubt freely. The CET mock test series was super accurate.',
      },
      {
        name: 'Mr. Prakash Pawar',
        role: 'Parent, Kothrud',
        text: 'Very disciplined faculty and clean classrooms near Karve Statue. Best decision for our daughter’s 11th Science.',
      },
    ],
    faqs: [
      {
        q: 'Can my child attend a free demo class before enrolling?',
        a: 'Yes! Students can attend 2 free demo lectures so both student and parent are 100% confident.',
      },
      {
        q: 'Are fees payable in installments?',
        a: 'Yes, we offer 2-step and 3-step easy installment plans via UPI, cheque, or bank transfer.',
      },
      {
        q: 'Do you provide separate batches for CBSE and SSC?',
        a: 'Yes, Class 8–10 batches are separated by board syllabus to ensure exact exam preparation.',
      },
      {
        q: 'What happens if a student misses a class due to illness?',
        a: 'Backup revision notes and a 1-on-1 catch-up doubt session are arranged the same week.',
      },
    ],
    contact: {
      formspreeId: '',
      formTitle: 'Book a Free Demo Class',
      formSubtitle: 'Share student class and target exam. Our counselor will call you back.',
    },
  },

  salon: {
    id: 'salon',
    category: 'Unisex Salon & Skin Studio',
    theme: {
      primary: '#9f1239',
      primaryDark: '#881337',
      primaryLight: '#ffe4e6',
      accent: '#d97706',
      bgSoft: '#fff1f2',
    },
    business: {
      name: 'LuxeAura Hair & Skin Studio',
      shortName: 'LuxeAura Studio',
      tagline: 'Signature Haircuts, Bridal Makeup & Relaxing Skin Rituals in Baner',
      area: 'Baner, Pune',
      address: 'Shop 4, High Street Arcade, Baner Road, Near Balewadi Phata, Pune 411045',
      phoneDisplay: '+91 72490 39080',
      phoneRaw: '917249039080',
      whatsappNumber: '917249039080',
      whatsappPrefill: 'Hi, I would like to book an appointment at LuxeAura Studio, Baner.',
      email: 'bookings@luxeaura.in',
      mapQuery: 'Baner Road Pune',
      googleRating: '4.9',
      reviewCount: '220+',
      yearsExperience: '7+ Years',
      happyClients: '6,000+ Clients',
    },
    seo: {
      title: 'LuxeAura Hair & Skin Studio | Best Salon in Baner, Pune',
      description:
        'Premium unisex salon in Baner, Pune offering precision haircuts, keratin & balayage, bridal makeup, and facials. Book instantly on WhatsApp.',
    },
    hero: {
      badge: '4.9★ Rated Salon • Baner, Pune',
      headline: 'Look Effortlessly Polished With Expert Hair & Skin Care',
      subheadline:
        'Certified stylists, authentic salon-grade products (L’Oréal & Olaplex), and hygienic private rooms for bridal and skin treatments.',
      primaryCta: 'Book Slot on WhatsApp',
      secondaryCta: 'Call Studio',
      highlights: [
        '100% Authentic Global Products',
        'Zero Waiting With Slot Booking',
        'Weekday Combo Offers Available',
      ],
    },
    about: {
      sectionTitle: 'About LuxeAura Studio',
      heading: 'Personalized Styling Tailored to Your Face Shape & Hair Texture',
      description:
        'Whether it’s a quick haircut before a meeting or full bridal glam, our stylists listen first and suggest what genuinely suits you.',
      stats: [
        { value: '7+ Yrs', label: 'Studio Legacy' },
        { value: '6,000+', label: 'Happy Clients' },
        { value: '4.9★', label: 'Google Rating' },
        { value: '100%', label: 'Authentic Brands' },
      ],
      features: [
        {
          title: 'Free Hair Consultation',
          detail: 'Every colour or smoothing service starts with an honest hair health check.',
        },
        {
          title: 'Sanitized Tools Every Time',
          detail: 'Fresh towels, UV-sterilized combs, and clean stations for every guest.',
        },
        {
          title: 'Bridal & Groom Packages',
          detail: 'Customizable pre-wedding grooming & HD/Airbrush makeup trials.',
        },
        {
          title: 'Easy Baner Parking',
          detail: 'Convenient main-road access with reserved customer parking.',
        },
      ],
    },
    servicesTitle: 'Popular Salon Services',
    servicesSubtitle: 'Transparent menu pricing with authentic products and skilled stylists.',
    services: [
      {
        title: 'Haircut, Wash & Styling',
        price: 'From ₹499',
        description: 'Precision men’s & women’s cuts with blow-dry finish.',
        icon: 'sparkles',
      },
      {
        title: 'Balayage & Global Colour',
        price: 'From ₹2,999',
        description: 'Ammonia-free colour with bond protection for rich, glossy shine.',
        icon: 'star',
      },
      {
        title: 'Keratin & Hair Botox',
        price: 'From ₹3,499',
        description: 'Frizz-free smoothness lasting 4–6 months without harsh damage.',
        icon: 'shield',
      },
      {
        title: 'Hydra & Glow Facials',
        price: 'From ₹1,499',
        description: 'Deep pore cleansing and instant hydration tailored to your skin type.',
        icon: 'heart',
      },
      {
        title: 'Bridal & Party Makeup',
        price: 'Custom Packages',
        description: 'Long-wear HD and Airbrush looks with hairstyling and draping.',
        icon: 'award',
      },
      {
        title: 'Manicure, Pedicure & Spa',
        price: 'From ₹799',
        description: 'Relaxing hand & foot care in comfortable spa chairs.',
        icon: 'users',
      },
    ],
    hours: [
      { day: 'Tuesday – Sunday', time: '10:00 AM – 9:00 PM' },
      { day: 'Monday', time: 'Open (11:00 AM – 8:00 PM)' },
    ],
    testimonials: [
      {
        name: 'Neha Deshpande',
        role: 'Baner',
        text: 'Got my balayage and haircut done here — no pushy upselling and the colour still looks gorgeous after 3 months.',
      },
      {
        name: 'Karan Malhotra',
        role: 'Balewadi',
        text: 'Super clean studio and punctual appointments. My go-to place for haircuts and beard styling.',
      },
      {
        name: 'Ritu Verma',
        role: 'Bride, Pune',
        text: 'Booked my sangeet and wedding makeup with LuxeAura. Very natural finish that stayed fresh all night.',
      },
    ],
    faqs: [
      {
        q: 'Do you take same-day WhatsApp bookings?',
        a: 'Yes! Message us on WhatsApp with your preferred time and service for instant confirmation.',
      },
      {
        q: 'Do you offer bridal makeup trials?',
        a: 'Yes, paid trials are available and adjusted against your final bridal booking.',
      },
      {
        q: 'Are weekday discounts available?',
        a: 'Yes, we offer 15% off on hair spa and facial combos from Tuesday to Thursday.',
      },
      {
        q: 'Which product brands do you use?',
        a: 'We strictly use genuine L’Oréal Professionnel, Schwarzkopf, Olaplex, and O3+.',
      },
    ],
    contact: {
      formspreeId: '',
      formTitle: 'Reserve Your Slot',
      formSubtitle: 'Tell us the service and preferred time. We confirm right away.',
    },
  },

  diagnostic: {
    id: 'diagnostic',
    category: 'Diagnostic & Pathology Center',
    theme: {
      primary: '#0369a1',
      primaryDark: '#075985',
      primaryLight: '#e0f2fe',
      accent: '#0d9488',
      bgSoft: '#f0f9ff',
    },
    business: {
      name: 'VitalCare Diagnostic Center',
      shortName: 'VitalCare Diagnostics',
      tagline: 'Fast, Accurate Lab Reports & Doorstep Home Sample Collection',
      area: 'Hadapsar, Pune',
      address: 'Shop 5, Ground Floor, Main D.P. Road, Hadapsar, Pune 411028',
      phoneDisplay: '+91 72490 39080',
      phoneRaw: '917249039080',
      whatsappNumber: '917249039080',
      whatsappPrefill: 'Hi, I would like to book a blood test / home sample collection.',
      email: 'reports@vitalcarediagnostics.in',
      mapQuery: 'Hadapsar Pune',
      googleRating: '4.9',
      reviewCount: '220+',
      yearsExperience: '8+ Years',
      happyClients: '10,000+ Tests',
    },
    seo: {
      title: 'VitalCare Diagnostic Center | Pathology Lab & Home Collection in Pune',
      description:
        'Trusted pathology & diagnostic center in Pune offering blood tests, full-body health packages, home sample collection, and digital WhatsApp reports.',
    },
    hero: {
      badge: '4.9★ Google Rated • Hadapsar, Pune',
      headline: 'Accurate Lab Reports With Free Home Sample Collection',
      subheadline:
        'Automated pathology testing, painless morning blood collection at your doorstep, and digital reports delivered directly on WhatsApp.',
      primaryCta: 'Book Home Collection on WhatsApp',
      secondaryCta: 'Call Lab Desk',
      highlights: [
        'Same-Day Digital Reports on WhatsApp',
        'Early Morning Home Sample Pickup (6:30 AM+)',
        'Affordable Full-Body Preventive Packages',
      ],
    },
    about: {
      sectionTitle: 'Quality & Precision You Can Rely On',
      heading: 'Barcoded Samples, Hygienic Collection & Fast Turnaround',
      description:
        'We follow strict quality-control protocols and automated analyzer calibration so doctors and families receive reliable results on time.',
      stats: [
        { value: '4.9★', label: 'Google Rating' },
        { value: '228+', label: 'Patient Reviews' },
        { value: 'Same Day', label: 'Most Reports' },
        { value: '6:30 AM', label: 'Home Visits Start' },
      ],
      features: [
        {
          title: 'Trained Phlebotomists',
          detail: 'Gentle, single-use sterile needles for senior citizens and children.',
        },
        {
          title: 'Reports on WhatsApp & Email',
          detail: 'No second trip needed to collect printed reports unless requested.',
        },
        {
          title: 'Doctor-Recommended Panels',
          detail: 'Complete diabetes, thyroid, liver, kidney, vitamin, and cardiac profiles.',
        },
        {
          title: 'Transparent Package Pricing',
          detail: 'Clear upfront rates with special discounts for senior citizens and families.',
        },
      ],
    },
    servicesTitle: 'Tests & Health Packages',
    servicesSubtitle: 'Walk-in lab testing or convenient home blood sample collection.',
    services: [
      {
        title: 'Complete Full-Body Checkup',
        price: '70+ Parameters',
        description: 'CBC, Sugar, Lipid, Liver, Kidney, Thyroid, and Urine routine in one package.',
        icon: 'shield',
      },
      {
        title: 'Home Blood Sample Collection',
        price: 'Morning Slots',
        description: 'Certified technician visits your home or office for fasting and routine tests.',
        icon: 'heart',
      },
      {
        title: 'Diabetes & HbA1c Monitoring',
        price: 'Same-Day Report',
        description: 'Fasting, PP sugar, and 3-month average HbA1c accuracy.',
        icon: 'sparkles',
      },
      {
        title: 'Thyroid & Vitamin Profile',
        price: 'T3, T4, TSH, B12, D3',
        description: 'Essential hormone and vitamin screening for fatigue and wellness checks.',
        icon: 'star',
      },
      {
        title: 'Fever & Infection Panel',
        price: 'Fast Turnaround',
        description: 'Dengue, Malaria, Typhoid, CRP, and CBC tests with priority reporting.',
        icon: 'award',
      },
      {
        title: 'Senior Citizen & Corporate Camps',
        price: 'Group Discounts',
        description: 'Tailored preventive health screening for families and society camps.',
        icon: 'users',
      },
    ],
    hours: [
      { day: 'Monday – Saturday', time: '6:30 AM – 8:30 PM' },
      { day: 'Sunday', time: '7:00 AM – 2:00 PM' },
    ],
    testimonials: [
      {
        name: 'Suresh Jadhav',
        role: 'Hadapsar',
        text: 'Booked home collection on WhatsApp at 7 AM. Technician was punctual, polite, and we got the PDF report by afternoon.',
      },
      {
        name: 'Snehal More',
        role: 'Magarpatta',
        text: 'Very clean lab and affordable full-body health checkup packages compared to big chains.',
      },
      {
        name: 'Rajeshwari Kulkarni',
        role: 'Hadapsar',
        text: 'My elderly parents felt very comfortable during blood collection. Quick and reliable reporting.',
      },
    ],
    faqs: [
      {
        q: 'How do I book a home blood sample collection?',
        a: 'Simply click the WhatsApp button, share your name, test/prescription photo, and preferred morning slot.',
      },
      {
        q: 'When will I receive my test reports?',
        a: 'Most routine blood tests are delivered the same afternoon/evening directly on WhatsApp as a PDF.',
      },
      {
        q: 'Do I need to fast before a full-body checkup?',
        a: 'Yes, 10–12 hours of overnight fasting (plain water allowed) is recommended for accurate lipid and sugar tests.',
      },
      {
        q: 'Do you accept UPI payments?',
        a: 'Yes, you can pay via GPay, PhonePe, Paytm, card, or cash at the center or during home pickup.',
      },
    ],
    contact: {
      formspreeId: '',
      formTitle: 'Book a Test or Home Visit',
      formSubtitle: 'Send your test name or inquiry. Our lab team confirms quickly.',
    },
  },

  physio: {
    id: 'physio',
    category: 'Physiotherapy & Rehab Clinic',
    theme: {
      primary: '#047857',
      primaryDark: '#065f46',
      primaryLight: '#d1fae5',
      accent: '#0284c7',
      bgSoft: '#ecfdf5',
    },
    business: {
      name: 'ActiveMove Physiotherapy Clinic',
      shortName: 'ActiveMove Physio',
      tagline: 'Evidence-Based Pain Relief, Posture Care & Orthopedic Rehabilitation',
      area: 'Kothrud, Pune',
      address: 'Office 3, Ground Floor, Paud Road, Kothrud, Pune 411038',
      phoneDisplay: '+91 72490 39080',
      phoneRaw: '917249039080',
      whatsappNumber: '917249039080',
      whatsappPrefill: 'Hi, I would like to book a physiotherapy assessment.',
      email: 'care@activemovephysio.in',
      mapQuery: 'Kothrud Pune',
      googleRating: '4.9',
      reviewCount: '130+',
      yearsExperience: '10+ Years',
      happyClients: '3,000+ Patients',
    },
    seo: {
      title: 'ActiveMove Physiotherapy Clinic | Back, Neck & Sports Rehab in Pune',
      description:
        'Top-rated physiotherapy clinic in Pune for back pain, slip disc, frozen shoulder, knee rehab, and post-surgery recovery. Book on WhatsApp.',
    },
    hero: {
      badge: '4.9★ Google Rated • Kothrud, Pune',
      headline: 'Move Pain-Free Again With Personalized Physiotherapy Care',
      subheadline:
        'Hands-on manual therapy, electrotherapy, and guided strength rehabilitation for back/neck pain, joint stiffness, and sports injuries.',
      primaryCta: 'Book Assessment on WhatsApp',
      secondaryCta: 'Call Clinic',
      highlights: [
        'One-on-One Detailed Root-Cause Assessment',
        'Manual Therapy + Modern Rehab Modalities',
        'Custom Home Exercise Plans Included',
      ],
    },
    about: {
      sectionTitle: 'Targeted Recovery Without Unnecessary Medication',
      heading: 'Focused 1-on-1 Sessions Designed Around Your Recovery Pace',
      description:
        'Rather than rushing patients through generic machines, we evaluate posture, mobility, and muscle balance to deliver lasting relief and prevent recurrence.',
      stats: [
        { value: '4.9★', label: 'Google Rating' },
        { value: '132+', label: 'Verified Reviews' },
        { value: '1-on-1', label: 'Focused Care' },
        { value: 'Custom', label: 'Rehab Plans' },
      ],
      features: [
        {
          title: 'Root-Cause Diagnosis',
          detail: 'Thorough movement and orthopedic screening before starting sessions.',
        },
        {
          title: 'Modern Pain-Relief Equipment',
          detail: 'IFT, Ultrasound, TENS, Dry Needling, Cupping, and Mobilization.',
        },
        {
          title: 'Post-Surgery Rehabilitation',
          detail: 'Structured recovery protocols after ACL, knee replacement, or fracture.',
        },
        {
          title: 'Ergonomic & Desk-Job Guidance',
          detail: 'Practical posture fixes for IT professionals and senior citizens.',
        },
      ],
    },
    servicesTitle: 'Physiotherapy Treatments',
    servicesSubtitle: 'Specialized rehabilitation programs for acute pain, chronic stiffness, and recovery.',
    services: [
      {
        title: 'Back, Neck & Slip Disc Care',
        price: 'Pain Relief',
        description: 'Targeted spinal decompression, mobilization, and core stabilization.',
        icon: 'shield',
      },
      {
        title: 'Knee & Shoulder Rehabilitation',
        price: 'Joint Mobility',
        description: 'Effective recovery for arthritis, frozen shoulder, and ligament injuries.',
        icon: 'heart',
      },
      {
        title: 'Post-Operative Rehab',
        price: 'Guided Recovery',
        description: 'Safe step-by-step strength restoration after orthopedic surgeries.',
        icon: 'award',
      },
      {
        title: 'Sports Injury & Dry Needling',
        price: 'Active Recovery',
        description: 'Trigger-point release, taping, and return-to-sport conditioning.',
        icon: 'sparkles',
      },
      {
        title: 'Neuro & Geriatric Physio',
        price: 'Balance & Mobility',
        description: 'Gentle gait training, stroke rehab, and fall-prevention exercises.',
        icon: 'users',
      },
      {
        title: 'Ergonomic Posture Correction',
        price: 'Desk Care',
        description: 'Relief from cervical spondylosis, tech-neck, and wrist/arm strain.',
        icon: 'star',
      },
    ],
    hours: [
      { day: 'Monday – Saturday', time: '9:30 AM – 1:30 PM & 4:30 PM – 8:30 PM' },
      { day: 'Sunday', time: 'By Prior Appointment' },
    ],
    testimonials: [
      {
        name: 'Aniruddha Deshpande',
        role: 'Kothrud',
        text: 'Recovered from severe lower back pain and sciatica within 2 weeks. Very knowledgeable and patient approach.',
      },
      {
        name: 'Meera Joshi',
        role: 'Chaitanya Nagar',
        text: 'My mother’s knee stiffness improved dramatically after her sessions here. Clean clinic and very caring treatment.',
      },
      {
        name: 'Pranav Kulkarni',
        role: 'Software Engineer',
        text: 'Fixed my chronic neck stiffness from long laptop hours and taught easy stretches I still follow daily.',
      },
    ],
    faqs: [
      {
        q: 'How long does one physiotherapy session take?',
        a: 'Each session typically lasts 35–45 minutes depending on your assessment and therapy plan.',
      },
      {
        q: 'Do I need a doctor’s prescription before visiting?',
        a: 'No prescription is mandatory—you can book directly for an initial physiotherapy evaluation.',
      },
      {
        q: 'What should I wear for my session?',
        a: 'Wear comfortable, loose clothing that allows easy movement of the affected joint or back.',
      },
      {
        q: 'Are home visits available for elderly patients?',
        a: 'Please message us on WhatsApp with your location in Kothrud to check home-visit slot availability.',
      },
    ],
    contact: {
      formspreeId: '',
      formTitle: 'Book Your Physio Session',
      formSubtitle: 'Describe your pain area or preferred time. We reply promptly on WhatsApp.',
    },
  },

  'us-clinic': {
    id: 'us-clinic',
    category: 'US Medical & Dental Clinic',
    channel: 'us',
    theme: {
      primary: '#1d4ed8',
      primaryDark: '#1e40af',
      primaryLight: '#dbeafe',
      accent: '#0d9488',
      bgSoft: '#eff6ff',
    },
    business: {
      name: 'Oakwood Family & Dental Care',
      shortName: 'Oakwood Care',
      tagline: 'Compassionate, Same-Week Care for Every Member of Your Family',
      area: 'Austin, TX',
      address: '1420 Oakwood Blvd, Suite 200, Austin, TX 78704',
      phoneDisplay: '+91 72490 39080',
      phoneRaw: '917249039080',
      whatsappNumber: '917249039080',
      whatsappPrefill: 'Hi, I would like to request an appointment.',
      email: 'appointments@oakwoodcare-demo.com',
      mapQuery: 'Austin TX',
      googleRating: '4.9',
      reviewCount: '180+',
      yearsExperience: '12+ Years',
      happyClients: '5,000+ Patients',
    },
    seo: {
      title: 'Oakwood Family & Dental Care | Trusted Local Clinic',
      description:
        'Top-rated local clinic offering gentle care, transparent pricing, most major insurance accepted, and fast online appointment requests.',
    },
    hero: {
      badge: '4.9★ Google Rated • Accepting New Patients',
      headline: 'Trusted Local Healthcare Without Long Wait Times',
      subheadline:
        'Personalized care, transparent pricing, and same-week appointments. Most major PPO insurance plans accepted alongside affordable self-pay options.',
      primaryCta: 'Request an Appointment',
      secondaryCta: 'Call Clinic Now',
      highlights: [
        'Accepting New Patients & Same-Week Visits',
        'Most Major Insurance Plans & HSA/FSA Accepted',
        'Extended Evening & Saturday Hours Available',
      ],
    },
    about: {
      sectionTitle: 'Why Local Families Choose Us',
      heading: 'Modern Care With a Warm, Neighborhood Approach',
      description:
        'We believe patients deserve unhurried visits, clear explanations, and zero surprise bills. From routine checkups to urgent care visits, our team puts your comfort first.',
      stats: [
        { value: '12+ Yrs', label: 'Serving the Community' },
        { value: '5,000+', label: 'Patients Treated' },
        { value: '4.9★', label: 'Google Rating' },
        { value: 'Same Week', label: 'New Patient Slots' },
      ],
      features: [
        {
          title: 'Zero-Rush Appointments',
          detail: 'Dedicated one-on-one time with your doctor so all questions are answered.',
        },
        {
          title: 'Insurance & Transparent Self-Pay',
          detail: 'We verify benefits upfront and offer clear flat-rate options for uninsured patients.',
        },
        {
          title: 'Convenient Free Parking',
          detail: 'Ground-floor accessible entrance with reserved patient parking right outside.',
        },
        {
          title: 'Bilingual Friendly Staff',
          detail: 'Warm front-desk team ready to assist with forms, scheduling, and follow-ups.',
        },
      ],
    },
    servicesTitle: 'Services & Treatments',
    servicesSubtitle: 'Comprehensive care tailored to adults, seniors, and children.',
    services: [
      {
        title: 'New Patient Exam & Consultation',
        price: 'Insurance / Self-Pay',
        description: 'Complete evaluation, digital diagnostics, and a clear personalized care plan.',
        icon: 'shield',
      },
      {
        title: 'Preventive & Wellness Checkups',
        price: 'Most Plans Covered',
        description: 'Routine cleanings, screenings, and preventive care to keep you healthy year-round.',
        icon: 'heart',
      },
      {
        title: 'Same-Day Urgent Care Visits',
        price: 'Walk-Ins Welcome',
        description: 'Reserved daily slots for sudden pain, discomfort, or time-sensitive concerns.',
        icon: 'sparkles',
      },
      {
        title: 'Pain Relief & Restorative Care',
        price: 'Modern Techniques',
        description: 'Gentle, evidence-based procedures focused on lasting comfort and recovery.',
        icon: 'award',
      },
      {
        title: 'Family & Pediatric Care',
        price: 'All Ages Welcome',
        description: 'Kid-friendly visits and attentive care designed for growing families.',
        icon: 'users',
      },
      {
        title: 'Follow-Up & Second Opinions',
        price: 'Flexible Hours',
        description: 'Honest, pressure-free guidance to help you make informed health decisions.',
        icon: 'star',
      },
    ],
    hours: [
      { day: 'Monday – Friday', time: '8:30 AM – 6:00 PM' },
      { day: 'Saturday', time: '9:00 AM – 2:00 PM' },
      { day: 'Sunday', time: 'Closed' },
    ],
    testimonials: [
      {
        name: 'Sarah M.',
        role: 'Verified Patient',
        text: 'Hands down the friendliest clinic in town. Got a same-week appointment, zero wait in the lobby, and everything was explained clearly.',
      },
      {
        name: 'David R.',
        role: 'Local Resident',
        text: 'Clean facility, easy parking, and transparent pricing with my insurance. Truly grateful to have found a doctor who listens.',
      },
      {
        name: 'Elena G.',
        role: 'Parent',
        text: 'Brought my whole family here. The staff made my kids feel completely relaxed from the moment we walked in.',
      },
    ],
    faqs: [
      {
        q: 'Are you currently accepting new patients?',
        a: 'Yes! New patients can usually be seen within the same week. Submit the form below or call us directly.',
      },
      {
        q: 'Which insurance plans do you accept?',
        a: 'We accept most major PPO insurance plans, Medicare (where applicable), HSA/FSA cards, and offer affordable self-pay pricing.',
      },
      {
        q: 'What should I bring to my first appointment?',
        a: 'Please bring a photo ID, your insurance card (if applicable), and a list of any current medications.',
      },
      {
        q: 'Can I request an evening or Saturday slot?',
        a: 'Yes, select your preferred time window in the appointment request form and our front desk will confirm.',
      },
    ],
    contact: {
      formspreeId: '',
      formTitle: 'Request an Appointment',
      formSubtitle: 'Leave your details and preferred time—our front desk will call or text to confirm.',
    },
  },
}
