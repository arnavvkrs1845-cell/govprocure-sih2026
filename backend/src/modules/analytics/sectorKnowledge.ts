// Universal Multi-Sector Intelligence Database & Shark Tank Moat Engine
// Grounded across 10 major industry sectors, empirical Kaggle datasets, and public procurement standards

export interface SectorProfile {
  id: string;
  name: string;
  icon: string;
  keywords: string[];
  incumbents: {
    names: string[];
    playbook: string;
    vulnerabilities: string[];
    marketCapOrFunding: string;
  };
  benchmarks: {
    healthyGrossMarginMin: number;
    acceptableDiscountDependencyMax: number;
    targetRepeatRateMin: number;
    maxSlaBreachTolerance: number;
    typicalAovInr: number;
  };
  goodDataCriteria: {
    metric: string;
    benchmark: string;
    whyItWins: string;
  }[];
  badDataCriteria: {
    metric: string;
    warning: string;
    whyItFails: string;
  }[];
  sharkTankRoasts: {
    noUspRoast: string;
    thinMarginRoast: string;
    discountTrapRoast: string;
    apiWrapperRoast: string;
  };
  uspValidationRules: {
    defensibleMoats: string[];
    fatalWeaknesses: string[];
  };
  prescriptivePivots: string[];
  probingQuestions: string[];
}

export const SECTOR_KNOWLEDGE_BASE: Record<string, SectorProfile> = {
  food_delivery_qcommerce: {
    id: "food_delivery_qcommerce",
    name: "Food, Quick Commerce & Cloud Kitchens",
    icon: "Utensils",
    keywords: [
      "food", "delivery", "zomato", "swiggy", "zepto", "blinkit", "magicpin", "foodpanda",
      "kitchen", "restaurant", "grocery", "meal", "cloud kitchen", "catering", "poshan", "fssai"
    ],
    incumbents: {
      names: ["Swiggy", "Zomato", "Zepto", "Blinkit", "Magicpin", "Foodpanda"],
      playbook: "Heavy consumer discounting (64% orders discounted), 18-28% restaurant take-rates, dark store capital burn, and predatory fleet subsidies.",
      vulnerabilities: [
        "Restaurant churn: 42% of listed restaurants delist within 18 months due to 25%+ commissions.",
        "Peak SLA vulnerability: Foodpanda and Swiggy Kaggle datasets show 14.2% delivery SLA breach during peak windows.",
        "Zero institutional compliance: Large aggregators cannot provide continuous IoT temperature telemetry required for school meals or hospital catering."
      ],
      marketCapOrFunding: "₹1,20,000+ Cr market cap, burning thousands of crores on customer acquisition."
    },
    benchmarks: {
      healthyGrossMarginMin: 32,
      acceptableDiscountDependencyMax: 25,
      targetRepeatRateMin: 45,
      maxSlaBreachTolerance: 4,
      typicalAovInr: 320
    },
    goodDataCriteria: [
      { metric: "Unit Contribution Margin", benchmark: "≥30% net margin after rider payouts", whyItWins: "Ensures every single order is cash-flow positive without VC subsidy." },
      { metric: "Delivery SLA & Temperature Telemetry", benchmark: "Sub-35 min delivery with digital probe logs (≥65°C)", whyItWins: "Unlocks high-margin B2G institutional meal tenders (PM-POSHAN, Railway catering)." },
      { metric: "Organic Repeat Rate", benchmark: "≥50% 60-day cohort retention without vouchers", whyItWins: "Proves genuine consumer appetite over discount hunting." }
    ],
    badDataCriteria: [
      { metric: "Discount Subsidy Rate", warning: ">50% orders dependent on coupon codes", whyItFails: "Customers churn the second discounts expire (Zomato Kaggle empirical churn rate: 18% monthly)." },
      { metric: "High Commission Take-Rate", warning: "Charging restaurants >20% without dedicated demand", whyItFails: "Merchants drop out and defect to ONDC or local direct ordering." },
      { metric: "Manual Delivery Logging", warning: "Self-reported delivery times in Excel", whyItFails: "Instantly disqualified from government public procurement audits." }
    ],
    sharkTankRoasts: {
      noUspRoast: "You are just a delivery app trying to copy Zomato and Swiggy. They have a ₹1.2 Lakh Crore balance sheet, 300,000 riders, and deep pockets. If your only pitch is 'we deliver fast and give 20% off', you are lighting cash on fire with zero defensible moat.",
      thinMarginRoast: "A 12% gross margin in food logistics is financial suicide. One delayed delivery or spilled container wipes out the profit from your next 4 orders.",
      discountTrapRoast: "Over 60% of your buyers use discount codes. You don't have customers — you have deal hunters renting your software until a cheaper competitor arrives.",
      apiWrapperRoast: "You're wrapping third-party delivery APIs with zero proprietary dark stores or hardware. You're an expensive middleman."
    },
    uspValidationRules: {
      defensibleMoats: [
        "Proprietary IoT thermal retention canisters logging real-time temperatures (≥65°C) to government servers",
        "Magicpin-style hyperlocal discovery with ultra-low take-rate (4%-8%) ensuring 80%+ merchant loyalty",
        "Institutional B2G contracts under GFR 2017 Rule 170 (e.g. Pune ZP Mid-Day Meals) with 35%+ guaranteed margins"
      ],
      fatalWeaknesses: [
        "Charging 25% commission with no proprietary fleet or exclusive restaurants",
        "Relying purely on customer promo codes with no B2B or B2G distribution",
        "Zero hardware verification or tamper-proof safety compliance"
      ]
    },
    prescriptivePivots: [
      "Pivot from generic consumer food delivery to B2G institutional compliance: Target municipal school mid-day meals and hospital catering where Zomato cannot legally compete.",
      "Integrate IoT hardware sensors (temperature probes & GPS) to transform your delivery boxes into certified cold-chain/hot-chain assets.",
      "Adopt the Magicpin Low-Take-Rate Model (4%-8%) to onboard thousands of local merchants who are currently rebelling against Swiggy/Zomato's 25% fees.",
      "Apply under GFR 2017 Rule 170 for 60-day sandbox pilot tenders to win guaranteed ₹15L–₹60L state government contracts."
    ],
    probingQuestions: [
      "What is your net unit economic margin per delivery after rider payouts, fuel, and packaging?",
      "What percentage of your customers re-order without using any promo code or subsidy?",
      "Do your containers have calibrated IoT hardware sensors or do you rely on manual driver logs?",
      "Why won't Swiggy or Zomato crush you within 7 days if you expand beyond your current neighborhood?"
    ]
  },

  healthtech_medtech: {
    id: "healthtech_medtech",
    name: "Healthcare, MedTech, Diagnostics & Telemedicine",
    icon: "HeartPulse",
    keywords: [
      "health", "medtech", "medicine", "pharma", "pharmeasy", "apollo", "practo", "1mg",
      "qure.ai", "diagnostic", "clinic", "hospital", "patient", "doctor", "telemedicine", "ecg", "pathology", "abdm"
    ],
    incumbents: {
      names: ["Apollo 24|7", "PharmEasy", "Tata 1mg", "Practo", "Qure.ai", "Agatsa"],
      playbook: "Discount medicine delivery (15-20% burn), enterprise hospital chain tie-ups, and AI diagnostic radiology screening.",
      vulnerabilities: [
        "Massive cash burn on generic pharmacy discounting with razor-thin EBITDA margins (PharmEasy write-downs).",
        "Poor penetration in Tier-2/Tier-3 Primary Health Centres (PHCs) and district government civil hospitals.",
        "Monolithic closed architectures that resist interoperability with ABDM (Ayushman Bharat Digital Mission)."
      ],
      marketCapOrFunding: "₹20,000+ Cr enterprise valuations, but suffering high working capital friction."
    },
    benchmarks: {
      healthyGrossMarginMin: 45,
      acceptableDiscountDependencyMax: 15,
      targetRepeatRateMin: 55,
      maxSlaBreachTolerance: 2,
      typicalAovInr: 850
    },
    goodDataCriteria: [
      { metric: "Clinical Validation Accuracy", benchmark: "≥96% sensitivity & specificity vs NABL/CDSCO lab standards", whyItWins: "Mandatory requirement for state health department procurement." },
      { metric: "Gross Contribution Margin", benchmark: "≥50% on diagnostic tests or proprietary devices", whyItWins: "Insulates the company against pharmacy price wars." },
      { metric: "ABDM Interoperability", benchmark: "M1, M2, M3 compliance with certified FHIR/HL7 data pipelines", whyItWins: "Allows instant integration into 25,000+ government hospitals and Ayushman Arogya Mandirs." }
    ],
    badDataCriteria: [
      { metric: "Generic Drug Reselling", warning: "Reselling branded medicines with 18% discounts", whyItFails: "Gross margins are <10%, and Tata 1mg or Apollo will outspend you on marketing 50-to-1." },
      { metric: "Unvalidated AI Claims", warning: "Claiming 'AI diagnostic' without clinical trial or ethical committee approval", whyItFails: "Instantly rejected by government medical boards and poses massive legal liability." },
      { metric: "Zero Hardware Ownership", warning: "Acting as an appointment booking aggregator", whyItFails: "Practo already owns this space with negligible switching costs for doctors." }
    ],
    sharkTankRoasts: {
      noUspRoast: "You are an online pharmacy with a generic website giving 20% discount on paracetamol. PharmEasy and Tata 1mg have burned thousands of crores doing that and still struggle for profitability. What is your proprietary intellectual property? You have none.",
      thinMarginRoast: "You have an 8% margin after paying logistics and cold-chain packaging for insulin. One spoiled vial destroys the margin of 10 customer orders.",
      discountTrapRoast: "Patients only order from you because of the first-time coupon. As soon as you charge MRP, they walk down to their neighborhood chemist.",
      apiWrapperRoast: "You built a WhatsApp bot that summarizes lab reports using OpenAI. Any pathology lab can replicate this in an afternoon for $5."
    },
    uspValidationRules: {
      defensibleMoats: [
        "Proprietary CDSCO/ISO 13485 certified point-of-care diagnostic hardware (e.g. handheld 12-lead ECG or biochemistry cartridge)",
        "Deep integrations into Ayushman Bharat (ABDM) and National Health Mission (NHM) district hospital workflows",
        "Clinical trials published in peer-reviewed medical journals with patented biomarker algorithms"
      ],
      fatalWeaknesses: [
        "Reselling medicines without proprietary cold-chain logistics or exclusive manufacturer margins",
        "Software-only doctor appointment calendar with no clinical workflow lock-in",
        "Lack of medical regulatory approvals (CDSCO, CE, or ISO 13485)"
      ]
    },
    prescriptivePivots: [
      "Pivot to Point-of-Care MedTech: Bundle low-cost diagnostic hardware (e.g. rapid hemoglobin or urine screening) for rural PHC clinics.",
      "Bid for National Health Mission (NHM) and District Civil Hospital diagnostic tenders under GFR 170 where multinational medical device makers quote 5x higher.",
      "Integrate certified ABDM M1/M2/M3 digital health record rails to become the compliance backbone for state clinics.",
      "Focus on preventative occupational screening for state transport workers (MSRTC) or police personnel."
    ],
    probingQuestions: [
      "Is your diagnostic tech certified by CDSCO or tested in an ICMR/NABL accredited laboratory?",
      "Are you selling commoditized medicines or do you own proprietary diagnostic IP / hardware?",
      "What is your gross margin per patient consultation or diagnostic test?",
      "How are you compliant with ABDM (Ayushman Bharat Digital Mission) health record protocols?"
    ]
  },

  agritech_farming: {
    id: "agritech_farming",
    name: "AgriTech, Precision Farming & Produce Supply Chain",
    icon: "Sprout",
    keywords: [
      "agri", "agritech", "farm", "farmer", "crop", "soil", "harvest", "mandi", "fertilizer",
      "pesticide", "dehaat", "ninjacart", "agrostar", "cropin", "irrigation", "fpo"
    ],
    incumbents: {
      names: ["DeHaat", "Ninjacart", "AgroStar", "CropIn", "WayCool"],
      playbook: "Input distribution (seeds/chemicals), B2B mandi procurement, satellite remote sensing, and warehouse supply chain consolidation.",
      vulnerabilities: [
        "High post-harvest perishability loss (12-18% transit spoilage in fresh produce).",
        "Farmer trust deficit: Farmers reject pure mobile apps unless accompanied by village-level field officers or hardware proof.",
        "Heavy working capital exposure to mandi payment cycles and credit defaults."
      ],
      marketCapOrFunding: "₹8,000+ Cr venture capital deployed, facing high logistics friction in rural distribution."
    },
    benchmarks: {
      healthyGrossMarginMin: 28,
      acceptableDiscountDependencyMax: 10,
      targetRepeatRateMin: 65,
      maxSlaBreachTolerance: 5,
      typicalAovInr: 1200
    },
    goodDataCriteria: [
      { metric: "Post-Harvest Spoilage Rate", benchmark: "<4% transit wastage", whyItWins: "Saves 3x more money than price negotiations with farmers." },
      { metric: "Verifiable Yield Improvement", benchmark: "≥18% audited increase in crop yield per acre", whyItWins: "Makes the solution indispensable to Farmer Producer Organizations (FPOs) and Krishi Vigyan Kendras." },
      { metric: "IoT Ground Truth Telemetry", benchmark: "Direct NPK soil sensors or weather micro-station logs", whyItWins: "Satellite imagery alone has 30% error; ground sensors provide 99% defensible data." }
    ],
    badDataCriteria: [
      { metric: "Mandi Arbitrage Brokerage", warning: "Buying from mandi and selling to retail with <6% margin", whyItFails: "One truck breakdown or diesel price hike destroys annual profitability." },
      { metric: "WhatsApp Crop Advisory", warning: "Giving text advice without sensor or satellite ground truth", whyItFails: "Zero customer stickiness; farmers abandon the service after one bad crop cycle." },
      { metric: "Unpaid Farmer Credit Balances", warning: "Over 35% receivables outstanding past 60 days", whyItFails: "Creates severe liquidity crunches during monsoon planting seasons." }
    ],
    sharkTankRoasts: {
      noUspRoast: "You are acting as an informal mandi middleman with a smartphone. Ninjacart and DeHaat have massive cold storages and fleets. If you're just buying tomatoes in Nashik and driving them to Mumbai, you're not a tech startup — you're a transport broker with app overhead.",
      thinMarginRoast: "A 5% gross margin on perishable vegetables means that if 3 crates rot in transit, your entire trip is negative EBITDA.",
      discountTrapRoast: "Farmers only bought your fertilizer because you gave them a 15% introductory subsidy out of your seed funding. Next season, they will buy from the local cooperative store.",
      apiWrapperRoast: "You are pulling free Sentinel-2 satellite images and running basic NDVI index formulas that any college student can write in Python. That is not a patentable moat."
    },
    uspValidationRules: {
      defensibleMoats: [
        "Proprietary solar-powered IoT soil probes measuring real-time NPK, moisture, and EC with 2-year battery life",
        "Direct procurement contracts with 50+ registered FPOs integrated into state e-NAM mandi platforms",
        "Patented low-cost micro-cold storage units using phase-change materials (PCM) running without grid electricity"
      ],
      fatalWeaknesses: [
        "No hardware or physical field presence — purely expecting farmers to type queries on an app",
        "Pure produce brokerage with no cold chain or grading infrastructure",
        "Zero integration with state agriculture department subsidies or e-NAM"
      ]
    },
    prescriptivePivots: [
      "Equip your agritech solution with patented IoT ground sensors to bid for Maharashtra Agriculture Department smart village pilot tenders.",
      "Partner with registered Farmer Producer Organizations (FPOs) to become their official digital quality grading and traceability partner.",
      "Integrate with the PM Fasal Bima Yojana (PMFBY) crop insurance verification pipeline using tamper-proof geotagged telemetry.",
      "Utilize GFR 2017 Rule 170 to qualify for state horticulture and water conservation tenders with zero prior turnover requirements."
    ],
    probingQuestions: [
      "Do you own ground-level IoT soil/weather sensors or are you just repackaging free satellite imagery?",
      "What is your actual post-harvest transit spoilage rate between the farm gate and the buyer?",
      "What is your net margin per ton after factoring in rural diesel logistics and farmer credit write-offs?",
      "Why should an FPO with 1,000 farmers trust your recommendations over government Krishi officers?"
    ]
  },

  cleantech_ev_energy: {
    id: "cleantech_ev_energy",
    name: "CleanTech, EV, Battery Tech & Renewable Energy",
    icon: "Zap",
    keywords: [
      "clean", "cleantech", "ev", "battery", "solar", "energy", "ola electric", "ather",
      "blusmart", "charging", "bms", "lithium", "waste", "carbon", "grid", "power"
    ],
    incumbents: {
      names: ["Ola Electric", "Ather Energy", "BluSmart", "Log9 Materials", "Pravaig", "Tata Power EV"],
      playbook: "Mega-factory cell manufacturing, proprietary fast-charging networks, fleet leasing, and government FAME-II/PM E-Drive subsidies.",
      vulnerabilities: [
        "Thermal runaway & battery fires during Indian summer heatwaves (48°C ambient temperatures).",
        "High warranty expense and cell degradation claims from consumer abuse.",
        "Massive capex requirements for proprietary charging infrastructure."
      ],
      marketCapOrFunding: "₹50,000+ Cr public market and venture funding, with heavy regulatory scrutiny on AIS-156 safety compliance."
    },
    benchmarks: {
      healthyGrossMarginMin: 32,
      acceptableDiscountDependencyMax: 10,
      targetRepeatRateMin: 40,
      maxSlaBreachTolerance: 1,
      typicalAovInr: 85000
    },
    goodDataCriteria: [
      { metric: "Thermal Runaway & AIS 156 Compliance", benchmark: "Active telemetry monitoring cell temperature with zero thermal failures over 100,000 km", whyItWins: "Mandatory qualification for government fleet electrification tenders." },
      { metric: "Battery Cycle Life", benchmark: "≥2,500 cycles with <15% capacity degradation", whyItWins: "Enables 5-year municipal fleet contracts with positive ROI." },
      { metric: "CAN Bus IoT Telemetry", benchmark: "Sub-second cell-level telemetry streamed to cloud with automated predictive fault alerts", whyItWins: "Converts hardware into high-margin recurring SaaS contracts for municipal fleets." }
    ],
    badDataCriteria: [
      { metric: "Re-badged Imported CKD Kits", warning: "Importing uncertified Chinese battery packs and slapping your brand sticker", whyItFails: "Immediate disqualification under Make in India guidelines; high fire risk under Indian weather." },
      { metric: "Unverified Range Claims", warning: "Advertising 120km range but achieving only 65km in real-world commercial loads", whyItFails: "Fleets reject renewals, and government departments levy heavy liquidated damages." },
      { metric: "Zero Battery Management System (BMS) IP", warning: "Using off-the-shelf dumb BMS with no thermal logging", whyItFails: "Zero defensibility and cannot integrate into smart municipal grid systems." }
    ],
    sharkTankRoasts: {
      noUspRoast: "You are assembling imported battery cells into a metal box with a generic Chinese BMS. Ather has hundreds of patents and Ola has a billion-dollar megafactory. If you have no proprietary battery chemistry, no patented thermal management, and no fleet software, YOU GOT NO USP.",
      thinMarginRoast: "A 12% margin on an EV powertrain means that a single recalled battery pack wipes out your profit on 20 vehicle sales.",
      discountTrapRoast: "Consumers only bought your electric scooter because of state and central subsidies. Now that FAME subsidies are reduced, your sales pipeline has collapsed.",
      apiWrapperRoast: "You created an EV charging locator app. Google Maps and Tata Power already do this natively on in-dash vehicle screens."
    },
    uspValidationRules: {
      defensibleMoats: [
        "Patented liquid-immersion thermal cooling technology tested under 50°C Indian peak summer conditions",
        "Proprietary smart BMS architecture with cell-balancing algorithms and certified AIS 156 Phase 2 compliance",
        "Exclusive municipal or public transit deployment agreements (e.g. Pune PMPML bus depot solar microgrids)"
      ],
      fatalWeaknesses: [
        "Imported kit assembly with no domestic testing or Indian patents",
        "Zero telematics integration — cannot monitor battery health remotely",
        "Lack of certified ARAI or ICAT homologation certificates"
      ]
    },
    prescriptivePivots: [
      "Pivot from consumer retail EVs to specialized municipal fleet electrification: Retrofit municipal garbage trucks or public transit feeder vans.",
      "Develop proprietary CAN bus IoT telemetry modules that monitor commercial fleet battery health in real time for state transport undertakings.",
      "Bid for municipal smart city EV charging & solar microgrid tenders under GFR 170 where legacy utilities (Tata Power, Adani) quote exorbitant infrastructure rates.",
      "Specialize in second-life battery energy storage systems (BESS) for rural government clinics and schools."
    ],
    probingQuestions: [
      "Do you design your own BMS firmware and thermal cooling systems, or are you assembling imported kits?",
      "Is your battery pack certified under ARAI/ICAT AIS-156 Phase 2 standards?",
      "What is the verified cell capacity degradation after 1,500 fast-charge cycles in 45°C ambient heat?",
      "What makes your technology superior to Ather's or Tata Power's commercial fleet solutions?"
    ]
  },

  fintech_lending_payments: {
    id: "fintech_lending_payments",
    name: "FinTech, Digital Lending & Embedded Payments",
    icon: "CreditCard",
    keywords: [
      "fintech", "payment", "lending", "loan", "razorpay", "phonepe", "paytm", "cred",
      "bharatpe", "zerodha", "credit", "banking", "rbi", "upi", "nbfc", "insurance"
    ],
    incumbents: {
      names: ["Razorpay", "PhonePe", "Paytm", "CRED", "BharatPe", "Zerodha"],
      playbook: "Zero-fee UPI distribution, QR merchant acquisition, high-margin personal loan cross-selling, and payment gateway infrastructure.",
      vulnerabilities: [
        "Heavy regulatory crackdowns from RBI on digital lending guidelines, FLDG (First Loss Default Guarantee), and KYC.",
        "Razor-thin margins on commoditized UPI payments (zero Merchant Discount Rate on basic P2M).",
        "Escalating default rates (NPAs) on unsecured instant consumer micro-loans."
      ],
      marketCapOrFunding: "₹2,00,000+ Cr aggregate ecosystem valuation, facing intense regulatory compliance overhead."
    },
    benchmarks: {
      healthyGrossMarginMin: 55,
      acceptableDiscountDependencyMax: 10,
      targetRepeatRateMin: 70,
      maxSlaBreachTolerance: 0.1,
      typicalAovInr: 4500
    },
    goodDataCriteria: [
      { metric: "Non-Performing Asset (NPA) Rate", benchmark: "<1.8% 90-day gross default rate", whyItWins: "Proves institutional underwriting quality to RBI-registered banking partners." },
      { metric: "Net Interest Margin (NIM)", benchmark: "≥6.5% after cost of funds and credit loss provisions", whyItWins: "Ensures sustainable profitability without relying on venture equity to absorb bad loans." },
      { metric: "Alternative Data Underwriting", benchmark: "Direct integration with GSTN, Account Aggregator (AA), and utility payment pipelines", whyItWins: "Underwrites MSMEs and government contractors without requiring 3 years of audited collateral." }
    ],
    badDataCriteria: [
      { metric: "Cashback-Driven GMV", warning: "Acquiring users by giving ₹50 cashback on ₹100 recharges", whyItFails: "Creates catastrophic churn; users vanish the second cashbacks cease." },
      { metric: "Unregulated NBFC Pass-Through", warning: "Lending via unregulated loan-shark apps without explicit RBI NBFC registration", whyItFails: "Leads to immediate regulatory shutdown and app store bans." },
      { metric: "Skyrocketing Customer Acquisition Cost", warning: "CAC exceeds 12 months of net customer revenue", whyItFails: "Burns balance sheets before reaching unit break-even." }
    ],
    sharkTankRoasts: {
      noUspRoast: "You are an instant loan app that connects to an existing NBFC API and charges a 2% origination fee. PhonePe and CRED have 100 million KYC-verified users and can launch your exact feature in a single sprint. You have no captive distribution, no proprietary balance sheet, and NO USP.",
      thinMarginRoast: "You are operating a payment gateway charging 1.8% MDR while paying 1.5% interchange. You need ₹5,000 Crores of monthly volume just to pay your engineering team.",
      discountTrapRoast: "Your transaction volume is 90% driven by scratch cards and cashbacks. The day you stop giving out free money, your transaction volume will drop to zero.",
      apiWrapperRoast: "You don't own an NBFC license, you don't own payment rails, and you don't own underwriting algorithms. You are a UI wrapper on someone else's banking license."
    },
    uspValidationRules: {
      defensibleMoats: [
        "Proprietary alternative credit underwriting engine utilizing verified GST invoices and public procurement milestone completion records",
        "Direct integration into state treasury payment gateways (e.g. Maharashtra Cyber Treasury / GRAS) for automated invoice discounting",
        "RBI Regulatory Sandbox cohort certification with patent-pending escrow reconciliation protocol"
      ],
      fatalWeaknesses: [
        "Unsecured personal lending with no verified income or bureau scoring",
        "Relying entirely on third-party NBFC APIs with no exclusivity or risk-sharing",
        "Lack of compliance with RBI Digital Lending Directions (Sept 2022)"
      ]
    },
    prescriptivePivots: [
      "Pivot to B2G Supply Chain Financing: Specialize in bill discounting for DPIIT startups and MSMEs executing government contracts under GFR 170.",
      "Integrate directly with the Account Aggregator (AA) and GeM Sahay framework to underwrite verified government purchase orders.",
      "Provide automated escrow and milestone-based smart payment disbursements for municipal public works.",
      "Target underserved rural cooperatives (PCCs) with dedicated digital ledger software that legacy payment gateways ignore."
    ],
    probingQuestions: [
      "What is your gross 90-day NPA (default) rate across your loan book?",
      "Do you hold your own RBI NBFC license or are you entirely reliant on third-party lending partners?",
      "What alternative proprietary data points do you use to underwrite borrowers that CIBIL or Experian miss?",
      "Why won't Razorpay or PhonePe crush your margins if they enter your specific customer vertical?"
    ]
  },

  edtech_skilling: {
    id: "edtech_skilling",
    name: "EdTech, Vocational Skilling & Higher Education",
    icon: "GraduationCap",
    keywords: [
      "edtech", "education", "course", "school", "college", "student", "teacher", "learning",
      "physicswallah", "byju", "unacademy", "eruditus", "upgrad", "skilling", "nsdc"
    ],
    incumbents: {
      names: ["PhysicsWallah", "Byju's", "Unacademy", "Eruditus", "UpGrad"],
      playbook: "Celebrity endorsements, predatory multi-year loan financing, offline hybrid tuition centers, and aggressive tele-calling sales armies.",
      vulnerabilities: [
        "Catastrophic collapse of high-pressure sales models (Byju's debt default and insolvency).",
        "Extremely low online course completion rates (industry average is <12%).",
        "Exorbitant customer acquisition costs (CAC) consuming 60%+ of tuition fees."
      ],
      marketCapOrFunding: "Historic ₹1,50,000+ Cr ecosystem, now suffering intense consolidation and consumer distrust."
    },
    benchmarks: {
      healthyGrossMarginMin: 60,
      acceptableDiscountDependencyMax: 15,
      targetRepeatRateMin: 50,
      maxSlaBreachTolerance: 5,
      typicalAovInr: 8500
    },
    goodDataCriteria: [
      { metric: "Verifiable Job Placement Rate", benchmark: "≥75% verified employment with audited salary uplift", whyItWins: "The only metric institutional buyers, state skilling missions, and parents genuinely care about." },
      { metric: "Course Completion Rate", benchmark: "≥65% active course completion with proctored capstone projects", whyItWins: "Proves engagement and drives 50%+ organic word-of-mouth enrollments." },
      { metric: "NSDC / Skill India Alignment", benchmark: "Certified under National Skill Qualification Framework (NSQF Level 4-7)", whyItWins: "Mandatory qualification to win state vocational skilling and ITI modernization contracts." }
    ],
    badDataCriteria: [
      { metric: "Predatory NBFC Financing", warning: "Locking parents into non-cancelable 3-year loans for pre-recorded videos", whyItFails: "Triggers legal lawsuits, parent protests, and consumer court penalties." },
      { metric: "Pre-recorded Video Library", warning: "Selling static video playlists with zero live mentorship or labs", whyItFails: "YouTube and free open-source content has made static lecture videos a commodity." },
      { metric: "Fake Placement Guarantees", warning: "Promising 100% placement without hiring partner agreements", whyItFails: "Breaches ASCI guidelines and causes massive brand destruction." }
    ],
    sharkTankRoasts: {
      noUspRoast: "You are selling pre-recorded coding tutorials behind a paywall. YouTube has thousands of hours of better content for free, and PhysicsWallah sells full courses for ₹3,000. Why would anyone pay you ₹40,000 for videos? YOU GOT NO USP.",
      thinMarginRoast: "You are spending 70% of every course fee on Google Ads and tele-callers. You are not an education company; you are an ad agency with a Moodle website.",
      discountTrapRoast: "You offer an '80% scholarship' on a ₹1,00,000 course that was never worth ₹20,000. It's a transparent sales gimmick that educated consumers see right through.",
      apiWrapperRoast: "You plugged ChatGPT into textbook PDFs and called it an 'AI personal tutor'. Every school kid has ChatGPT open in another tab anyway."
    },
    uspValidationRules: {
      defensibleMoats: [
        "Official accreditation with National Skill Development Corporation (NSDC) and state ITI technical training boards",
        "Guaranteed hiring consortia with 50+ enterprise employers signed to non-exclusive hiring pipelines",
        "Proprietary virtual simulator hardware / interactive labs for industrial trades (welding, CNC, drone piloting)"
      ],
      fatalWeaknesses: [
        "Unaccredited coding bootcamps with no corporate placement partners",
        "Pre-recorded content with no interactive mentorship or lab infrastructure",
        "Relying on cold tele-calling sales teams to push courses on credit"
      ]
    },
    prescriptivePivots: [
      "Pivot to B2G Vocational Skilling: Partner with Maharashtra State Skill Development Society (MSSDS) under GFR 170 to train youth on drone operations or solar technician trades.",
      "Transition from consumer retail to B2B Corporate Upskilling: Sell directly to IT and manufacturing firms with employer-sponsored tuition.",
      "Implement proctored competency simulators that verify real-world skills rather than multiple-choice quizzes.",
      "Adopt PhysicsWallah's low-price high-volume model: Cut prices by 75% to eliminate ad spend and build an organic student army."
    ],
    probingQuestions: [
      "What is your verified placement rate and median starting CTC for graduating batches?",
      "What percentage of enrolled students actually complete 100% of the curriculum?",
      "Is your curriculum aligned with the National Skills Qualifications Framework (NSQF)?",
      "Why should a student pay for your course instead of watching free tutorials on YouTube?"
    ]
  },

  logistics_dronetech: {
    id: "logistics_dronetech",
    name: "Logistics, Supply Chain, DroneTech & Smart Infra",
    icon: "Truck",
    keywords: [
      "logistics", "drone", "supply chain", "cargo", "delhivery", "shiprocket", "shadowfax",
      "garuda", "ideaforge", "freight", "warehouse", "tracking", "gps", "fleet", "transport"
    ],
    incumbents: {
      names: ["Delhivery", "Shiprocket", "Shadowfax", "Garuda Aerospace", "ideaForge", "Siemens Logistics"],
      playbook: "Nationwide automated sortation hubs, automated shipping aggregator APIs, DGCA Type Certified defense drones, and multi-year corporate 3PL contracts.",
      vulnerabilities: [
        "High Return-to-Origin (RTO) rates on Cash-on-Delivery (COD) e-commerce parcels (22-30% RTO).",
        "Heavy capital depreciation on automated warehouse sortation facilities.",
        "Rigid enterprise software that cannot handle rapid sandbox pilots or localized municipal transit routing."
      ],
      marketCapOrFunding: "₹35,000+ Cr public enterprise valuation across major logistics aggregators."
    },
    benchmarks: {
      healthyGrossMarginMin: 35,
      acceptableDiscountDependencyMax: 10,
      targetRepeatRateMin: 65,
      maxSlaBreachTolerance: 2,
      typicalAovInr: 450
    },
    goodDataCriteria: [
      { metric: "Return-to-Origin (RTO) Rate", benchmark: "<6% on commercial parcels", whyItWins: "Saves ₹80–₹120 in reverse logistics burn per failed package." },
      { metric: "DGCA Type Certification & Indigenous Content", benchmark: "DGCA Type Certified drone with >60% indigenous Indian hardware", whyItWins: "Mandatory statutory compliance to participate in government drone surveys and defense tenders." },
      { metric: "Cryptographic GPS / Telemetry Proof", benchmark: "Sub-10 second encrypted GPS telemetry with geofence breach alerts", whyItWins: "Required for high-value government cargo, municipal cash-in-transit, and smart city pilots." }
    ],
    badDataCriteria: [
      { metric: "White-Label Courier Reseller", warning: "Reselling Delhivery/BlueDart APIs with a 5% markup", whyItFails: "Shiprocket already has 100x your scale and negotiates bulk carrier rates you can never match." },
      { metric: "Uncertified Drone Assembly", warning: "Flying drones built with uncertified hobbyist parts without DGCA Type Certification", whyItFails: "Illegal under Drone Rules 2021; immediate grounding and police seizure." },
      { metric: "Manual Excel Driver Logs", warning: "Tracking logistics delivery using phone calls and paper logs", whyItFails: "Disqualified from government procurement tenders and enterprise 3PL contracts." }
    ],
    sharkTankRoasts: {
      noUspRoast: "You are a shipping aggregator that plugs into Delhivery and Shadowfax APIs and charges an extra ₹5 per shipment. Shiprocket has already mastered this at scale. If you own no planes, no trucks, no proprietary routing algorithms, and no drones, YOU GOT NO USP.",
      thinMarginRoast: "You're making ₹3 per delivered parcel while absorbing the risk of lost items and COD reconciliation. One stolen shipment erases the margin of 500 successful deliveries.",
      discountTrapRoast: "Sellers only use your shipping dashboard because you offered them ₹500 free shipping credits. The day they spend the credit, they switch back to Shiprocket.",
      apiWrapperRoast: "You assembled a quadcopter using Chinese parts from AliExpress and wrote an Android app. ideaForge and Garuda have defense-grade patents and DGCA Type Certificates. You cannot legally fly near any government installation."
    },
    uspValidationRules: {
      defensibleMoats: [
        "DGCA Type Certified autonomous drone platform with Indian-designed flight controller firmware",
        "Proprietary AI route optimization algorithm proven to reduce municipal transit fuel consumption by ≥22%",
        "Specialized cold-chain telemetry hardware integrated into medical and organ transport protocols"
      ],
      fatalWeaknesses: [
        "Uncertified drones operating without NPNT (No Permission, No Takeoff) compliance",
        "Generic courier booking portal with no proprietary warehouse assets",
        "Lack of real-time GPS hardware integration"
      ]
    },
    prescriptivePivots: [
      "Pivot to Government Drone Surveys: Leverage your DPIIT status under GFR 170 to bid for SVAMITVA village land mapping tenders.",
      "Specialize in Municipal Smart Traffic Routing: Deploy your routing algorithms to optimize municipal garbage collection and emergency vehicle green corridors.",
      "Integrate IoT cold-chain temperature telemetry for government blood bank and vaccine distribution networks.",
      "Form a consortium with registered hardware startups to offer complete turnkey logistics solutions."
    ],
    probingQuestions: [
      "Are your drones DGCA Type Certified with NPNT (No Permission, No Takeoff) compliance?",
      "What is your net margin per delivery after deducting carrier freight charges and reverse logistics?",
      "How does your routing algorithm outperform Google Maps or standard open-source TSP solvers?",
      "Do you provide cryptographically verified GPS and temperature telemetry logs for high-value cargo?"
    ]
  },

  defensetech_aerospace: {
    id: "defensetech_aerospace",
    name: "DefenseTech, Aerospace & Tactical DeepTech",
    icon: "ShieldAlert",
    keywords: [
      "defense", "defensetech", "military", "army", "navy", "airforce", "aerospace", "tactical",
      "zen technologies", "tonbo", "mistral", "bel", "radar", "surveillance", "weapon", "idex"
    ],
    incumbents: {
      names: ["Zen Technologies", "Tonbo Imaging", "Mistral Solutions", "Bharat Electronics (BEL)", "Tata Advanced Systems"],
      playbook: "Heavy military-grade R&D, long procurement cycles (24-36 months), iDEX (Innovations for Defence Excellence) grants, and indigenous combat simulation.",
      vulnerabilities: [
        "Slow software release cycles; multi-year development timelines.",
        "High cost overhead on legacy ruggedized embedded computing hardware.",
        "Difficulty scaling commercial Edge AI computer vision into agile tactical squads."
      ],
      marketCapOrFunding: "₹50,000+ Cr defense sector valuations, backed by Atmanirbhar Bharat defense indigenization mandates."
    },
    benchmarks: {
      healthyGrossMarginMin: 65,
      acceptableDiscountDependencyMax: 0,
      targetRepeatRateMin: 80,
      maxSlaBreachTolerance: 0.01,
      typicalAovInr: 2500000
    },
    goodDataCriteria: [
      { metric: "Indigenous Content (IC) Percentage", benchmark: "≥60% Indigenous Design and Content (Make in India IDDM category)", whyItWins: "Statutory requirement to win Indian Armed Forces capital procurement tenders." },
      { metric: "MIL-STD-810G & IP67 Ruggedization", benchmark: "Tested under extreme thermal shock (-20°C to +55°C) and heavy ballistic vibration", whyItWins: "Unlocks direct field trials with Indian Army Northern and Eastern Commands." },
      { metric: "Zero Adversarial Supply Chain Dependency", benchmark: "100% verification that no critical chips or firmware originate from adversarial nations", whyItWins: "Mandatory security clearance from Ministry of Defence (MoD)." }
    ],
    badDataCriteria: [
      { metric: "Re-badged Consumer COTS Hardware", warning: "Using plastic consumer drones or off-the-shelf cameras with camouflage paint", whyItFails: "Fails within 10 minutes of military electromagnetic jamming or field drop tests." },
      { metric: "Unencrypted Wireless Communications", warning: "Using standard 2.4GHz Wi-Fi without frequency hopping or AES-256 encryption", whyItFails: "Severe national security hazard; immediate blacklisting by military intelligence." },
      { metric: "Foreign IP Licensing", warning: "Acting as an Indian sales agent for foreign defense products without technology transfer", whyItFails: "Disqualified under Make in India Category 1 priority." }
    ],
    sharkTankRoasts: {
      noUspRoast: "You bought an off-the-shelf commercial drone, spray-painted it olive green, and called it 'tactical defense technology'. In real combat, electronic warfare jammers will knock it out of the sky in 15 seconds. You have zero MIL-STD certification, no FPGA custom firmware, and NO USP.",
      thinMarginRoast: "You are bidding on military tenders with a 15% margin. Defense procurement takes 18 months for trial signoffs; your company will starve to death waiting for the first milestone payment.",
      discountTrapRoast: "You cannot discount your way into the Indian Armed Forces. The military buys on reliability, indigenous content, and life-cycle support, not bargain-basement pricing.",
      apiWrapperRoast: "You are running basic OpenCV object detection on a Raspberry Pi. Zen Technologies and Tonbo Imaging have patented thermal imaging cores that work in pitch-black smoke."
    },
    uspValidationRules: {
      defensibleMoats: [
        "100% indigenous software stack and custom PCB/FPGA designs compliant with MoD IDDM procurement rules",
        "Winner of an official iDEX (Innovations for Defence Excellence) or Make-II challenge award",
        "Patented anti-jamming communication protocols operating across tactical mesh networks"
      ],
      fatalWeaknesses: [
        "Reliance on imported flight controllers or open-source vulnerable codebases",
        "Zero environmental testing certificates from authorized defense labs (e.g. CQAE or ERTL)",
        "Lack of security vetting and industrial license for defense production"
      ]
    },
    prescriptivePivots: [
      "Apply directly to the Ministry of Defence iDEX challenge grants for non-dilutive R&D funding up to ₹1.5 Cr.",
      "Structure your solutions for state police homeland security, border surveillance, and anti-drone perimeter security.",
      "Obtain MIL-STD-810G ruggedization certification from NABL-accredited defense testing laboratories.",
      "Form a consortium with established defense public sector undertakings (BEL or HAL) as an agile software partner."
    ],
    probingQuestions: [
      "What is the exact percentage of Indigenous Content (IC) in your hardware and software architecture?",
      "Has your product passed MIL-STD-810G environmental testing and anti-jamming trials?",
      "Are you registered on the iDEX (Innovations for Defence Excellence) defense startup portal?",
      "How do you protect your communication signals against active electronic counter-measures (ECM)?"
    ]
  },

  saas_enterprise_ai: {
    id: "saas_enterprise_ai",
    name: "SaaS, Enterprise AI, DevTools & DeepTech",
    icon: "Cpu",
    keywords: [
      "saas", "software", "ai", "enterprise", "zoho", "freshworks", "postman", "hasura",
      "sarvam", "llm", "api", "cloud", "b2b", "automation", "crm", "erp"
    ],
    incumbents: {
      names: ["Zoho", "Freshworks", "Postman", "Hasura", "Sarvam AI", "Microsoft Enterprise"],
      playbook: "Product-led growth (PLG), comprehensive product suites (Zoho One), multi-tenant enterprise security, and massive developer communities.",
      vulnerabilities: [
        "Monolithic enterprise bloat; slow to customize for specific Indian state government ERPs and bilingual regional workflows.",
        "High cost of seats ($50–$150/user/month) pricing out state departments and municipal corporations.",
        "Data sovereignty concerns when enterprise customer data is hosted in foreign US cloud regions."
      ],
      marketCapOrFunding: "₹80,000+ Cr enterprise valuation across global SaaS leaders."
    },
    benchmarks: {
      healthyGrossMarginMin: 75,
      acceptableDiscountDependencyMax: 15,
      targetRepeatRateMin: 85,
      maxSlaBreachTolerance: 0.1,
      typicalAovInr: 250000
    },
    goodDataCriteria: [
      { metric: "Net Dollar Retention (NDR)", benchmark: "≥110% annual net expansion", whyItWins: "Proves that existing accounts grow their contract value organically without sales push." },
      { metric: "Data Sovereignty & Security Compliance", benchmark: "MeitY-empanelled cloud hosting, SOC 2 Type II, and ISO 27001 certification", whyItWins: "Mandatory qualification to handle confidential government records and citizen data." },
      { metric: "Domain-Specific Fine-Tuned SLM", benchmark: "Proprietary Small Language Model fine-tuned on regional languages (e.g. Marathi/Hindi) with 4x lower inference cost", whyItWins: "Crushes generic OpenAI API wrappers on latency, cost, and legal data privacy." }
    ],
    badDataCriteria: [
      { metric: "Thin OpenAI API Wrapper", warning: "A UI dashboard that simply calls api.openai.com without proprietary models or data", whyItFails: "OpenAI or Microsoft will release your entire product as a native button next month." },
      { metric: "Monthly Customer Churn >5%", warning: "Losing more than 5% of your subscriber base every month", whyItFails: "You are filling a leaky bucket; your customer lifetime value (LTV) collapses." },
      { metric: "Foreign Data Storage", warning: "Routing citizen or enterprise data through unapproved offshore servers", whyItFails: "Immediate disqualification under the Digital Personal Data Protection (DPDP) Act 2023." }
    ],
    sharkTankRoasts: {
      noUspRoast: "You spent a weekend connecting the OpenAI API to a Tailwind frontend and called it an 'Enterprise AI Agent'. You own no proprietary models, no exclusive training data, and no enterprise integrations. Zoho or Freshworks can clone your entire feature set in an afternoon. YOU GOT NO USP.",
      thinMarginRoast: "You are charging $20/month while your OpenAI inference API bills are $18/month. As soon as users actually use your product heavily, your gross margin turns negative.",
      discountTrapRoast: "Your enterprise pilot users only signed up because you gave them 6 months of free access. The moment you ask them to sign an annual contract, they will turn you off.",
      apiWrapperRoast: "Your entire company is one API key away from extinction. If OpenAI changes their terms of service or raises their token price, your business model evaporates."
    },
    uspValidationRules: {
      defensibleMoats: [
        "Proprietary Small Language Model (SLM) trained on vernacular legal and procurement datasets running on air-gapped sovereign infrastructure",
        "Deep, bi-directional integration into government core databases (SAP, MahaTenders, GeM, PFMS)",
        "MeitY-empanelled cloud infrastructure compliant with DPDP Act 2023 and CERT-In security protocols"
      ],
      fatalWeaknesses: [
        "Generic chatbot wrapper with no domain adaptation or proprietary fine-tuning",
        "Lack of security certifications (no SOC 2, ISO 27001, or MeitY cloud compliance)",
        "High reliance on third-party proprietary APIs with no fallback architecture"
      ]
    },
    prescriptivePivots: [
      "Pivot from generic consumer AI chatbots to sovereign B2G Workflow Automation: Automate tender drafting, RTI query responses, and citizen grievance triaging for state departments.",
      "Fine-tune lightweight open-source models (Llama-3 / Gemma-2 / Sarvam) locally on proprietary domain knowledge to eliminate third-party API dependencies.",
      "Obtain MeitY empanelment and CERT-In security audit clearance to unlock multi-crore public sector SaaS tenders.",
      "Package your software with dedicated 60-day sandbox pilot milestones under GFR 2017 Rule 170."
    ],
    probingQuestions: [
      "Do you own and train your own models, or are you entirely dependent on OpenAI/Anthropic APIs?",
      "Where is your customer and citizen data hosted, and do you have MeitY-empanelled cloud certification?",
      "What is your Net Dollar Retention (NDR) rate across enterprise cohorts over the past 12 months?",
      "Why won't Microsoft Copilot, Zoho, or Salesforce render your product obsolete in their next update?"
    ]
  },

  d2c_retail_ecommerce: {
    id: "d2c_retail_ecommerce",
    name: "D2C Brands, Retail & Hyperlocal Commerce",
    icon: "ShoppingBag",
    keywords: [
      "d2c", "retail", "brand", "ecommerce", "mamaearth", "boat", "nykaa", "meesho",
      "licious", "product", "consumer", "cosmetics", "fashion", "apparel", "fmcg"
    ],
    incumbents: {
      names: ["Mamaearth", "BoAt", "Nykaa", "Meesho", "Licious", "Hindustan Unilever"],
      playbook: "Aggressive influencer marketing, omnichannel retail expansion (100,000+ Kirana touchpoints), performance marketing on Meta/Google, and quick commerce listings (Blinkit/Zepto).",
      vulnerabilities: [
        "Escalating customer acquisition cost (CAC) on Meta and Google Ads eroding bottom-line margins.",
        "Extreme competition from white-label copycats on Amazon, Flipkart, and Meesho.",
        "High working capital locked in channel inventory and offline distributor credit."
      ],
      marketCapOrFunding: "₹60,000+ Cr market valuation across leading digital-first consumer brands."
    },
    benchmarks: {
      healthyGrossMarginMin: 62,
      acceptableDiscountDependencyMax: 20,
      targetRepeatRateMin: 38,
      maxSlaBreachTolerance: 3,
      typicalAovInr: 950
    },
    goodDataCriteria: [
      { metric: "Contribution Margin 3 (CM3)", benchmark: "≥18% net profit after all advertising, shipping, and returns", whyItWins: "Proves that the brand generates real free cash flow and doesn't rely on equity funding to subsidize sales." },
      { metric: "Organic & Direct Traffic Share", benchmark: "≥45% of orders placed via organic search or direct brand recall", whyItWins: "Protects the business when Meta/Google ad auction prices spike." },
      { metric: "Repeat Purchase Rate", benchmark: "≥35% of customers reordering within 90 days without discount nudges", whyItWins: "Drives exponential lifetime value (LTV) relative to Customer Acquisition Cost (CAC)." }
    ],
    badDataCriteria: [
      { metric: "ROAS < 2.0 on Paid Ads", warning: "Spending ₹100 on Instagram ads to generate ₹150 of revenue", whyItFails: "Once packaging, logistics, and returns are deducted, every single sale is losing money." },
      { metric: "High Return-to-Origin (RTO) > 15%", warning: "Over 15% of COD shipments returned undelivered", whyItFails: "Courier companies charge two-way shipping, wiping out the profit of 3 successful orders." },
      { metric: "White-label Generic Reselling", warning: "Buying generic products from wholesale suppliers and simply applying your logo sticker", whyItFails: "Competitors will buy from the exact same factory and undercut your price by 30%." }
    ],
    sharkTankRoasts: {
      noUspRoast: "You bought a generic beauty serum from a third-party contract manufacturer and spent your savings on Instagram influencers. Mamaearth and Nykaa have thousands of retail shelves and massive marketing budgets. What is proprietary about your formula? Nothing. YOU GOT NO USP.",
      thinMarginRoast: "A 35% gross margin in D2C is a guaranteed path to bankruptcy. By the time you pay Meta for the click and the courier for the delivery, you are paying customers to take your product.",
      discountTrapRoast: "You run 'Buy 1 Get 1 Free' sales every weekend. Your customers don't love your brand — they love cheap bargains. The second you charge full price, sales drop 80%.",
      apiWrapperRoast: "You are dropshipping products from a wholesale catalog. Anyone with a Shopify account can set up your exact store in 30 minutes."
    },
    uspValidationRules: {
      defensibleMoats: [
        "Proprietary patented formulation, clinical dermatologist trials, or Ayush/FSSAI certified organic supply chain",
        "Direct manufacturing ownership or exclusive cooperative sourcing agreements that provide a 40% cost advantage",
        "Community-led distribution with organic customer repeat rates exceeding 45% without paid performance ads"
      ],
      fatalWeaknesses: [
        "White-label contract manufacturing with zero formulation IP",
        "ROAS below 2.0 on paid performance marketing channels",
        "Over 75% of sales dependent on aggressive promotional discounts"
      ]
    },
    prescriptivePivots: [
      "Secure proprietary IP: Reformulate your products with clinical trial backing or patented indigenous ingredients to create an unassailable barrier to entry.",
      "Explore Institutional Procurement: Register on the Government e-Marketplace (GeM) to supply certified consumer essentials to state hostels, hospitals, and cantonment boards.",
      "Diversify from paid social ads to community and offline salon/doctor referral networks to cut CAC by 60%.",
      "Adopt a subscription replenishment model with automated recurring delivery to lock in lifetime customer value."
    ],
    probingQuestions: [
      "What is your Contribution Margin 3 (CM3) after factoring in all ad spend, shipping, packaging, and RTO returns?",
      "Do you own the formulation/manufacturing IP or are you using a third-party contract manufacturer?",
      "What percentage of your total sales come organically without running paid Meta/Google ads?",
      "Why should a customer choose your brand over BoAt, Mamaearth, or Nykaa?"
    ]
  }
};

// Helper to detect sector from text
export function detectSectorFromText(text: string): SectorProfile {
  const lower = text.toLowerCase();
  let bestSector: SectorProfile = SECTOR_KNOWLEDGE_BASE["food_delivery_qcommerce"];
  let highestScore = 0;

  for (const key of Object.keys(SECTOR_KNOWLEDGE_BASE)) {
    const profile = SECTOR_KNOWLEDGE_BASE[key];
    let score = 0;
    for (const kw of profile.keywords) {
      if (lower.includes(kw)) {
        score += kw.length > 5 ? 3 : 1;
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestSector = profile;
    }
  }

  return bestSector;
}

// Check if user is asking the classic "What is my USP?" initiation question
export function isUspInitiationQuery(text: string): boolean {
  const q = text.toLowerCase().trim();
  const patterns = [
    "what is my usp",
    "what's my usp",
    "tell me my usp",
    "find my usp",
    "help me find my usp",
    "do i have a usp",
    "do we have a usp",
    "check my usp",
    "audit my usp",
    "critique my usp",
    "what is our usp",
    "shark tank",
    "shark tank test",
    "moat test",
    "what is our moat"
  ];
  return patterns.some(p => q.includes(p));
}
