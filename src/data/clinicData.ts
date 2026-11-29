import type { Treatment, GalleryItem, PatientReview } from '../types';

export const CLINIC_INFO = {
  name: 'The First Impressions',
  subName: 'Dental, Aesthetics & Implant Centre',
  tagline: 'Your Smile. Our Signature.',
  secondaryTagline: 'A Healthy Smile. A Happier You.',
  motto: 'Healthy Teeth | Confident Smiles | Brighter Lives',
  description:
    'Experience comprehensive dental care, advanced oral surgery and aesthetic treatments with a patient-focused approach in the heart of Viman Nagar, Pune.',
  experience: '11 Years of Clinical Experience',
  address: {
    line1: 'Shop No. 7, Ground Floor, Nyati Empress',
    line2: 'Next to Alice in Gelatoland, Opposite Phoenix Mall',
    area: 'Viman Nagar',
    city: 'Pune',
    pincode: '411014',
    state: 'Maharashtra',
    country: 'India',
    fullFormatted:
      'Shop No. 7, Ground Floor, Nyati Empress, Next to Alice in Gelatoland, Opposite Phoenix Mall, Viman Nagar, Pune – 411014, Maharashtra, India.',
  },
  timings: '10:30 AM – 8:30 PM',
  days: 'Monday – Sunday (All 7 Days)',
  phones: [
    { display: '+91 9765469988', raw: '9765469988', whatsapp: '919765469988' },
  ],
  email: 'thefirstimpressionsdental@gmail.com',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Nyati+Empress+Viman+Nagar+Pune+Opposite+Phoenix+Marketcity',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.26127382218!2d73.91424617595304!3d18.562243282539828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c147b8b3a3ab%3A0x4a9d7bb3dcb06579!2sNyati%20Empress%2C%20Viman%20Nagar%2C%20Pune%2C%20Maharashtra%20411014!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
};

export const DOCTOR_INFO = {
  name: 'Dr. Anjali Raheja',
  title: 'Oral & Maxillofacial Surgeon',
  degrees: 'BDS, MDS – Oral & Maxillofacial Surgery',
  experienceYears: '11 Years',
  experienceBadge: '11 Years of Clinical Experience',
  registration: {
    council: 'Maharashtra State Dental Council',
    regNumber: 'A-30471',
    year: '2015',
  },
  education: [
    {
      degree: 'BDS',
      year: '2012',
      institution: 'Rama Dental College Hospital & Research Centre, Kanpur',
    },
    {
      degree: 'MDS – Oral & Maxillofacial Surgery',
      year: '2015',
      institution: 'Rama Dental College Hospital & Research Centre, Kanpur',
    },
  ],
  affiliations: [
    'Ex-Lecturer at MA Rangoonwala Dental College, Pune',
    'Attached to Sane Guruji Hospital, Hadapsar',
    'The First Impression – Dental, Aesthetics & Implant Centre, Viman Nagar',
    'Consultant at Various Dental Clinics in Pune and Nearby Areas',
  ],
  memberships: [
    'Indian Dental Association (IDA), Pune East Branch',
    'Association of Oral & Maxillofacial Surgeons of India (AOMSI)',
  ],
  certifiedCourses: [
    'Certificate of Oral Implantology',
    'Certificate Course of Screening of Oral Cancer',
  ],
  bioStatement:
    'With over a decade of specialized surgical experience, Dr. Anjali Raheja combines surgical precision with facial aesthetic harmony. Her clinical approach emphasizes meticulous pre-operative planning, minimally invasive techniques, and compassionate patient care.',
};

export const TREATMENTS: Treatment[] = [
  // CATEGORY A: ORAL & MAXILLOFACIAL SURGERY (11 items)
  {
    id: 'wisdom-tooth-removal',
    name: 'Wisdom Tooth and Impacted Tooth Removal',
    category: 'oral-surgery',
    categoryLabel: 'Oral & Maxillofacial Surgery',
    shortDescription:
      'Gentle, minimally invasive surgical extraction of third molars and deeply impacted teeth using advanced surgical protocols.',
    fullDescription:
      'Impacted wisdom teeth can cause recurrent pericoronitis, root damage to adjacent molars, cyst formation, and severe jaw discomfort. As an Oral & Maxillofacial Surgeon, Dr. Anjali Raheja performs precise surgical extractions under local anesthesia or sedation, preserving surrounding bone structure and ensuring rapid, comfortable recovery.',
    benefits: [
      'Relief from acute jaw pain and swelling',
      'Protection of adjacent second molars from decay and resorption',
      'Prevention of odontogenic cysts and orthodontic relapse',
      'Minimally invasive piezosurgical and atraumatic techniques',
    ],
    indications: [
      'Pain or tenderness at the back of the jaw',
      'Partially erupted tooth with recurrent gum infections',
      'Impacted teeth threatening adjacent roots or orthodontic alignments',
    ],
    duration: '30 – 45 mins per tooth',
    recoveryNote: 'Mild swelling for 48–72 hours; routine follow-up within 7 days.',
  },
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    category: 'oral-surgery',
    categoryLabel: 'Oral & Maxillofacial Surgery',
    shortDescription:
      'Permanent, bio-compatible titanium and zirconia tooth replacements designed to restore full chewing function and natural smile aesthetics.',
    fullDescription:
      'Dental implants represent the pinnacle of modern restorative dentistry. Using precise 3D radiographic assessment, titanium implants are anchored directly into the jawbone, fusing organically with bone tissue (osseointegration) to support lifelike porcelain or zirconia crowns that look, feel, and function like natural teeth.',
    benefits: [
      'Permanent foundation that halts jawbone resorption',
      'Preserves adjacent healthy teeth without grinding',
      'Restores 100% natural chewing force and speech clarity',
      'Lifelong durability with proper oral hygiene',
    ],
    indications: [
      'Single or multiple missing teeth',
      'Loose or uncomfortable traditional removable dentures',
      'Desire for a fixed, natural tooth replacement',
    ],
    duration: '45 – 60 mins per implant',
    recoveryNote: 'Gentle healing period with minimal post-operative discomfort.',
  },
  {
    id: 'bone-grafting',
    name: 'Bone Grafting',
    category: 'oral-surgery',
    categoryLabel: 'Oral & Maxillofacial Surgery',
    shortDescription:
      'Regenerative bone augmentation procedures to restore jawbone volume and create a solid anchor for dental implants.',
    fullDescription:
      'When teeth have been missing for an extended period or lost to periodontal disease, the underlying alveolar bone naturally atrophies. Advanced bone grafting and guided bone regeneration (GBR) introduce biocompatible bone matrices to stimulate new bone formation, creating sufficient width and height for secure implant placement.',
    benefits: [
      'Restores natural facial contours and prevents sunken facial appearance',
      'Enables patients with low bone density to successfully receive dental implants',
      'Safe, biocompatible regenerative materials',
    ],
    indications: [
      'Insufficient jawbone height or ridge width for implants',
      'Post-extraction socket preservation',
      'Sinus lift requirements for upper molar replacements',
    ],
    duration: '45 – 90 mins',
    recoveryNote: 'Bone maturation typically takes 3 to 6 months prior to implant crown loading.',
  },
  {
    id: 'facial-trauma-management',
    name: 'Facial Trauma and Jaw Fracture Management',
    category: 'oral-surgery',
    categoryLabel: 'Oral & Maxillofacial Surgery',
    shortDescription:
      'Expert diagnosis, reduction, and rigid internal fixation of facial bone injuries, mandible fractures, and maxilla trauma.',
    fullDescription:
      'Traumatic injuries to the face, mandible (lower jaw), or maxilla (upper jaw) require specialized maxillofacial surgical intervention. Dr. Raheja utilizes modern osteosynthesis techniques—including titanium miniplates and screws—to restore precise anatomical occlusion, jaw symmetry, and physiological chewing function.',
    benefits: [
      'Restoration of exact dental bite and mandibular mobility',
      'Minimally invasive incisions designed to hide surgical scars',
      'Comprehensive post-trauma monitoring and rehabilitation',
    ],
    indications: [
      'Road traffic accidents, sports impacts, or accidental falls',
      'Malocclusion or inability to close teeth normally following an injury',
      'Facial swelling, numbness, or visible bone displacement',
    ],
    duration: 'Case-dependent surgical duration',
    recoveryNote: 'Monitored healing with progressive dietary rehabilitation.',
  },
  {
    id: 'cyst-management',
    name: 'Cyst Management',
    category: 'oral-surgery',
    categoryLabel: 'Oral & Maxillofacial Surgery',
    shortDescription:
      'Precision enucleation and marsupialization of jaw cysts to protect surrounding bone and nerve structures.',
    fullDescription:
      'Odontogenic and non-odontogenic cysts develop quietly within the jawbone, often detected on routine panoramic radiographs. If left untreated, they can expand and weaken the jaw. Maxillofacial surgical enucleation cleanly removes the cyst lining while preserving critical adjacent nerves, tooth roots, and structural bone integrity.',
    benefits: [
      'Prevents progressive pathological bone loss and jaw weakness',
      'Complete surgical excision with histological verification',
      'Preservation of inferior alveolar and mental nerves',
    ],
    indications: [
      'Unexplained jaw swelling or radiographic radiolucency',
      'Dentigerous cysts associated with unerupted teeth',
      'Radicular cysts associated with non-vital teeth',
    ],
    duration: '45 – 75 mins',
  },
  {
    id: 'oral-biopsies',
    name: 'Oral Biopsies',
    category: 'oral-surgery',
    categoryLabel: 'Oral & Maxillofacial Surgery',
    shortDescription:
      'Gentle tissue sampling and histological diagnostic analysis of mucosal lesions, growths, and suspicious oral patches.',
    fullDescription:
      'An oral biopsy involves taking a small, carefully chosen sample of oral tissue for microscopic examination by an accredited oral pathologist. It provides a definitive, scientific diagnosis for white or red lesions, ulcers that fail to heal, or unusual growths in the gums, tongue, or palate.',
    benefits: [
      'Definitive diagnostic certainty for clinical peace of mind',
      'Performed swiftly under mild local anesthesia',
      'Essential protocol for early detection and targeted therapy',
    ],
    indications: [
      'Oral ulcers persisting for more than 14 days',
      'Leukoplakia (white patches) or Erythroplakia (red patches)',
      'Unexplained nodules or persistent swelling in oral tissues',
    ],
    duration: '20 – 30 mins',
  },
  {
    id: 'oral-cancer-screening',
    name: 'Screening and Treatment of Oral Cancers',
    category: 'oral-surgery',
    categoryLabel: 'Oral & Maxillofacial Surgery',
    shortDescription:
      'Comprehensive clinical screening, early diagnostic evaluation, and specialized management of oral malignancies.',
    fullDescription:
      'Early detection is the single most vital factor in the effective treatment of oral cancer. Certified in oral cancer screening, Dr. Anjali Raheja performs thorough systematic evaluations of the lips, tongue, floor of mouth, cheeks, and lymph nodes, orchestrating immediate diagnostic and surgical pathways when indicated.',
    benefits: [
      'High-precision visual and tactile diagnostic protocol',
      'Early identification significantly improves clinical prognosis',
      'Guidance through multimodal medical and surgical care pathways',
    ],
    indications: [
      'History of tobacco, gutka, betel nut, or alcohol use',
      'Persistent non-healing ulcers, bleeding spots, or numbness',
      'Difficulty chewing, swallowing, or moving the jaw/tongue',
    ],
    duration: '15 – 30 mins clinical evaluation',
  },
  {
    id: 'precancerous-lesions',
    name: 'Management of Precancerous Oral Lesions',
    category: 'oral-surgery',
    categoryLabel: 'Oral & Maxillofacial Surgery',
    shortDescription:
      'Therapeutic intervention, medical management, and surveillance for Leukoplakia, Erythroplakia, and Oral Submucous Fibrosis (OSMF).',
    fullDescription:
      'Oral submucous fibrosis (OSMF) and leukoplakia are common conditions that cause reduced mouth opening, burning sensations with spicy foods, and tissue stiffness. Specialized medical and surgical management helps halt disease progression, relieve symptoms, and restore oral elasticity.',
    benefits: [
      'Customized medical regimens and intralesional therapies',
      'Systematic photo-documentation and follow-up protocol',
      'Restoration of functional mouth opening and patient comfort',
    ],
    indications: [
      'Restricted mouth opening or difficulty eating',
      'Burning sensation in oral mucosa while consuming food',
      'Blanched, fibrous bands palpable inside cheek tissues',
    ],
    duration: '30 mins consultation & treatment plan',
  },
  {
    id: 'paediatric-maxillofacial-trauma',
    name: 'Paediatric Maxillofacial Trauma',
    category: 'oral-surgery',
    categoryLabel: 'Oral & Maxillofacial Surgery',
    shortDescription:
      'Gentle, specialized emergency and surgical care for children with dental injuries, alveolar fractures, and facial trauma.',
    fullDescription:
      'Children require specialized maxillofacial care because their facial bones and dental tooth buds are actively developing. Dr. Raheja utilizes conservative, child-friendly approaches designed to preserve developing permanent teeth, avoid interference with facial growth centers, and keep young patients calm and comfortable.',
    benefits: [
      'Protects underlying developing permanent tooth buds',
      'Compassionate, calming treatment environment',
      'Prevents long-term developmental growth disturbances',
    ],
    indications: [
      'Falls, playground accidents, or sports injuries affecting a child’s mouth',
      'Displaced, loose, or knocked-out primary or permanent teeth',
      'Suspected chin impact or jaw joint injury',
    ],
    duration: '30 – 60 mins',
  },
  {
    id: 'dentoalveolar-surgery',
    name: 'Dentoalveolar Surgery',
    category: 'oral-surgery',
    categoryLabel: 'Oral & Maxillofacial Surgery',
    shortDescription:
      'Advanced surgical procedures involving teeth, roots, supporting alveolar bone, and gingival attachments.',
    fullDescription:
      'Dentoalveolar surgery encompasses root amputations, apicoectomies (endodontic microsurgery to remove persistent apical infections), frenectomies, pre-prosthetic ridge contouring (alveoloplasty), and surgical exposure of impacted canines for orthodontic alignment.',
    benefits: [
      'Saves natural teeth when traditional root canals cannot resolve deep infections',
      'Creates an ideal anatomical foundation for comfortable dentures or bridges',
      'Relieves tongue-tie and high muscle pull on gums',
    ],
    indications: [
      'Persistent periapical infection around root tips',
      'Tight frenum causing gaps or gum recession',
      'Irregular bone spurs preventing denture seating',
    ],
    duration: '30 – 50 mins',
  },
  {
    id: 'medically-compromised-extractions',
    name: 'Medically Compromised Patient Extractions',
    category: 'oral-surgery',
    categoryLabel: 'Oral & Maxillofacial Surgery',
    shortDescription:
      'Safe, monitored dental extractions for patients with diabetes, cardiac conditions, hypertension, or blood thinners.',
    fullDescription:
      'Patients undergoing anticoagulant therapy, those with poorly controlled hypertension, diabetes, renal conditions, or cardiac stents require specialized surgical oversight. As an MDS in Oral & Maxillofacial Surgery, Dr. Raheja tailors local anesthetic choices, implements meticulous local hemostatic protocols, and liaises with treating physicians when required.',
    benefits: [
      'Rigorous pre-operative vital sign and medication analysis',
      'Advanced local hemostasis measures (sutures, gelatin sponges, tranexamic acid)',
      'Peace of mind for seniors and patients with chronic health conditions',
    ],
    indications: [
      'Patients on Aspirin, Clopidogrel, Warfarin, or NOACs',
      'Patients with hypertension, cardiovascular stents, or diabetes',
      'Seniors requiring extractions with medical precautions',
    ],
    duration: '30 – 45 mins',
  },

  // CATEGORY B: GENERAL DENTISTRY (10 items)
  {
    id: 'consultation-diagnosis',
    name: 'Consultation and Diagnosis',
    category: 'general',
    categoryLabel: 'General Dentistry',
    shortDescription:
      'Thorough clinical assessment, digital imaging review, and clear, transparent treatment planning tailored to your goals.',
    fullDescription:
      'Every transformative smile begins with a dedicated, unhurried consultation. We inspect each tooth, evaluate your periodontal health, analyze jaw joint biomechanics, and listen carefully to your goals. You will receive an honest, transparent breakdown of your oral health with clear treatment options.',
    benefits: [
      'Detailed, unhurried examination of teeth, gums, and bite',
      'Clear digital explanations and zero aggressive sales pressure',
      'Personalized written roadmap for your oral health',
    ],
    indications: [
      'First-time clinic visitors or routine 6-month wellness visits',
      'Seeking a trustworthy second opinion on proposed dental treatments',
      'Unexplained toothache, sensitivity, or aesthetic concerns',
    ],
    duration: '30 mins',
  },
  {
    id: 'scaling-polishing',
    name: 'Scaling and Polishing',
    category: 'general',
    categoryLabel: 'General Dentistry',
    shortDescription:
      'Ultrasonic plaque and calculus removal, stain elimination, and enamel polishing for vibrant oral wellness.',
    fullDescription:
      'Even diligent brushing cannot reach deep tartar deposits that build up along the gum line. Our gentle ultrasonic scaling painlessly lifts calculus, bacteria, and external coffee/tea stains, followed by a fine polishing paste that leaves your teeth smooth, lustrous, and resistant to plaque accumulation.',
    benefits: [
      'Prevents gum bleeding, gingivitis, and periodontitis',
      'Eliminates persistent bad breath (halitosis)',
      'Instantly removes surface stains for a noticeably cleaner smile',
    ],
    indications: [
      'Recommended every 6 months for all adults and teens',
      'Gums that bleed when brushing or flossing',
      'Visible yellow or brown tartar buildup behind lower front teeth',
    ],
    duration: '30 – 45 mins',
  },
  {
    id: 'fillings',
    name: 'Fillings',
    category: 'general',
    categoryLabel: 'General Dentistry',
    shortDescription:
      'Seamless tooth-colored composite restorations that blend imperceptibly with your natural enamel.',
    fullDescription:
      'We utilize modern, mercury-free composite resins that chemically bond directly to tooth enamel. Each filling is sculpted to mirror the natural anatomy, cusps, and shade of your tooth, halting decay while preserving maximum natural tooth structure.',
    benefits: [
      '100% tooth-colored, seamless match with existing enamel',
      'Mercury-free, biocompatible resin formulation',
      'Preserves maximum natural healthy tooth structure',
    ],
    indications: [
      'Cavities detected on examination or x-rays',
      'Sensitivity to sweets, cold drinks, or air',
      'Replacement of old, chipped, or discolored amalgam fillings',
    ],
    duration: '30 – 40 mins per tooth',
  },
  {
    id: 'root-canal-treatment',
    name: 'Root Canal Treatment',
    category: 'general',
    categoryLabel: 'General Dentistry',
    shortDescription:
      'Pain-free rotary endodontic therapy designed to eliminate infection and save your natural tooth from extraction.',
    fullDescription:
      'When deep decay or trauma reaches the inner pulp of a tooth, root canal treatment is the gold standard to relieve severe toothache and rescue the tooth. Utilizing digital apex locators and flexible rotary nickel-titanium instruments, the infected pulp is gently cleared, sterilized, and hermetically sealed.',
    benefits: [
      'Immediate relief from throbbing, unbearable toothache',
      'Saves your natural tooth, avoiding the need for an extraction and bridge',
      'Performed with advanced rotary tech for smooth, comfortable sessions',
    ],
    indications: [
      'Severe, lingering tooth pain triggered by hot or cold food',
      'Pain when chewing or touching the affected tooth',
      'Pimple-like swelling on the gums adjacent to a tooth',
    ],
    duration: '1 – 2 sessions (45 mins each)',
  },
  {
    id: 'crowns-bridges',
    name: 'Crowns and Bridges',
    category: 'general',
    categoryLabel: 'General Dentistry',
    shortDescription:
      'Custom-crafted Zirconia and E-max ceramic restorations that restore strength, durability, and lifelike aesthetics.',
    fullDescription:
      'Following a root canal or extensive fracture, a crown provides 360-degree reinforcement to prevent tooth fracture. A dental bridge uses adjacent teeth as anchor points to seamlessly replace missing teeth. We employ precision CAD/CAM engineered ceramic and monolithic zirconia for unmatched strength and optical translucency.',
    benefits: [
      'Restores heavy chewing strength to weakened teeth',
      'Custom color-matched to your surrounding natural dentition',
      'CAD/CAM digital accuracy for a snug, hygienic marginal fit',
    ],
    indications: [
      'Teeth treated with root canal therapy needing reinforcement',
      'Severely fractured, cracked, or heavily restored teeth',
      'Replacing one or more missing teeth without removable plates',
    ],
    duration: '2 appointments across 5–7 days',
  },
  {
    id: 'dentures',
    name: 'Dentures',
    category: 'general',
    categoryLabel: 'General Dentistry',
    shortDescription:
      'Ergonomically designed partial and complete removable prostheses engineered for comfortable speech, chewing, and natural facial fullness.',
    fullDescription:
      'Custom full and partial dentures restore quality of life for patients with extensive tooth loss. Our prostheses are crafted with premium acrylic resins, flexible polymers (Cast Partial or Valplast), and anatomically sculpted teeth that recreate the appearance of natural gums and smile contours.',
    benefits: [
      'Restores facial vertical height and lip fullness',
      'Enables comfortable chewing of everyday meals',
      'Lightweight, durable, and easily cleansable',
    ],
    indications: [
      'Multiple or all teeth missing in the upper or lower arch',
      'Seeking an economical, non-surgical tooth replacement option',
    ],
    duration: '3 – 4 clinical visits for precise impressions and bite trials',
  },
  {
    id: 'implant-retained-dentures',
    name: 'Implant-Retained Dentures',
    category: 'general',
    categoryLabel: 'General Dentistry',
    shortDescription:
      'Rock-solid stability for full-arch dentures snapped securely onto 2 to 4 dental implants.',
    fullDescription:
      'For individuals tired of slipping, rocking lower dentures or messy adhesives, implant-retained overdentures provide revolutionary stability. Strategically placed dental implants anchor the denture via precision attachments (such as Locator or Ball abutments), allowing the denture to snap firmly in place.',
    benefits: [
      'Zero slippage or embarrassing movement while eating or speaking',
      'Eliminates gum sores caused by shifting traditional dentures',
      'Significantly higher chewing power than conventional dentures',
    ],
    indications: [
      'Loose lower dentures that lift while talking or swallowing',
      'Desire for a secure full-arch solution with fewer implants',
    ],
    duration: 'Staged treatment over 3 – 5 months',
  },
  {
    id: 'complete-partial-rehabilitation',
    name: 'Complete and Partial Rehabilitation',
    category: 'general',
    categoryLabel: 'General Dentistry',
    shortDescription:
      'Comprehensive full-mouth reconstruction uniting occlusal science, periodontal health, and restorative artistry.',
    fullDescription:
      'Full mouth rehabilitation addresses patients with severely worn, broken down, or missing teeth, collapsed bite vertical dimension, or chronic TMJ strain. By harmonizing jaw joint kinematics with ceramic restorations and implants, we rebuild both aesthetic perfection and functional masticatory harmony.',
    benefits: [
      'Total restoration of collapsed facial height and facial rejuvenation',
      'Corrects traumatic bites that cause jaw clicking and headaches',
      'Long-term durability backed by rigorous occlusal planning',
    ],
    indications: [
      'Severe tooth wear from acid erosion or chronic night grinding (bruxism)',
      'Multiple decayed, fractured, or missing teeth across both jaws',
    ],
    duration: 'Customized phased treatment plan',
  },
  {
    id: 'aesthetic-dentistry',
    name: 'Aesthetic Dentistry',
    category: 'general',
    categoryLabel: 'General Dentistry',
    shortDescription:
      'Veneers, teeth whitening, composite bonding, and smile makeovers tailored to your facial symmetry.',
    fullDescription:
      'Aesthetic dentistry harmonizes the shape, proportion, color, and alignment of your teeth. From ultra-thin porcelain veneers that mask intrinsic discolouration and gaps, to in-office laser whitening that brightens enamel by several shades, every treatment is calibrated to your natural facial contours.',
    benefits: [
      'Instant confidence boost when speaking, laughing, and photographing',
      'Ultra-thin porcelain veneers with minimal enamel preparation',
      'Safe, enamel-friendly whitening protocols',
    ],
    indications: [
      'Stubborn deep coffee, tea, or fluorosis stains',
      'Gaps (diastemas), minor crowding, or chipped edges',
      'Desire for a bright, camera-ready signature smile',
    ],
    duration: '1 – 3 visits',
  },
  {
    id: 'preventive-paediatric-care',
    name: 'Preventive and Paediatric Dental Care',
    category: 'general',
    categoryLabel: 'General Dentistry',
    shortDescription:
      'Gentle fluoride applications, fissure sealants, habit breaking, and positive dental experiences for young smiles.',
    fullDescription:
      'Creating positive associations with dental health during childhood lays the foundation for a lifetime of healthy teeth. We offer painless preventive treatments including pit-and-fissure sealants that shield vulnerable deep grooves from cavities, topical fluoride varnishes, and friendly guidance for parents on diet and brushing habits.',
    benefits: [
      'Shields cavity-prone molars with non-invasive sealant barriers',
      'Nurtures a fear-free, comfortable relationship with dentistry',
      'Monitors early jaw and dental eruption patterns',
    ],
    indications: [
      'Children aged 1 year and older for routine checkups',
      'Deep grooves in newly erupted 6-year and 12-year molars',
      'Thumb sucking, mouth breathing, or early cavity risks',
    ],
    duration: '30 mins',
  },

  // CATEGORY C: AESTHETIC PROCEDURES (3 items)
  {
    id: 'blepharoplasty',
    name: 'Blepharoplasty (Eye Fat Removal)',
    category: 'aesthetics',
    categoryLabel: 'Aesthetic Procedures',
    shortDescription:
      'Refined aesthetic eyelid surgery to remove puffiness, excess skin, and herniated fat bags for a youthful, well-rested appearance.',
    fullDescription:
      'Blepharoplasty is a delicate surgical procedure performed to contour the upper or lower eyelids. As an Oral & Maxillofacial Surgeon with detailed training in facial anatomy, Dr. Anjali Raheja performs precise fat transposition and excision through subtle, concealed incisions, rejuvenating the periorbital zone while preserving natural eyelid dynamics.',
    benefits: [
      'Alleviates tired-looking, heavy eyelid hoods and under-eye bags',
      'Subtle, naturally rejuvenated appearance without an over-pulled look',
      'Concealed incisions along natural skin creases or inside the eyelid',
      'Can improve superior visual field obstructed by drooping upper lids',
    ],
    indications: [
      'Persistent puffy bags beneath the lower eyelids',
      'Excess, drooping upper eyelid skin that impairs appearance or vision',
      'Desire for a rested, refreshed, and vibrant eye aesthetic',
    ],
    duration: '60 – 90 mins under local anesthesia with sedation',
    recoveryNote: 'Mild bruising resolves within 7–10 days; suture removal at 5–7 days.',
  },
  {
    id: 'otoplasty',
    name: 'Otoplasty (Ear Correction Surgery)',
    category: 'aesthetics',
    categoryLabel: 'Aesthetic Procedures',
    shortDescription:
      'Surgical reshaping, pinning, and symmetrical repositioning of prominent or disproportionate ears.',
    fullDescription:
      'Otoplasty reshapes the auricular cartilage to bring protruding ears into natural proportion with the head and facial profile. Incisions are discreetly placed behind the ear fold. Cartilage scoring and permanent internal sutures sculpt the antihelical fold and reduce conchal prominence with long-lasting, symmetrical results.',
    benefits: [
      'Restores balanced, natural facial proportions',
      'Inconspicuous incisions hidden entirely in the posterior ear crease',
      'Permanent anatomical correction with high patient satisfaction',
      'Suitable for adults and young individuals seeking ear symmetry',
    ],
    indications: [
      'Ears protruding noticeably from the sides of the head',
      'Asymmetrical ear shape or size causing self-consciousness',
      'Stretched or torn earlobes from heavy jewelry',
    ],
    duration: '60 – 90 mins',
    recoveryNote: 'Headband support for 1–2 weeks; resume light activities in 3–5 days.',
  },
  {
    id: 'botox-fillers',
    name: 'Botox and Fillers',
    category: 'aesthetics',
    categoryLabel: 'Aesthetic Procedures',
    shortDescription:
      'Therapeutic and aesthetic facial neuromodulators and dermal fillers performed by a maxillofacial surgeon for facial rejuvenation, gummy smile correction, and TMJ relief.',
    fullDescription:
      'Botox and dermal fillers provide both aesthetic facial rejuvenation and therapeutic relief. As an Oral & Maxillofacial Surgeon, Dr. Anjali Raheja possesses deep anatomical knowledge of facial musculature, nerve pathways, and vascular dynamics, ensuring precise, safe administration for softening dynamic expression lines, treating gummy smiles, alleviating TMJ/bruxism jaw clenching, and subtly restoring natural lip fullness and facial contours.',
    benefits: [
      'Administered by a qualified maxillofacial surgeon with specialized facial anatomy expertise',
      'Smooths dynamic forehead lines, frown furrows, and crow’s feet',
      'Therapeutic relief for severe TMJ jaw clenching and night teeth grinding (bruxism)',
      'Subtle, natural lip contouring and perioral rejuvenation without an overfilled look',
    ],
    indications: [
      'Dynamic facial wrinkles, forehead creases, or crow’s feet',
      'Excessive gummy smile or downturned oral commissures',
      'Jaw pain, headaches, or teeth grinding from masseter hypertrophy',
    ],
    recoveryNote: 'Quick 15–20 minute in-office procedure with zero downtime.',
  },
  {
    id: 'smile-enhancement-facial-aesthetics',
    name: 'Smile Enhancement and Facial Aesthetics',
    category: 'aesthetics',
    categoryLabel: 'Aesthetic Procedures',
    shortDescription:
      'Comprehensive facial analysis harmonizing smile line dynamics, lip posture, and facial contour proportions.',
    fullDescription:
      'A truly captivating smile does not exist in isolation—it exists in intimate harmony with the lips, chin, nasolabial lines, and facial muscle dynamics. Combining maxillofacial structural expertise with aesthetic finesse, this procedure evaluates the golden ratio of your face to align dental display, gingival balance, and perioral softness.',
    benefits: [
      'Holistic approach uniting dental beauty with facial symmetry',
      'Eliminates excessive gummy smiles with subtle contouring',
      'Enhances natural lip drape and lower-face definition',
    ],
    indications: [
      'Excessive gum display when smiling (gummy smile)',
      'Asymmetric smile elevation or inverted smile lines',
      'Patients desiring comprehensive smile and facial profile alignment',
    ],
    recoveryNote: 'Gentle, personalized aesthetic contouring session.',
  },

  // CATEGORY D: ORTHODONTIC SOLUTIONS (4 items)
  {
    id: 'invisalign-aligners',
    name: 'Invisalign® Aligners',
    category: 'orthodontics',
    categoryLabel: 'Orthodontic Solutions',
    shortDescription:
      'World-leading clear aligner system utilizing SmartTrack® material for virtually invisible, comfortable tooth straightening.',
    fullDescription:
      'Invisalign® clear aligners represent the gold standard in invisible orthodontic technology. Using precise 3D digital scans and computerized treatment simulation, a custom series of removable, medical-grade clear aligners gradually moves your teeth into ideal alignment without metal brackets, wires, or dietary restrictions.',
    benefits: [
      'Virtually invisible clear aligners for supreme aesthetic confidence',
      'Completely removable for unhindered eating, brushing, and flossing',
      'Digital 3D simulation reveals your finished smile before you even start',
      'Comfortable smooth edges engineered with patented SmartTrack® material',
    ],
    indications: [
      'Crowded, overlapping, or crooked teeth',
      'Gaps and spacing between teeth',
      'Mild to moderate overbites, underbites, and crossbites',
    ],
    recoveryNote: 'Wear 20–22 hours daily; switch trays every 1–2 weeks as directed.',
  },
  {
    id: 'illusion-aligners',
    name: 'Illusion Aligners',
    category: 'orthodontics',
    categoryLabel: 'Orthodontic Solutions',
    shortDescription:
      'High-precision, discreet clear aligners designed for predictable tooth movement and comfortable aesthetic correction.',
    fullDescription:
      'Illusion Aligners provide an advanced, patient-centric clear aligner solution crafted with multi-layered dental polymers. Designed for predictable force delivery and crystal-clear transparency, they correct alignment irregularities efficiently while maintaining an unnoticeable appearance during professional and social interactions.',
    benefits: [
      'Ultra-clear optical aesthetics that blend seamlessly with teeth',
      'Removable convenience with zero dietary restrictions',
      'Tailored treatment staging for predictable orthodontic outcomes',
    ],
    indications: [
      'Adults and teens seeking discreet orthodontic alignment',
      'Mild to moderate teeth spacing and anterior crowding',
      'Orthodontic relapse from previous traditional braces',
    ],
    recoveryNote: 'Custom fit with progressive tray wear and routine clinical monitoring.',
  },
  {
    id: 'ceramic-braces',
    name: 'Ceramic Braces (Tooth-Coloured Braces)',
    category: 'orthodontics',
    categoryLabel: 'Orthodontic Solutions',
    shortDescription:
      'Translucent, tooth-colored ceramic brackets that blend naturally with your enamel while delivering complete orthodontic precision.',
    fullDescription:
      'Ceramic braces combine the formidable biomechanical control of traditional fixed braces with discreet cosmetic appeal. Crafted from translucent polycrystalline ceramic material that matches the natural shade of your enamel, they are highly stain-resistant and ideal for complex malocclusions where fixed orthodontic precision is required.',
    benefits: [
      'Discreet, tooth-colored brackets that blend with your natural smile',
      'Superior control for complex bite corrections and severe rotations',
      'Stain-resistant ceramic formulation maintaining aesthetic clarity',
    ],
    indications: [
      'Complex orthodontic corrections requiring precise root torque',
      'Patients desiring fixed braces with subtle, low-profile aesthetics',
      'Severe crowding, deep bites, or complex tooth repositioning',
    ],
    recoveryNote: 'Routine adjustment visits every 4–6 weeks.',
  },
  {
    id: 'metal-braces',
    name: 'Metal Braces',
    category: 'orthodontics',
    categoryLabel: 'Orthodontic Solutions',
    shortDescription:
      'Time-tested, reliable high-grade stainless steel orthodontic brackets delivering optimal alignment control and durability.',
    fullDescription:
      'Traditional metal braces remain one of the most reliable and effective orthodontic treatments available. Utilizing compact, low-profile stainless steel brackets and flexible memory-alloy archwires, they correct severe tooth crowding, malocclusions, and bite misalignments with maximum clinical efficiency and structural resilience.',
    benefits: [
      'Unmatched durability and clinical versatility for all orthodontic cases',
      'Most cost-effective orthodontic correction method',
      'Modern low-profile mini-brackets for enhanced patient comfort',
    ],
    indications: [
      'Severe crowding, spacing, or complex jaw skeletal bite discrepancies',
      'Children, teens, and adults seeking robust orthodontic correction',
    ],
    recoveryNote: 'Routine adjustment visits every 4–6 weeks.',
  },
];

export const WHY_CHOOSE_US_ITEMS = [
  {
    id: '1',
    number: '01',
    title: 'Specialist Oral & Maxillofacial Surgical Expertise',
    description:
      'Directed by Dr. Anjali Raheja (MDS), a certified specialist in Oral & Maxillofacial Surgery, ensuring advanced diagnostic insight and surgical mastery for both complex surgical cases and routine procedures.',
  },
  {
    id: '2',
    number: '02',
    title: '11 Years of Clinical Experience',
    description:
      'Over a decade of hands-on surgical and clinical excellence across leading hospitals and clinics in Pune, bringing seasoned clinical judgment and refined gentle techniques to every patient.',
  },
  {
    id: '3',
    number: '03',
    title: 'Comprehensive Dental Care',
    description:
      'From preventive checkups and pain-free root canals to full-mouth dental rehabilitations, we cater to every member of your family with uncompromised clinical quality.',
  },
  {
    id: '4',
    number: '04',
    title: 'Advanced Dental Implant Solutions',
    description:
      'Utilizing 3D surgical planning, precision titanium implant systems, and guided bone regeneration to restore missing teeth with permanent, natural-looking confidence.',
  },
  {
    id: '5',
    number: '05',
    title: 'Modern and Comfortable Treatment Rooms',
    description:
      'A boutique clinical ambiance inside Nyati Empress, Viman Nagar, designed with ergonomic chairs, ambient lighting, and hospital-grade sterilization protocols to eliminate dental anxiety.',
  },
  {
    id: '6',
    number: '06',
    title: 'Patient-Focused Treatment Planning',
    description:
      'Every smile is unique. We provide transparent diagnostic assessments, clearly explaining every step without pressure, and customizing treatment pathways to your lifestyle and budget.',
  },
  {
    id: '7',
    number: '07',
    title: 'Dental and Aesthetic Services Under One Roof',
    description:
      'The rare advantage of receiving both comprehensive dental treatments and specialized facial aesthetic procedures (such as blepharoplasty and smile enhancement) in one integrated centre.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  // --- TOP 3 CLINIC SANCTUARY SPACES (ALWAYS FIRST) ---
  {
    id: 'gal-suite-1',
    title: 'Executive Operatory Suite',
    category: 'suites',
    categoryLabel: 'Consultation & Suites',
    imageUrl: '/assets/gallery/executive-operatory-suite.jpg',
    isCarousel: false,
    description:
      'Comfortable, state-of-the-art dental operatory at Nyati Empress engineered with ambient natural lighting and advanced ergonomic patient positioning.',
  },
  {
    id: 'gal-cred-1',
    title: 'State Dental Council Registration & Accreditations Wall',
    category: 'credentials',
    categoryLabel: 'Doctor Accreditations',
    imageUrl: '/assets/gallery/doctor-credentials-accreditation-wall.jpg',
    isCarousel: false,
    description:
      'Dr. Anjali Raheja’s verified Maharashtra State Dental Council registration (A-30471), AOMSI maxillofacial surgery certifications, and facial aesthetics fellowship credentials.',
  },
  {
    id: 'gal-suite-2',
    title: 'Executive Consultation & Diagnostic Desk',
    category: 'suites',
    categoryLabel: 'Consultation & Suites',
    imageUrl: '/assets/gallery/executive-consultation-suite.jpg',
    isCarousel: false,
    description:
      'Dedicated doctor consultation area equipped with interactive anatomical jaw models for transparent patient counseling, digital imaging, and customized treatment planning.',
  },

  // --- THOROUGHLY SHUFFLED: CLINICAL CASES INTERLEAVED WITH CLINIC SPACES & TECHNOLOGY ---
  {
    id: 'case-1',
    title: 'Cosmetic Anterior Smile Makeover',
    category: 'clinical',
    categoryLabel: 'Cosmetic Dentistry',
    imageUrl: '/assets/gallery/clinical/1-pre.jpeg',
    isBeforeAfter: true,
    isCarousel: false,
    description:
      'Pre- and post-treatment photographic comparison demonstrating aesthetic smile enhancement, anterior alignment correction, and shade restoration.',
    slides: [
      {
        id: 'case-1-s1',
        title: 'Pre & Post',
        description: 'Direct side-by-side comparison of pre-operative enamel wear and post-operative aesthetic smile restoration.',
        compositeUrl: '/assets/gallery/clinical/case-1-composite-before-after.jpg',
        images: [
          { url: '/assets/gallery/clinical/1-pre.jpeg', label: 'PRE-TREATMENT • Enamel Wear & Misalignment' },
          { url: '/assets/gallery/clinical/1-post.jpeg', label: 'POST-TREATMENT • Restored Aesthetic Smile' },
        ],
      },
    ],
  },
  {
    id: 'gal-proc-1',
    title: 'Sterile Clinical Procedure & Patient Care',
    category: 'procedures',
    categoryLabel: 'Clinical Procedures',
    imageUrl: '/assets/gallery/clinical-procedure.jpg',
    isCarousel: false,
    description:
      'Dr. Anjali Raheja and surgical team performing precision treatment adhering to stringent hospital-grade infection control and sterilization protocols.',
  },
  {
    id: 'case-2',
    title: 'Full Mouth Rehabilitation & Occlusal Reconstruction',
    category: 'clinical',
    categoryLabel: 'Full Mouth Rehabilitation',
    imageUrl: '/assets/gallery/clinical/2-pre.jpeg',
    isCarousel: true,
    description:
      'Comprehensive full-mouth rehabilitation restoring collapsed vertical dimension, masticatory function, and complete dental arch aesthetics.',
    slides: [
      {
        id: 'case-2-s1',
        title: 'Pre',
        description: 'Severely worn dentition with collapsed bite and compromised function.',
        compositeUrl: '/assets/gallery/clinical/2-pre.jpeg',
        images: [
          { url: '/assets/gallery/clinical/2-pre.jpeg', label: 'PRE-OP • Severe Dental Attrition & Loss of Vertical Dimension' },
        ],
      },
      {
        id: 'case-2-s2',
        title: 'Post',
        description: 'Completed rehabilitation displaying restored upper/lower arches and balanced smile harmony.',
        compositeUrl: '/assets/gallery/clinical/case-2-slide-2-post.jpg',
        images: [
          { url: '/assets/gallery/clinical/2-post-1.jpeg', label: 'POST-OP 1 • Restored Occlusal Arch & Dental Contours' },
          { url: '/assets/gallery/clinical/2-post-2.jpeg', label: 'POST-OP 2 • Frontal Smile Alignment & Balanced Bite' },
        ],
      },
    ],
  },
  {
    id: 'gal-diag-1',
    title: 'Digital RVG & Portable X-Ray Unit',
    category: 'diagnostics',
    categoryLabel: 'Digital Diagnostics',
    imageUrl: '/assets/gallery/digital-rvg-xray.jpg',
    isCarousel: false,
    description:
      'High-resolution digital radiovisiography sensor, handheld portable low-radiation X-ray system, and UV chamber for instantaneous chairside diagnostics.',
  },
  {
    id: 'case-6',
    title: 'Surgical Exposure & Strategic Extraction for Braces',
    category: 'clinical',
    categoryLabel: 'Orthodontic Oral Surgery',
    imageUrl: '/assets/gallery/clinical/6-pre-1.jpeg',
    isCarousel: true,
    description:
      'Multidisciplinary surgical exposure and strategic extraction sequence facilitating unhindered orthodontic alignment and dental arch decompensation.',
    slides: [
      {
        id: 'case-6-s1',
        title: 'Pre',
        description: 'Diagnostic radiographic impaction localization and clinical dental arch crowding assessment.',
        compositeUrl: '/assets/gallery/clinical/case-6-slide-1-pre-xray.jpg',
        images: [
          { url: '/assets/gallery/clinical/6-xray.jpeg', label: 'DIAGNOSTIC X-RAY • Localizing Impacted Canine Roots' },
          { url: '/assets/gallery/clinical/6-pre-1.jpeg', label: 'PRE-OP VIEW 1 • Impaction & Arch Crowding' },
          { url: '/assets/gallery/clinical/6-pre-2.jpeg', label: 'PRE-OP VIEW 2 • Lateral Arch Assessment' },
        ],
      },
      {
        id: 'case-6-s2',
        title: 'Surgery',
        description: 'Mucoperiosteal flap elevation, surgical exposure, and extracted supernumerary tooth specimen.',
        compositeUrl: '/assets/gallery/clinical/case-6-slide-2-surgery-tooth.jpg',
        images: [
          { url: '/assets/gallery/clinical/6-sur-1.jpeg', label: 'SURGICAL PHASE 1 • Flap Elevation & Bone Debridement' },
          { url: '/assets/gallery/clinical/6-sur-2.jpeg', label: 'SURGICAL PHASE 2 • Exposure of Impacted Crown' },
          { url: '/assets/gallery/clinical/6-tooth.jpeg', label: 'TOOTH SPECIMEN • Surgically Removed Impacted Tooth' },
        ],
      },
    ],
  },
  {
    id: 'gal-suite-4',
    title: 'Advanced Chairside Digital Imaging Operatory',
    category: 'suites',
    categoryLabel: 'Consultation & Suites',
    imageUrl: '/assets/gallery/chairside-imaging-operatory.jpg',
    isCarousel: false,
    description:
      'Fully equipped treatment station featuring chairside monitor display for real-time patient education, intraoral imaging, and transparent diagnosis.',
  },
  {
    id: 'case-4',
    title: 'Facial Aesthetics: Clinical Botox & Dermal Contouring',
    category: 'clinical',
    categoryLabel: 'Facial Aesthetics',
    imageUrl: '/assets/gallery/clinical/4.jpeg',
    isCarousel: false,
    description:
      'Specialized facial aesthetics clinical protocol mapping anatomical landmarks for targeted botulinum toxin and dermal filler administration.',
    slides: [
      {
        id: 'case-4-s1',
        title: 'Clinical Mapping',
        description: 'Detailed anatomical assessment for safe, natural-looking therapeutic and cosmetic facial rejuvenation.',
        compositeUrl: '/assets/gallery/clinical/4.jpeg',
        images: [
          { url: '/assets/gallery/clinical/4.jpeg', label: 'CLINICAL MAPPING • Neuromodulator & Dermal Injection Landmarks' },
        ],
      },
    ],
  },
  {
    id: 'gal-steril-1',
    title: 'Class-B Vacuum Autoclave & Sterilization Suite',
    category: 'sterilization',
    categoryLabel: 'Sterilization & Safety',
    imageUrl: '/assets/gallery/class-b-autoclave.jpg',
    isCarousel: false,
    description:
      'Medical-grade Class-B vacuum autoclave and sterile packaging station guaranteeing 100% elimination of pathogens across all clinical instruments.',
  },
  {
    id: 'case-7',
    title: 'Lingual Frenectomy: Complete Tongue-Tie Release Sequence',
    category: 'clinical',
    categoryLabel: 'Oral Surgery & Minor Procedures',
    imageUrl: '/assets/gallery/clinical/7-pre.jpeg',
    isCarousel: true,
    description:
      'Surgical release of restrictive lingual frenulum (ankyloglossia) under local anesthesia, restoring full tongue mobility, speech phonetics, and swallowing function.',
    slides: [
      {
        id: 'case-7-s1',
        title: 'Pre',
        description: 'Severe restrictive lingual frenulum restricting tongue elevation and speech articulation.',
        compositeUrl: '/assets/gallery/clinical/7-pre.jpeg',
        images: [
          { url: '/assets/gallery/clinical/7-pre.jpeg', label: 'PRE-OP • Severe Tongue-Tie Restricting Elevation' },
        ],
      },
      {
        id: 'case-7-s2',
        title: 'Surgery',
        description: 'Precision surgical release of the fibrous lingual band with minimal bleeding.',
        compositeUrl: '/assets/gallery/clinical/7-sur.jpeg',
        images: [
          { url: '/assets/gallery/clinical/7-sur.jpeg', label: 'SURGERY • Precision Surgical Release of Fibrous Frenum' },
        ],
      },
      {
        id: 'case-7-s3',
        title: 'Post',
        description: 'Complete functional release allowing full range of tongue elevation and flexibility.',
        compositeUrl: '/assets/gallery/clinical/7-post.jpeg',
        images: [
          { url: '/assets/gallery/clinical/7-post.jpeg', label: 'POST-OP • Full Free Lingual Range of Motion' },
        ],
      },
    ],
  },
  {
    id: 'gal-suite-3',
    title: 'Executive Operatory Hygiene & Disinfection Station',
    category: 'suites',
    categoryLabel: 'Consultation & Suites',
    imageUrl: '/assets/gallery/operatory-hygiene-station.jpg',
    isCarousel: false,
    description:
      'Bespoke operatory wash station and disinfection area featuring touchless clinical hygiene standards, quartz countertops, and tranquil garden-view ambiance.',
  },
  {
    id: 'case-8',
    title: 'Painless Surgical Tooth Extraction & Preservation',
    category: 'clinical',
    categoryLabel: 'Oral & Maxillofacial Surgery',
    imageUrl: '/assets/gallery/clinical/8-xray.jpeg',
    isCarousel: true,
    description:
      'Minimally invasive atraumatic tooth extraction preserving alveolar bone integrity with zero collateral tissue trauma.',
    slides: [
      {
        id: 'case-8-s1',
        title: 'Pre',
        description: 'Diagnostic intraoral radiograph assessing deeply impacted root angulation and surrounding bone density.',
        compositeUrl: '/assets/gallery/clinical/8-xray.jpeg',
        images: [
          { url: '/assets/gallery/clinical/8-xray.jpeg', label: 'DIAGNOSTIC X-RAY • Impacted Root Angulation & Bone Density' },
        ],
      },
      {
        id: 'case-8-s2',
        title: 'Surgery 1',
        description: 'Surgical phase 1: Atraumatic periotome luxation and controlled tooth elevation.',
        compositeUrl: '/assets/gallery/clinical/8-sur-1.jpeg',
        images: [
          { url: '/assets/gallery/clinical/8-sur-1.jpeg', label: 'STEP 1 • Atraumatic Periotome Luxation' },
          { url: '/assets/gallery/clinical/8-sur-2.jpeg', label: 'STEP 2 • Controlled Elevation & Socket Preservation' },
        ],
      },
      {
        id: 'case-8-s3',
        title: 'Surgery 2',
        description: 'Surgical phase 2: Sterile socket inspection, debridement, and intact tooth specimen.',
        compositeUrl: '/assets/gallery/clinical/8-tooth.jpeg',
        images: [
          { url: '/assets/gallery/clinical/8-sur-3.jpeg', label: 'STEP 3 • Sterile Socket Inspection & Debridement' },
          { url: '/assets/gallery/clinical/8-tooth.jpeg', label: 'TOOTH SPECIMEN • Fully Intact Extracted Root Anatomy' },
        ],
      },
    ],
  },
  {
    id: 'gal-steril-2',
    title: 'Biomedical Sharps Disposal & Pouch Sealing Station',
    category: 'sterilization',
    categoryLabel: 'Sterilization & Safety',
    imageUrl: '/assets/gallery/needle-destroyer-sealer-station.jpg',
    isCarousel: false,
    description:
      'Dedicated biomedical safety station featuring electric needle burner, syringe hub destroyer, and thermal impulse pouch sealer for hermetic autoclave packaging.',
  },
  {
    id: 'case-9',
    title: 'E-Max All-Ceramic Crowns & Aesthetic Bridgework',
    category: 'clinical',
    categoryLabel: 'Prosthodontics & Crowns',
    imageUrl: '/assets/gallery/clinical/9-pre.jpeg',
    isCarousel: true,
    description:
      'Biomimetic E-Max lithium disilicate crowns delivering superior translucency, marginal fit, and natural light reflection.',
    slides: [
      {
        id: 'case-9-s1',
        title: 'Pre',
        description: 'Compromised tooth structure prepared with precision shoulder margin for all-ceramic crowns.',
        compositeUrl: '/assets/gallery/clinical/9-pre.jpeg',
        images: [
          { url: '/assets/gallery/clinical/9-pre.jpeg', label: 'PRE-OP • Prepared Tooth Abutment for Crown Fitting' },
        ],
      },
      {
        id: 'case-9-s2',
        title: 'Post',
        description: 'High-translucency ceramic crowns fitted seamlessly with natural enamel shade match.',
        compositeUrl: '/assets/gallery/clinical/case-9-slide-2-post.jpg',
        images: [
          { url: '/assets/gallery/clinical/9-post-1.jpeg', label: 'POST-OP 1 • E-Max Ceramic Crown Precision Fitting' },
          { url: '/assets/gallery/clinical/9-post-2.jpeg', label: 'POST-OP 2 • Seamless Natural Enamel Shade & Translucency' },
        ],
      },
    ],
  },
  {
    id: 'gal-diag-2',
    title: 'Digital Implant Planning & Post-Surgical Radiography',
    category: 'diagnostics',
    categoryLabel: 'Digital Diagnostics',
    imageUrl: '/assets/gallery/clinical/12-sur-1.jpeg',
    isCarousel: true,
    description:
      'Dual mandibular titanium implant surgical placement, precision direction alignment, and digital post-surgical radiographic verification of osseous seating.',
    slides: [
      {
        id: 'gal-diag-2-s1',
        title: 'Pre',
        description: 'Pre-operative alveolar ridge exposure and dual osteotomy site preparation.',
        compositeUrl: '/assets/gallery/clinical/12-sur-1.jpeg',
        images: [
          { url: '/assets/gallery/clinical/12-sur-1.jpeg', label: 'PRE-OP • Edentulous Ridge & Bone Width Assessment' },
          { url: '/assets/gallery/clinical/12-sur-3.jpeg', label: 'OSTEOTOMY • Precision Dual Implant Sites Prepared' },
        ],
      },
      {
        id: 'gal-diag-2-s2',
        title: 'Surgery',
        description: 'Titanium fixture insertion and subcrestal seating with direction alignment verification.',
        compositeUrl: '/assets/gallery/clinical/12-sur-4.jpeg',
        images: [
          { url: '/assets/gallery/clinical/12-sur-4.jpeg', label: 'SURGICAL PHASE 1 • Titanium Implant Fixture Insertion' },
          { url: '/assets/gallery/clinical/12-sur-6.jpeg', label: 'SURGICAL PHASE 2 • Subcrestal Seating & Ridge Stability' },
        ],
      },
      {
        id: 'gal-diag-2-s3',
        title: 'Post',
        description: 'Post-surgical digital RVG analysis confirming parallelism and final radiograph verifying bone integration.',
        compositeUrl: '/assets/gallery/clinical/12-xray-1-post.png',
        images: [
          { url: '/assets/gallery/clinical/12-xray-1-post.png', label: 'DIGITAL RVG • Chairside Direction Indicator Analysis' },
          { url: '/assets/gallery/clinical/12-xray-2-post.jpeg', label: 'POST-OP RADIOGRAPH • Verified Cortical Integration & Seating' },
        ],
      },
    ],
  },
  {
    id: 'case-5',
    title: 'Pediatric Dental Care & Pulpal Restoration with Radiography',
    category: 'clinical',
    categoryLabel: 'Pediatric Dentistry',
    imageUrl: '/assets/gallery/clinical/5-pre-1.jpeg',
    isCarousel: true,
    description:
      'Specialized pediatric restorative care managing primary tooth caries, radiographic diagnosis, and child-friendly aesthetic rehabilitation.',
    slides: [
      {
        id: 'case-5-s1',
        title: 'Pre',
        description: 'Diagnostic intraoral radiograph assessing decay depth and primary dentition clinical evaluation.',
        compositeUrl: '/assets/gallery/clinical/case-5-slide-1-pre.jpg',
        images: [
          { url: '/assets/gallery/clinical/5-pre-2.jpeg', label: 'DIAGNOSTIC X-RAY • Subsurface Decay & Root Health' },
          { url: '/assets/gallery/clinical/5-pre-1.jpeg', label: 'PRE-OP • Primary Dentition Caries & Assessment' },
        ],
      },
      {
        id: 'case-5-s2',
        title: 'Post',
        description: 'Completed restoration with clean anatomical margins and healthy gingival response.',
        compositeUrl: '/assets/gallery/clinical/case-5-slide-2-post.jpg',
        images: [
          { url: '/assets/gallery/clinical/5-post-1.jpeg', label: 'POST-OP 1 • Restored Primary Tooth Anatomy' },
          { url: '/assets/gallery/clinical/5-post-2.jpeg', label: 'POST-OP 2 • Completed Restoration & Cheerful Smile' },
        ],
      },
    ],
  },
  {
    id: 'gal-steril-3',
    title: 'Ultrasonic Instrument Decontamination Bath',
    category: 'sterilization',
    categoryLabel: 'Sterilization & Safety',
    imageUrl: '/assets/gallery/ultrasonic-instrument-cleaner.jpg',
    isCarousel: false,
    description:
      'Medical-grade ultrasonic bath utilizing high-frequency micro-cavitation for enzymatic bioburden pre-cleaning of surgical and dental instruments prior to autoclaving.',
  },
  {
    id: 'case-11',
    title: 'Oral Mucocele Excision & Labial Suture Closure',
    category: 'clinical',
    categoryLabel: 'Oral & Maxillofacial Surgery',
    imageUrl: '/assets/gallery/clinical/11-pre.jpeg',
    isCarousel: true,
    description:
      'Specialized oral surgical excision of a recurrent labial mucocele (mucous extravasation phenomenon) with primary microsurgical suture closure.',
    slides: [
      {
        id: 'case-11-s1',
        title: 'Pre',
        description: 'Pre-operative clinical presentation of a symptomatic labial mucocele on the lower lip mucosa.',
        compositeUrl: '/assets/gallery/clinical/11-pre.jpeg',
        images: [
          { url: '/assets/gallery/clinical/11-pre.jpeg', label: 'PRE-OP • Labial Mucous Retention Cyst (Mucocele)' },
        ],
      },
      {
        id: 'case-11-s2',
        title: 'Surgery',
        description: 'Circumscribed mucosal incision, blunt dissection, and complete enucleation of the lesion.',
        compositeUrl: '/assets/gallery/clinical/11-sur-1.jpeg',
        images: [
          { url: '/assets/gallery/clinical/11-sur-1.jpeg', label: 'SURGICAL PHASE 1 • Circumscribed Mucosal Incision' },
          { url: '/assets/gallery/clinical/11-sur-2.jpeg', label: 'SURGICAL PHASE 2 • Complete Cyst Excision Bed' },
        ],
      },
      {
        id: 'case-11-s3',
        title: 'Post',
        description: 'Tension-free primary micro-suture closure facilitating rapid mucosal regeneration and minimal scar tissue.',
        compositeUrl: '/assets/gallery/clinical/11-post.jpeg',
        images: [
          { url: '/assets/gallery/clinical/11-post.jpeg', label: 'POST-OP • Primary Atraumatic Suture Closure' },
        ],
      },
    ],
  },
  {
    id: 'case-10',
    title: 'Aesthetic Replacement & Restoration of Missing Tooth',
    category: 'clinical',
    categoryLabel: 'Cosmetic & Restorative Dentistry',
    imageUrl: '/assets/gallery/clinical/10-pre.jpeg',
    isBeforeAfter: true,
    isCarousel: false,
    description:
      'Custom prosthetic restoration closing an anterior edentulous space, restoring balanced chewing function, and revitalizing smile confidence.',
    slides: [
      {
        id: 'case-10-s1',
        title: 'Pre & Post',
        description: 'Direct side-by-side comparison of pre-operative missing tooth gap and post-operative aesthetic restoration.',
        compositeUrl: '/assets/gallery/clinical/case-10-composite-before-after.jpg',
        images: [
          { url: '/assets/gallery/clinical/10-pre.jpeg', label: 'PRE-TREATMENT • Anterior Edentulous Space (Missing Tooth)' },
          { url: '/assets/gallery/clinical/10-post.jpeg', label: 'POST-TREATMENT • Anatomically Restored Smile & Occlusion' },
        ],
      },
    ],
  },
  {
    id: 'case-3',
    title: 'Digital Implant Radiography & Bone Integration',
    category: 'diagnostics',
    categoryLabel: 'Digital Diagnostics & Implants',
    imageUrl: '/assets/gallery/clinical/3.jpeg',
    isCarousel: false,
    description:
      'High-resolution digital radiographic assessment confirming optimal titanium implant positioning, bone-to-implant contact, and crestal stability.',
    slides: [
      {
        id: 'case-3-s1',
        title: 'Diagnostic Radiograph',
        description: 'Precision radiograph verifying anatomical osseointegration and surrounding cortical bone density.',
        compositeUrl: '/assets/gallery/clinical/3.jpeg',
        images: [
          { url: '/assets/gallery/clinical/3.jpeg', label: 'DIAGNOSTIC X-RAY • Titanium Implant Placement & Osseointegration' },
        ],
      },
    ],
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'priya-meshram',
    name: 'Priya Meshram',
    role: 'Verified Patient',
    category: 'restorative',
    categoryLabel: 'Diagnosis & Zirconia Crowns',
    rating: 5,
    highlight: 'Pain-Free After 2 Years of Suffering',
    quote:
      'I had been struggling with severe right gum pain for almost two years and consulted multiple dentists and specialists without a clear resolution. Dr. Anjali was the first doctor to correctly diagnose the root cause and begin treatment immediately, completing root canal therapy on both teeth and fitting custom zirconia crowns that fit perfectly. She also extracted an impacted wisdom tooth smoothly in just 5–10 minutes. Today I am completely pain-free after suffering for years. I truly appreciate Dr. Anjali’s accurate diagnosis, expertise, and professional care throughout my treatment.',
  },
  {
    id: 'sangramsingh-tarade',
    name: 'Sangramsingh Tarade',
    role: 'Implant Patient',
    category: 'implants',
    categoryLabel: 'Dental Implants',
    rating: 5,
    highlight: 'Painless & Comfortable Implant Procedure',
    quote:
      'I visited Dr. Anjali Raheja for my dental implant treatment. I am extremely pleased with my implant and the way Dr. Anjali guided me throughout the entire journey—from assessing my oral condition to the final crown placement. She clearly explained the long-term oral health benefits, and the surgical procedure was completely painless and comfortable. I am truly thankful to Dr. Anjali and her team for their support and professional care. Highly recommended for advanced dental treatments!',
  },
  {
    id: 'prateek-landge',
    name: 'Prateek Landge',
    role: 'Son of Implant Patient (65+ yrs)',
    category: 'implants',
    categoryLabel: 'Geriatric Dental Implants',
    rating: 5,
    highlight: 'Restored Full Chewing Ability for Senior Father',
    quote:
      'My father, who is over 65, had been struggling with his chewing teeth on both sides, making meal times prolonged and difficult. Dr. Anjali recommended implants as the best course of treatment. Given his age, Dr. Anjali was exceptionally patient and took the necessary time to carefully perform each stage. When my father faced unrelated health concerns, she thoughtfully adjusted his treatment plan to suit his overall health. Thanks to Dr. Anjali’s expertise and care, my father is now able to enjoy his meals without any restrictions.',
  },
  {
    id: 'rohini-biologist',
    name: 'Rohini',
    role: 'Developmental Biologist & Implant Patient',
    category: 'implants',
    categoryLabel: 'Multi-Molar Implants',
    rating: 5,
    highlight: 'Scientific Precision for 3 Molar Implants',
    quote:
      'Being a developmental biologist, I was very curious about the biological and surgical mechanics of dental implants. Dr. Anjali explained the entire procedure with tremendous clarity and scientific rigor, which completely convinced me. She successfully completed 3 molar implants seamlessly. Today, our entire family relies on Dr. Anjali for our dental care with complete satisfaction.',
  },
  {
    id: 'phalguni-chhajlane',
    name: 'Phalguni Chhajlane',
    role: 'Oral Surgery Patient',
    category: 'surgery',
    categoryLabel: 'Oral & Maxillofacial Care',
    rating: 5,
    highlight: 'Lucid Explanations & Dedicated Surgical Care',
    quote:
      'Dr. Anjali Raheja is one of the finest oral and maxillofacial surgeons. She is polite, empathetic, and a clinician of true integrity who clears all patient doubts with lucid explanations in layman’s language. I had a troublesome tooth problem, and she resolved it with precision and dedication. Thank you Dr. Anjali for taking such good care of me during my discomfort. I highly recommend her!',
  },
  {
    id: 'gautam-kumar',
    name: 'Gautam Kumar',
    role: 'Verified Surgical Patient',
    category: 'surgery',
    categoryLabel: 'Wisdom Tooth Surgery',
    rating: 5,
    highlight: 'Smooth, Low-Pain First-Ever Surgery',
    quote:
      'This was my first ever surgery, so I was terrified of getting my wisdom teeth removed. When I spoke with Dr. Anjali Raheja, she immediately made me feel comfortable and thoroughly informed. The surgery went smoothly, there was very little swelling, and the pain was very manageable—which speaks volumes about Dr. Anjali Raheja’s surgical skill. Overall a wonderful experience and I highly recommend her to family and friends.',
  },
  {
    id: 'soham-b',
    name: 'Soham B.',
    role: 'Wisdom Tooth Patient',
    category: 'surgery',
    categoryLabel: 'Wisdom Tooth Extraction',
    rating: 5,
    highlight: 'Calmed Nerves & Pain-Free Extraction',
    quote:
      'I had acute tooth pain and was recommended wisdom tooth extraction by Dr. Anjali Raheja. She explained the issue in depth and answered all my questions patiently. Her reassuring manner helped calm my nerves during the surgery. The extraction was completely smooth and pain-free, followed by attentive post-surgery care. I highly recommend Dr. Anjali!',
  },
  {
    id: 'abhijeet-kohli',
    name: 'Abhijeet Kohli',
    role: 'Extraction Patient',
    category: 'surgery',
    categoryLabel: 'Safe Surgical Extractions',
    rating: 5,
    highlight: 'Reassuring Approach & Strict Safety Awareness',
    quote:
      'I had such a positive experience with Dr. Anjali. She truly understands how to put patients at ease, and her high awareness of safety precautions made me feel completely secure throughout the procedure. Her handling of the treatment was comforting and reassuring. You are in safe, expert hands with Dr. Anjali for any tooth extraction.',
  },
  {
    id: 'deepak-bhandari',
    name: 'Deepak Bhandari',
    role: 'Medically Complex Patient',
    category: 'surgery',
    categoryLabel: 'High-Risk Surgical Extraction',
    rating: 5,
    highlight: 'Expert Management of Critical Medical Case',
    quote:
      'Having had previous oral surgeries and multiple facial plates, my tooth extraction was critical and needed to be handled with extreme care. Dr. Anjali Raheja managed the entire procedure with utmost expertise, carefully monitored my vitals throughout, and provided detailed post-operative guidance. Truly exceptional work by Dr. Anjali.',
  },
  {
    id: 'narendra-patient',
    name: 'Narendra K.',
    role: 'Trauma & Restoration Patient',
    category: 'restorative',
    categoryLabel: 'Trauma Smile Restoration',
    rating: 5,
    highlight: 'Flawless Restoration of Fractured Front Teeth',
    quote:
      'After an accident that fractured my three front teeth, I was very worried about restoring my smile. Dr. Anjali evaluated my condition and treated me with exceptional precision, drawing upon her deep clinical experience. She restored my front teeth beautifully and seamlessly. Thank you Dr. Anjali for restoring my smile and confidence!',
  },
  {
    id: 'agilesh-rajendran',
    name: 'Agilesh Rajendran',
    role: 'Comprehensive Care Patient',
    category: 'restorative',
    categoryLabel: 'Conservative Dentistry',
    rating: 5,
    highlight: 'Polite, Clear & Professional Treatment',
    quote:
      'Very satisfied with my treatment! Dr. Anjali explained every step in detail, politely, and in an easily understandable manner. She took the time to resolve my dental problem with complete care and clinical professionalism. The environment is warm and welcoming. I would definitely recommend my friends and family to Dr. Anjali!',
  },
  {
    id: 'prerna-mungekar',
    name: 'Prerna Mungekar',
    role: 'Anxious Patient Care',
    category: 'gentle-care',
    categoryLabel: 'Gentle & Anxious Patient Care',
    rating: 5,
    highlight: 'Worth Travelling Across the City For',
    quote:
      'Dr. Anjali Raheja is a thorough professional. I am a very apprehensive patient when it comes to dental treatments, but Dr. Anjali took extraordinary care of me with gentle hands and patience. Even though I have to travel across Pune to see her, it is completely worth the distance. Once you are treated by Dr. Anjali, you will never want to see another dentist!',
  },
];

export const FAQS = [
  {
    question: 'How do I schedule a consultation at The First Impressions?',
    answer:
      'You can enquire online using our booking form on this website, or connect directly via WhatsApp at +91 9765469988. Our clinical coordinator will respond promptly to confirm an appointment slot suited to your schedule.',
  },
  {
    question: 'What distinguishes an Oral & Maxillofacial Surgeon from a general dentist?',
    answer:
      'An Oral & Maxillofacial Surgeon undergoes rigorous 3-year postgraduate surgical residency (MDS) following their dental degree (BDS). They specialize in surgical management of impacted teeth, facial trauma, corrective jaw procedures, cyst removal, bone grafting, and complex implant surgery.',
  },
  {
    question: 'Where is the clinic located in Pune?',
    answer:
      'The clinic is situated at Shop No. 7, Ground Floor, Nyati Empress, Next to Alice in Gelatoland, Directly Opposite Phoenix Mall, Viman Nagar, Pune – 411014. Convenient ground-floor access is available.',
  },
  {
    question: 'Are dental implant procedures painful?',
    answer:
      'Modern dental implant procedures are performed under effective local anesthesia, making the treatment completely comfortable. Most patients report feeling only gentle pressure during placement, with minimal post-operative tenderness easily managed with routine medication.',
  },
];
