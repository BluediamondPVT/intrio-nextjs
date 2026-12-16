export interface ServiceSolution {
  num: string;
  title: string;
  desc: string;
}

export interface ServiceItem {
  id?: string;
  slug: string;
  title: string;
  image: string;
  landscapeImage: string;
  shortDesc: string;
  bannerDesc: string;
  whatWeDoHeading: string;
  whatWeDoBody: string;
  highlights: string[];
  solutions: ServiceSolution[];
  whyChooseUs: string[];
  showcaseImage: string;
  metaTitle: string;
  metaDescription: string;
  published?: boolean;
  order?: number;
}

export const homeServices: ServiceItem[] = [
  {
    slug: "wooden-spc-flooring",
    title: "Wooden & SPC Flooring",
    image: "/images/services/1.webp",
    landscapeImage: "/images/services-landscape/1.webp",
    shortDesc:
      "Waterproof SPC click-lock planks, herringbone laminate & engineered timber installed cleanly in Bhiwandi and Thane.",
    bannerDesc:
      "Warm, durable wooden and 100% waterproof SPC click-lock flooring engineered for Konkan humidity across Thane West, Bhiwandi & Mumbai homes.",
    whatWeDoHeading:
      "Monsoon-Ready Wooden & SPC Floors Installed Without Breaking Your Old Tiles",
    whatWeDoBody:
      "Most homeowners hesitate to get wooden flooring because they worry about water spills, mopping, or Konkan monsoon humidity. At Eagle Interior Wala (by Eagle 3D Flooring), we solve this cleanly. Whether you want quiet AC4/AC5 bedroom laminate or 100% waterproof Stone Polymer Composite (SPC) planks with attached acoustic underlay, our crew finishes floor leveling, skirting, and brass T-molding transitions in 1 to 2 days right over your existing tiles—zero dust, zero demolition.",
    highlights: [
      "100% waterproof SPC click-lock flooring",
      "AC4 & AC5 scratch-resistant wooden laminate",
      "Chevron & herringbone designer plank patterns",
      "Installed directly over existing vitrified tiles",
      "Matching waterproof PVC/wood skirting & profiles",
      "Site inspection across Thane West & Bhiwandi",
    ],
    solutions: [
      {
        num: "01",
        title: "Moisture & Level Inspection",
        desc: "We check subfloor flatness, door clearance, and bathroom thresholds before recommending plank thickness.",
      },
      {
        num: "02",
        title: "Bedroom Wooden Laminates",
        desc: "Warm European oak and smoked walnut textures with high-density HDF cores for barefoot bedroom comfort.",
      },
      {
        num: "03",
        title: "Waterproof SPC Click-Lock",
        desc: "Termite-proof, zero-swelling stone-polymer planks ideal for living rooms, dining zones, and open kitchens.",
      },
      {
        num: "04",
        title: "Designer Herringbone Laying",
        desc: "Precision angular cuts and staggered joints that give luxury Thane apartments a boutique hotel feel.",
      },
      {
        num: "05",
        title: "Acoustic Foam & Moisture Barrier",
        desc: "High-density underlayment eliminates hollow footstep echo and dampness.",
      },
      {
        num: "06",
        title: "Clean Edge Skirting & Handover",
        desc: "Color-matched moldings, cleanly shaved doors, and same-day livable handover.",
      },
    ],
    whyChooseUs: [
      "4.9★ rated specialists backed by 129+ real local Google reviews",
      "Same-day sample showroom visits in Narpoli, Bhiwandi & Thane West",
      "Door-shaving & existing-tile protection handled by our own installers",
      "Genuine warranty slabs built for Indian wet-mopping habits",
      "Transparent per-sq.ft rates with skirting and wastage explained upfront",
    ],
    showcaseImage: "/images/misc/l1.webp",
    metaTitle:
      "Wooden & SPC Flooring in Thane & Bhiwandi | Eagle Interior Wala",
    metaDescription:
      "Get 100% waterproof SPC click-lock and AC4/AC5 wooden flooring installed over existing tiles in Thane West, Ghodbunder Road & Bhiwandi by Eagle Interior Wala (4.9★).",
  },
  {
    slug: "epoxy-3d-flooring",
    title: "Epoxy 3D & Metallic Flooring",
    image: "/images/services/2.webp",
    landscapeImage: "/images/services-landscape/2.webp",
    shortDesc:
      "Seamless high-gloss Epoxy 3D murals, metallic marble pours & waterproof resin floors built by Eagle 3D Flooring.",
    bannerDesc:
      "Our signature Epoxy 3D, pearl metallic marble, and self-leveling seamless resin floors engineered for showrooms, living rooms & luxury bathrooms.",
    whatWeDoHeading:
      "Mirror-Finish Seamless 3D & Metallic Epoxy Floors With Zero Grout Lines",
    whatWeDoBody:
      "As the original team behind Eagle 3D Flooring in Narpoli, Bhiwandi, epoxy resin is our home turf. Traditional tile grout traps stains and dirt within months. A properly primed multi-coat Epoxy 3D or metallic swirl floor cures into a single glass-clear, joint-free surface that resists water, heavy traffic, and daily cleaners while turning hallways, bathrooms, boutiques, and living rooms into unforgettable conversation pieces.",
    highlights: [
      "Custom high-definition 3D underwater & nature murals",
      "Italian metallic gold & marble pigment swirls",
      "100% jointless, waterproof & stain-resistant surface",
      "Heavy-duty anti-yellowing UV topcoat protection",
      "Industrial & warehouse PU / self-leveling epoxy",
      "Ideal for homes, salons, clinics & Bhiwandi showrooms",
    ],
    solutions: [
      {
        num: "01",
        title: "Diamond Grinding & Priming",
        desc: "Mechanical surface preparation and deep-penetrating epoxy primer for rock-solid floor bonding.",
      },
      {
        num: "02",
        title: "HD 3D Artwork Printing",
        desc: "Custom-scaled vector graphics and textured visual depths tailored to exact room dimensions.",
      },
      {
        num: "03",
        title: "Metallic Marble Swirl Pour",
        desc: "Hand-troweled metallic mica pigments blended live on-site for one-of-a-kind stone veins.",
      },
      {
        num: "04",
        title: "Crystal-Clear Resin Encapsulation",
        desc: "Self-leveling bubble-free crystal coat poured smoothly for deep 3D mirror reflection.",
      },
      {
        num: "05",
        title: "Anti-Scratch PU Matte or Gloss Seal",
        desc: "Aliphatic polyurethane topcoat protects against shoe scuffs and sunlight yellowing.",
      },
      {
        num: "06",
        title: "Commercial Industrial Bays",
        desc: "Seamless chemical-resistant epoxy systems for Bhiwandi offices, cafes, and industrial bays.",
      },
    ],
    whyChooseUs: [
      "Original 3D Epoxy pioneers in Bhiwandi with Chamunda Complex experience studio",
      "Industrial-grade imported resin chemistry that stays bubble-free",
      "Custom art previews shared on WhatsApp before printing",
      "Jointless hygiene perfect for kids, pets, and modern bathrooms",
      "Backed by direct post-installation maintenance guidance",
    ],
    showcaseImage: "/images/misc/l2.webp",
    metaTitle:
      "Epoxy 3D & Metallic Flooring in Bhiwandi, Thane & Mumbai | Eagle Interior Wala",
    metaDescription:
      "Custom Epoxy 3D and metallic marble flooring specialists in Narpoli Bhiwandi & Thane. Seamless, waterproof, high-gloss resin floors by Eagle 3D Flooring.",
  },
  {
    slug: "stretch-ceilings",
    title: "Stretch Ceilings",
    image: "/images/services/3.webp",
    landscapeImage: "/images/services-landscape/3.webp",
    shortDesc:
      "Translucent backlit ceilings, glossy mirror-finish PVC membranes & starry-sky designs installed in a single day.",
    bannerDesc:
      "Sleek perimeter-tensioned translucent backlit, glossy mirror, satin matte, and custom-printed stretch ceilings for Thane & Bhiwandi interiors.",
    whatWeDoHeading:
      "Seamless Glowing Ceilings Installed Without Gypsum Mess or Weeks of Painting",
    whatWeDoBody:
      "Tired of cracking gypsum joints and two weeks of white plaster dust? Stretch ceilings completely replace heavy false ceilings with architectural precision. We fix sleek aluminum perimeter tracks, arrange shadow-free Osram/Philips warm LED strips behind a fire-retardant German PVC membrane, and tension-stretch the canvas tight—delivering an evenly glowing skylight, mirror-gloss reflection, or starry night sky in just 1 to 2 days.",
    highlights: [
      "Evenly diffused translucent backlit skylight effect",
      "High-gloss lacquer mirror ceilings that double room height",
      "3D printed sky, foliage & modern geometric graphics",
      "100% waterproof & anti-fungal membrane (ideal for leaks)",
      "Accessible aluminum tracks for easy electrical maintenance",
      "Clean, zero-dust installation across Thane & Bhiwandi",
    ],
    solutions: [
      {
        num: "01",
        title: "Translucent Diffused Light Boxes",
        desc: "Shadow-free ambient glow engineered for living rooms, foyers, jewelry showrooms, and dental studios.",
      },
      {
        num: "02",
        title: "Lacquer Gloss & Mirror Finishes",
        desc: "Reflective black, bronze, champagne, or white surfaces that visually open compact rooms.",
      },
      {
        num: "03",
        title: "Custom Sky & Nature Printing",
        desc: "High-resolution UV-printed blue skies, clouds, or mandala art illuminated from behind.",
      },
      {
        num: "04",
        title: "Starry Galaxy Fiber Optics",
        desc: "Twinkling fiber-optic pinpoints paired with midnight-dark membrane for home theaters & master suites.",
      },
      {
        num: "05",
        title: "Dual-Color LED Control",
        desc: "Dimmable 3000K warm to 6000K daylight switching so your ceiling adapts from evening relax to work mode.",
      },
      {
        num: "06",
        title: "Clean Integration With Fans & AC",
        desc: "Reinforced cutout rings for chandeliers, ceiling fans, sprinklers, and linear AC vents.",
      },
    ],
    whyChooseUs: [
      "Installed in 1–2 days with zero plaster, POP slurry, or repainting",
      "Long-lasting tensioned membrane that will never crack or sag",
      "Handles minor slab seepage without staining unlike gypsum boards",
      "Live backlit ceiling demo available at our Narpoli Bhiwandi display",
      "Service coverage across Hiranandani Estate, Ghodbunder Road, Kalyan & Mumbai",
    ],
    showcaseImage: "/images/misc/l3.webp",
    metaTitle:
      "Stretch Ceiling Contractors in Thane, Bhiwandi & Mumbai | Eagle Interior Wala",
    metaDescription:
      "Translucent backlit, high-gloss & printed 3D stretch ceilings installed cleanly in 1–2 days across Thane West, Bhiwandi & Mumbai by Eagle Interior Wala.",
  },
  {
    slug: "3d-custom-wallpapers",
    title: "3D Custom Wallpapers & Murals",
    image: "/images/services/4.webp",
    landscapeImage: "/images/services-landscape/4.webp",
    shortDesc:
      "Seamless custom-printed 3D wall murals, textured imported vinyl rolls & fluted charcoal wall accents.",
    bannerDesc:
      "Washable UV-printed custom 3D murals, textured fabric wallpapers, and seamless backdrop walls installed to exact sofa and bed dimensions.",
    whatWeDoHeading:
      "Statement Feature Walls Custom-Sized to Your Room, Color Palette & Budget",
    whatWeDoBody:
      "Paint alone rarely creates warmth—but generic off-the-shelf wallpaper rolls often leave awkward cropped patterns or peeling seams. At Eagle Interior Wala, we print custom-fitted seamless 3D murals and supply curated textured Korean & European vinyl catalogs. From serene botanicals behind your Thane living-room sofa to devotional murals, geometric textures, and office branding walls, our trained applicators handle wall putty prep and razor-sharp seams.",
    highlights: [
      "Exact wall-size customized 3D & panoramic murals",
      "Washable matte, canvas-texture & non-woven fabrics",
      "Zero-joint single-piece seamless mural options",
      "Imported textured vinyl & subtle linen-look catalogs",
      "Kids room, bedroom headboard & pooja backdrop themes",
      "Fast 1-day neat installation with eco-safe adhesives",
    ],
    solutions: [
      {
        num: "01",
        title: "On-Site Wall Size & Lighting Measure",
        desc: "We account for switches, ACs, and bed heights so key artwork never gets hidden behind furniture.",
      },
      {
        num: "02",
        title: "Digital Mockups on Your Wall Photo",
        desc: "See 2–3 curated 3D mural options digitally placed on your actual room wall before ordering.",
      },
      {
        num: "03",
        title: "Anti-Fungus Primer & Seamless Paste",
        desc: "Proper antifungal priming ensures walls grip cleanly even during humid Mumbai monsoons.",
      },
      {
        num: "04",
        title: "Fluted WPC & Charcoal Combos",
        desc: "Frame your central wallpaper mural with warm teak WPC louvers and brass LED strips.",
      },
      {
        num: "05",
        title: "Office & Showroom Branding Walls",
        desc: "Sharp matte architectural prints and motivational typographic graphics for workplaces.",
      },
      {
        num: "06",
        title: "Easy Peel & Clean Maintenance",
        desc: "Sponge-cleanable coated surfaces designed for households with children.",
      },
    ],
    whyChooseUs: [
      "Over 5,000+ high-res custom 3D artwork designs ready to preview",
      "Print inks are odor-free, non-toxic, and fade-resistant",
      "Clean edge trimming around sockets and cornice profiles",
      "Direct showroom selection at Chamunda Complex or doorstep catalog visit in Thane",
      "Budget-friendly wall transformations completed within 48 hours of approval",
    ],
    showcaseImage: "/images/misc/s1.webp",
    metaTitle:
      "3D Custom Wallpaper & Wall Murals in Thane & Bhiwandi | Eagle Interior Wala",
    metaDescription:
      "Seamless custom 3D wallpapers, textured vinyl rolls, and WPC fluted accent walls installed neatly across Thane West & Bhiwandi by Eagle Interior Wala.",
  },
  {
    slug: "modular-kitchen-wardrobes",
    title: "Modular Kitchens & Wardrobes",
    image: "/images/services/5.webp",
    landscapeImage: "/images/services-landscape/5.webp",
    shortDesc:
      "Monsoon-safe BWP marine-ply & HDHMR kitchens, quartz counters, soft-close hardware & floor-to-ceiling wardrobes.",
    bannerDesc:
      "Practical, ergonomic modular kitchens and bespoke floor-to-ceiling wardrobes crafted with BWP marine ply, HDHMR, and soft-close Hettich/Blum hardware.",
    whatWeDoHeading:
      "Workhorse Kitchens & Clutter-Free Wardrobes Engineered for Indian Cooking",
    whatWeDoBody:
      "Heavy kadhais, daily tadka steam, wet-basin splashes, and overflowing festive clothes demand way more than flimsy showroom particle board. We fabricate modular kitchens and wardrobes using IS-710 waterproof BWP marine ply for wet sink carcasses, dense Action Tesa HDHMR for crisp shutters, anti-scratch acrylic or matte suede laminates, and genuine Hettich/Blum soft-close channels—all planned around comfortable cooking triangles and zero dead corners.",
    highlights: [
      "IS-710 BWP waterproof ply in wet & under-sink zones",
      "High-density HDHMR & PU / glass-front wardrobe doors",
      "Quartz & granite counters with sleek profile lights",
      "Genuine Hettich, Blum & Ebco soft-close hardware",
      "Pantry pull-outs, corner carousels & hidden lofts",
      "3D elevation approvals before fabrication begins",
    ],
    solutions: [
      {
        num: "01",
        title: "Parallel, L-Shape & Island Kitchens",
        desc: "Ergonomic hob–sink–fridge triangulation with tall oven/microwave appliance towers.",
      },
      {
        num: "02",
        title: "High-Gloss Acrylic, Matte & PU Shutters",
        desc: "Fingerprint-resistant soft matte, crisp lacquer acrylic, and warm fluted glass shutter finishes.",
      },
      {
        num: "03",
        title: "Slider & Hinged Master Wardrobes",
        desc: "Loft-integrated wardrobes with internal trouser racks, sensor strip lights, and concealed dressing mirrors.",
      },
      {
        num: "04",
        title: "TV Units & Floating Crockery Consoles",
        desc: "Clean wire-hidden media units in matched veneer/laminate tones for seamless continuity.",
      },
      {
        num: "05",
        title: "Gas, Chimney & Utility Coordination",
        desc: "Smart ducting concealments and utility washer–dryer storage cabinets.",
      },
      {
        num: "06",
        title: "Clean 30–35 Day Fit-Out Timeline",
        desc: "Clear factory production milestones so your Thane kitchen starts working right on schedule.",
      },
    ],
    whyChooseUs: [
      "Zero cheap particle-board shortcuts — only tested marine ply & HDHMR",
      "Transparent itemized hardware and laminate codes in writing",
      "3D kitchen elevation + electrical/plumbing point drawings included",
      "Experienced local carpenters supervised daily across Thane & Bhiwandi",
      "Quick on-call hinge and alignment service even after handover",
    ],
    showcaseImage: "/images/misc/s2.webp",
    metaTitle:
      "Modular Kitchen & Wardrobe Designers in Thane & Bhiwandi | Eagle Interior Wala",
    metaDescription:
      "Waterproof BWP marine-ply modular kitchens, quartz counters, and custom floor-to-ceiling wardrobes in Thane West & Bhiwandi by Eagle Interior Wala.",
  },
  {
    slug: "turnkey-home-interiors",
    title: "Turnkey Home & Office Interiors",
    image: "/images/services/6.webp",
    landscapeImage: "/images/services-landscape/6.webp",
    shortDesc:
      "Complete 2 BHK, 3 BHK, bungalow & office interiors — 3D planning, civil, lighting, flooring & styling under one roof.",
    bannerDesc:
      "One accountable team for your entire flat, bungalow, or office transformation across Thane, Bhiwandi, Kalyan & Mumbai—from bare shell to move-in ready.",
    whatWeDoHeading:
      "One Trusted Studio Handling Design, Civil, Woodwork, Flooring & Handover",
    whatWeDoBody:
      "Coordinating separately with an electrician, POP contractor, carpenter, flooring dealer, and painter turns home renovation into months of stress and budget overruns. With Eagle Interior Wala's turnkey model, you get one single point of contact backed by our 4.9★ reputation across 129+ projects. We handle 3D layouts, false & stretch ceilings, concealed wiring, modular woodwork, wooden/3D flooring, wallpapers, and deep cleaning—on a locked budget and schedule.",
    highlights: [
      "2 BHK, 3 BHK & jodi-flat turnkey interior packages",
      "Full 3D concepts + working electrical & ceiling plans",
      "Gypsum false ceilings, stretch ceilings & magnetic lighting",
      "Flooring, modular woodwork, curtains & texture painting",
      "Commercial showrooms, salons, clinics & offices",
      "Transparent milestone BOQ with instant calculator estimates",
    ],
    solutions: [
      {
        num: "01",
        title: "Free Discovery Visit & Budget Mapping",
        desc: "On-site measurement in Thane or Bhiwandi with realistic budget bands using our Cost Calculator.",
      },
      {
        num: "02",
        title: "2D Furniture Layout & Photoreal 3D Views",
        desc: "See every room angle, laminate shade, and warm lighting mood clearly before spending a rupee on execution.",
      },
      {
        num: "03",
        title: "Civil, Electrical & Plumbing Upgrades",
        desc: "False/stretch ceilings, inverter wiring, concealed AC piping, and bathroom wet-zone upgrades.",
      },
      {
        num: "04",
        title: "Woodwork, Flooring & Feature Walls",
        desc: "In-house wooden/SPC/epoxy floors paired with wardrobes, kitchen, WPC louvers & 3D murals.",
      },
      {
        num: "05",
        title: "Paint, Upholstery & Soft Furnishing",
        desc: "Royal matte paints, custom sofas, headboards, sheer curtains, and balanced mirror accents.",
      },
      {
        num: "06",
        title: "Snag-List Audit & Deep-Cleaned Handover",
        desc: "Room-by-room hardware check and spotless move-in ready key handover.",
      },
    ],
    whyChooseUs: [
      "In-house specialists for flooring, ceilings & walls cuts middleman markups",
      "Weekly WhatsApp photo & video site updates — stress-free even for busy families",
      "Honest fixed-scope BOQs that respect your planned budget",
      "Proven local presence in Narpoli Bhiwandi just 15 mins from Thane West",
      "4.9★ verified trust across 129+ delighted clients",
    ],
    showcaseImage: "/images/misc/w1.webp",
    metaTitle:
      "Turnkey Home & Commercial Interior Designers in Thane & Bhiwandi | Eagle Interior Wala",
    metaDescription:
      "Complete 2 BHK, 3 BHK, bungalow & office turnkey interior design across Thane West, Ghodbunder Road, Bhiwandi & Mumbai by Eagle Interior Wala (4.9★ Rated).",
  },
];

export const servicesGrid: ServiceItem[] = [...homeServices];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return homeServices.find((service) => service.slug === slug);
}
