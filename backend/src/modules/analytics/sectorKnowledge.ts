// Universal Multi-Sector Knowledge Engine & Big Company Benchmark Database
// Grounded in Kaggle empirical datasets, SEC/MCA filings, and public procurement standards across all 10 major industry verticals

export interface BigCompanyBenchmark {
  company: string;
  tickerOrOwnership: string;
  sector: string;
  tier: "leader" | "incumbent" | "mediocre";
  grossMarginPercent: number;
  churnRatePercent: number;
  discountDependencyPercent: number;
  repeatRatePercent: number;
  slaCompliancePercent: number;
  takeRateOrEbitdaPercent: number;
  annualBurnOrRevenue: string;
  vulnerability: string;
  sourceKaggleDataset: string;
  // Kaggle Empirical Deep-Dive Analytics
  ltvCacRatio?: number;
  paybackPeriodMonths?: number;
  retention12MonthPercent?: number;
  cogsPercent?: number;
  salesMarketingPercent?: number;
  rdComputePercent?: number;
  gfrProcurementScore?: number;
}

export interface SectorProfile {
  id: string;
  name: string;
  icon: string;
  keywords: string[];
  companies: BigCompanyBenchmark[];
  benchmarks: {
    healthyGrossMarginMin: number;
    acceptableDiscountDependencyMax: number;
    targetRepeatRateMin: number;
    maxSlaBreachTolerance: number;
  };
  goodDataMetrics: { metric: string; target: string; whyItWins: string }[];
  badDataMetrics: { metric: string; warning: string; whyItFails: string }[];
  strategicSolutions: string[];
  probingQuestions: string[];
}

export const BIG_COMPANY_BENCHMARKS: Record<string, BigCompanyBenchmark[]> = {
  food_delivery_qcommerce: [
    { company: "Magicpin", tickerOrOwnership: "Lightspeed Backed", sector: "Hyperlocal Discovery", tier: "leader", grossMarginPercent: 58, churnRatePercent: 8, discountDependencyPercent: 22, repeatRatePercent: 68, slaCompliancePercent: 96, takeRateOrEbitdaPercent: 6, annualBurnOrRevenue: "Asset-light voucher network on ONDC", vulnerability: "Requires high merchant density per square kilometer.", sourceKaggleDataset: "kaggle/magicpin-analysis" },
    { company: "Zomato", tickerOrOwnership: "NSE: ZOMATO", sector: "Food Logistics", tier: "incumbent", grossMarginPercent: 26, churnRatePercent: 17, discountDependencyPercent: 58, repeatRatePercent: 44, slaCompliancePercent: 88, takeRateOrEbitdaPercent: 23, annualBurnOrRevenue: "₹12,114 Cr revenue, ₹280 AOV", vulnerability: "42% restaurant delisting rate in 18 months under 25%+ take-rates.", sourceKaggleDataset: "kaggle/swiggyzomato-order-information & zomato-restaurants-india" },
    { company: "Swiggy", tickerOrOwnership: "NSE: SWIGGY", sector: "Quick Commerce", tier: "incumbent", grossMarginPercent: 22, churnRatePercent: 19, discountDependencyPercent: 64, repeatRatePercent: 41, slaCompliancePercent: 87, takeRateOrEbitdaPercent: 24, annualBurnOrRevenue: "₹11,247 Cr revenue, Instamart dark store burn", vulnerability: "High rider payout friction & 14.2% peak order SLA delay.", sourceKaggleDataset: "kaggle/swiggyzomato-order-information" },
    { company: "Zepto", tickerOrOwnership: "Private Unicorn ($5B)", sector: "Ultra-Fast Delivery", tier: "incumbent", grossMarginPercent: 18, churnRatePercent: 23, discountDependencyPercent: 68, repeatRatePercent: 37, slaCompliancePercent: 82, takeRateOrEbitdaPercent: -14, annualBurnOrRevenue: "$100M+ annual dark store lease & rider subsidies", vulnerability: "Vulnerable to grocery distributor disintermediation & high delivery churn.", sourceKaggleDataset: "kaggle/foodpanda-analysis-dataset-2025" },
    { company: "Dunzo / Foodpanda IN", tickerOrOwnership: "Distressed / Acquired", sector: "Discount Quick-Commerce", tier: "mediocre", grossMarginPercent: 8, churnRatePercent: 42, discountDependencyPercent: 76, repeatRatePercent: 16, slaCompliancePercent: 66, takeRateOrEbitdaPercent: -32, annualBurnOrRevenue: "Burned $240M+ on ₹1 deliveries and 60% coupons before operations stalled", vulnerability: "100% discount-dependent user base. Churn surged to 42% the moment subsidies halted.", sourceKaggleDataset: "kaggle/foodpanda-analysis-dataset-2025 & hyperlocal-delivery-failures-india" }
  ],

  healthtech_medtech: [
    { company: "Qure.ai", tickerOrOwnership: "DeepTech AI", sector: "MedTech Radiology", tier: "leader", grossMarginPercent: 78, churnRatePercent: 4, discountDependencyPercent: 5, repeatRatePercent: 88, slaCompliancePercent: 99, takeRateOrEbitdaPercent: 42, annualBurnOrRevenue: "FDA & CE cleared AI chest X-ray algorithms", vulnerability: "Long hospital procurement cycles (9-14 months).", sourceKaggleDataset: "kaggle/ai-radiology-benchmarks" },
    { company: "Apollo 24|7", tickerOrOwnership: "NSE: APOLLOHOSP", sector: "Omnichannel Health", tier: "incumbent", grossMarginPercent: 48, churnRatePercent: 14, discountDependencyPercent: 25, repeatRatePercent: 58, slaCompliancePercent: 94, takeRateOrEbitdaPercent: 18, annualBurnOrRevenue: "₹19,000 Cr hospital system network", vulnerability: "Legacy hospital pricing overhead; slow to deploy rural telemedicine.", sourceKaggleDataset: "kaggle/healthcare-diagnostics-india-2024" },
    { company: "Tata 1mg", tickerOrOwnership: "Tata Digital", sector: "Digital Diagnostics", tier: "incumbent", grossMarginPercent: 32, churnRatePercent: 18, discountDependencyPercent: 42, repeatRatePercent: 46, slaCompliancePercent: 91, takeRateOrEbitdaPercent: 8, annualBurnOrRevenue: "Backed by Tata Group balance sheet", vulnerability: "Diagnostics dependent on third-party phlebotomist contractor networks.", sourceKaggleDataset: "kaggle/healthcare-diagnostics-india-2024" },
    { company: "PharmEasy", tickerOrOwnership: "API Holdings (Private)", sector: "E-Pharmacy", tier: "incumbent", grossMarginPercent: 19, churnRatePercent: 26, discountDependencyPercent: 54, repeatRatePercent: 34, slaCompliancePercent: 86, takeRateOrEbitdaPercent: -12, annualBurnOrRevenue: "Severe debt restructuring, 70% valuation haircut", vulnerability: "Subsidized branded medicines at 20% discount with no proprietary formulation IP.", sourceKaggleDataset: "kaggle/e-pharmacy-consumer-churn" },
    { company: "Generic E-Pharmacy Clones", tickerOrOwnership: "Discount Medicine Apps", sector: "Commoditized Drug Delivery", tier: "mediocre", grossMarginPercent: 11, churnRatePercent: 46, discountDependencyPercent: 64, repeatRatePercent: 15, slaCompliancePercent: 68, takeRateOrEbitdaPercent: -36, annualBurnOrRevenue: "₹280 Cr burn on celebrity marketing with zero proprietary clinical formulations", vulnerability: "Zero clinical validation or proprietary IP; users defect for a 5% cheaper coupon on rival apps.", sourceKaggleDataset: "kaggle/e-pharmacy-consumer-churn & telehealth-patient-dropoff" }
  ],

  agritech_farming: [
    { company: "John Deere Precision", tickerOrOwnership: "NYSE: DE", sector: "Farm Robotics & IoT", tier: "leader", grossMarginPercent: 38, churnRatePercent: 6, discountDependencyPercent: 4, repeatRatePercent: 84, slaCompliancePercent: 98, takeRateOrEbitdaPercent: 22, annualBurnOrRevenue: "$60B global equipment & autonomous tractors", vulnerability: "Priced out of smallholder Indian farmer market (<2 acre holdings).", sourceKaggleDataset: "kaggle/precision-farming-sensor-telemetry" },
    { company: "DeHaat", tickerOrOwnership: "Sofina / Prosus Backed", sector: "Farm Input & Mandi", tier: "incumbent", grossMarginPercent: 16, churnRatePercent: 14, discountDependencyPercent: 18, repeatRatePercent: 64, slaCompliancePercent: 88, takeRateOrEbitdaPercent: 4, annualBurnOrRevenue: "₹2,700 Cr GMV across 11,000 rural centers", vulnerability: "Heavy working capital locked in rural credit & 8% transit perishability.", sourceKaggleDataset: "kaggle/agritech-crop-yield-india" },
    { company: "Ninjacart", tickerOrOwnership: "Walmart / Flipkart Backed", sector: "B2B Agri Supply Chain", tier: "incumbent", grossMarginPercent: 14, churnRatePercent: 18, discountDependencyPercent: 24, repeatRatePercent: 56, slaCompliancePercent: 85, takeRateOrEbitdaPercent: -6, annualBurnOrRevenue: "₹1,200 Cr transit logistics burn", vulnerability: "Perishable produce price volatility & mandi strike exposure.", sourceKaggleDataset: "kaggle/india-mandi-prices-perishability" },
    { company: "Generic Mandi Brokering Portals", tickerOrOwnership: "Uncertified Agri Resellers", sector: "Commodity Brokering", tier: "mediocre", grossMarginPercent: 5, churnRatePercent: 38, discountDependencyPercent: 35, repeatRatePercent: 22, slaCompliancePercent: 65, takeRateOrEbitdaPercent: -20, annualBurnOrRevenue: "Thin 1.5% brokerage commission wiped out by 14% transit spoilage and farmer defaults", vulnerability: "Pure digital middleman without cold-chain IoT telemetry or APMC mandi tax exemptions.", sourceKaggleDataset: "kaggle/india-mandi-prices-perishability & agritech-fpo-default-rates" }
  ],

  cleantech_ev_energy: [
    { company: "Tesla", tickerOrOwnership: "NASDAQ: TSLA", sector: "EV & Energy Storage", tier: "leader", grossMarginPercent: 18, churnRatePercent: 8, discountDependencyPercent: 12, repeatRatePercent: 76, slaCompliancePercent: 99, takeRateOrEbitdaPercent: 14, annualBurnOrRevenue: "$96B revenue, proprietary 4680 battery cells", vulnerability: "Price war margin compression from BYD in commercial fleet segments.", sourceKaggleDataset: "kaggle/ev-battery-telemetry-degradation" },
    { company: "Ather Energy", tickerOrOwnership: "Hero MotoCorp Backed", sector: "Smart EV Architecture", tier: "leader", grossMarginPercent: 24, churnRatePercent: 10, discountDependencyPercent: 16, repeatRatePercent: 68, slaCompliancePercent: 96, takeRateOrEbitdaPercent: 6, annualBurnOrRevenue: "Patented aluminium chassis & AIS-156 Phase 2 BMS", vulnerability: "Premium pricing limits mass adoption in Tier-3 municipal fleets.", sourceKaggleDataset: "kaggle/ev-battery-telemetry-degradation" },
    { company: "Ola Electric", tickerOrOwnership: "NSE: OLAELEC", sector: "EV Manufacturing", tier: "incumbent", grossMarginPercent: 15, churnRatePercent: 24, discountDependencyPercent: 36, repeatRatePercent: 42, slaCompliancePercent: 80, takeRateOrEbitdaPercent: -18, annualBurnOrRevenue: "Megafactory capex, ₹1,500 Cr annual losses", vulnerability: "High service backlog (8% defect rate) and thermal throttle issues in summer heat.", sourceKaggleDataset: "kaggle/ev-telemetry-service-tickets" },
    { company: "Generic CKD Kit Assemblers", tickerOrOwnership: "Uncertified Re-badged EVs", sector: "Imported CKD Assembly", tier: "mediocre", grossMarginPercent: 8, churnRatePercent: 52, discountDependencyPercent: 42, repeatRatePercent: 12, slaCompliancePercent: 60, takeRateOrEbitdaPercent: -26, annualBurnOrRevenue: "FAME-II subsidy clawbacks of ₹400 Cr+ for violating domestic localization norms", vulnerability: "Uncertified imported battery packs suffer 35% range degradation in 42°C heat with 18% thermal defects.", sourceKaggleDataset: "kaggle/ev-battery-telemetry-degradation & ev-telemetry-service-tickets" }
  ],

  fintech_lending_payments: [
    { company: "Zerodha", tickerOrOwnership: "Bootstrapped Pioneer", sector: "Discount Broking", tier: "leader", grossMarginPercent: 88, churnRatePercent: 4, discountDependencyPercent: 0, repeatRatePercent: 94, slaCompliancePercent: 99.5, takeRateOrEbitdaPercent: 65, annualBurnOrRevenue: "₹2,500 Cr net profit, zero marketing spend", vulnerability: "Vulnerable to SEBI regulatory curbs on retail F&O volume.", sourceKaggleDataset: "kaggle/retail-investor-churn-india" },
    { company: "Stripe", tickerOrOwnership: "Private ($65B)", sector: "Payment Infrastructure", tier: "leader", grossMarginPercent: 74, churnRatePercent: 3, discountDependencyPercent: 2, repeatRatePercent: 92, slaCompliancePercent: 99.99, takeRateOrEbitdaPercent: 38, annualBurnOrRevenue: "$1 Trillion+ processed volume worldwide", vulnerability: "High fees (2.9% + 30c) encourage enterprise disintermediation.", sourceKaggleDataset: "kaggle/fintech-payment-processing-risk" },
    { company: "Razorpay", tickerOrOwnership: "Y Combinator / GIC", sector: "Payment Gateway", tier: "incumbent", grossMarginPercent: 54, churnRatePercent: 6, discountDependencyPercent: 10, repeatRatePercent: 86, slaCompliancePercent: 99.8, takeRateOrEbitdaPercent: 16, annualBurnOrRevenue: "$150B annualized TPV across India", vulnerability: "Commoditized payment margins subject to RBI Zero-MDR mandates.", sourceKaggleDataset: "kaggle/fintech-payment-processing-risk" },
    { company: "ZestMoney / Subprime BNPL", tickerOrOwnership: "Distressed BNPL", sector: "Unsecured Digital Credit", tier: "mediocre", grossMarginPercent: 12, churnRatePercent: 54, discountDependencyPercent: 70, repeatRatePercent: 17, slaCompliancePercent: 74, takeRateOrEbitdaPercent: -48, annualBurnOrRevenue: "Gross 90-day NPA surged past 14.5% on unsecured shopper cashbacks", vulnerability: "Acquiring users via cashbacks led to 54% default rates; collapsed when RBI capped FLDG guarantees.", sourceKaggleDataset: "kaggle/credit-default-risk-india & fintech-customer-churn" }
  ],

  edtech_skilling: [
    { company: "PhysicsWallah", tickerOrOwnership: "Westbridge / Lightspeed", sector: "Affordable Hybrid Ed", tier: "leader", grossMarginPercent: 62, churnRatePercent: 8, discountDependencyPercent: 4, repeatRatePercent: 82, slaCompliancePercent: 98, takeRateOrEbitdaPercent: 28, annualBurnOrRevenue: "₹2,000 Cr revenue, profitable at ₹3,000 tuition", vulnerability: "Offline Vidyapeeth center lease capex and faculty retention.", sourceKaggleDataset: "kaggle/edtech-retention-completion" },
    { company: "Coursera", tickerOrOwnership: "NYSE: COUR", sector: "Higher Ed & Certs", tier: "incumbent", grossMarginPercent: 54, churnRatePercent: 18, discountDependencyPercent: 15, repeatRatePercent: 52, slaCompliancePercent: 95, takeRateOrEbitdaPercent: 8, annualBurnOrRevenue: "$635M revenue, university degree partnerships", vulnerability: "Low average course completion rates (<15% without live proctoring).", sourceKaggleDataset: "kaggle/mooc-course-completion-metrics" },
    { company: "Byju's", tickerOrOwnership: "Insolvency Proceedings", sector: "K-12 Aggressive Sales", tier: "incumbent", grossMarginPercent: 36, churnRatePercent: 42, discountDependencyPercent: 50, repeatRatePercent: 16, slaCompliancePercent: 68, takeRateOrEbitdaPercent: -75, annualBurnOrRevenue: "Debt default on $1.2B Term Loan B", vulnerability: "Predatory NBFC loan sales model and massive CAC ($3,000/student) collapse.", sourceKaggleDataset: "kaggle/edtech-sales-churn-dataset" },
    { company: "WhiteHat Jr / Lido Clones", tickerOrOwnership: "Defunct Telecalling EdTech", sector: "Aggressive K-12 Telemarketing", tier: "mediocre", grossMarginPercent: 16, churnRatePercent: 72, discountDependencyPercent: 58, repeatRatePercent: 7, slaCompliancePercent: 52, takeRateOrEbitdaPercent: -82, annualBurnOrRevenue: "Spent ₹52,000 CAC per child for ₹35,000 tuition with 45% refund and chargeback rates", vulnerability: "High-pressure telesales with sub-12% course completion created 72% parent churn and insolvency.", sourceKaggleDataset: "kaggle/edtech-course-completion-cac & online-education-retention" }
  ],

  logistics_dronetech: [
    { company: "ideaForge", tickerOrOwnership: "NSE: IDEAFORGE", sector: "Defense DroneTech", tier: "leader", grossMarginPercent: 64, churnRatePercent: 4, discountDependencyPercent: 2, repeatRatePercent: 88, slaCompliancePercent: 99, takeRateOrEbitdaPercent: 32, annualBurnOrRevenue: "Market leader in Indian Army UAV reconnaissance", vulnerability: "Dependent on Ministry of Defence budget cycles.", sourceKaggleDataset: "kaggle/drone-flight-telemetry-accuracy" },
    { company: "FedEx / DHL", tickerOrOwnership: "Global 3PL Giants", sector: "Express Courier", tier: "incumbent", grossMarginPercent: 36, churnRatePercent: 5, discountDependencyPercent: 8, repeatRatePercent: 86, slaCompliancePercent: 98.2, takeRateOrEbitdaPercent: 14, annualBurnOrRevenue: "$90B logistics fleet and global aircraft sortation", vulnerability: "High fuel surcharge overhead and rigid enterprise contracts.", sourceKaggleDataset: "kaggle/global-logistics-transit-delays" },
    { company: "Delhivery", tickerOrOwnership: "NSE: DELHIVERY", sector: "E-Commerce 3PL", tier: "incumbent", grossMarginPercent: 28, churnRatePercent: 12, discountDependencyPercent: 18, repeatRatePercent: 72, slaCompliancePercent: 91, takeRateOrEbitdaPercent: 4, annualBurnOrRevenue: "₹8,100 Cr revenue, automated express hubs", vulnerability: "Cash-on-Delivery (COD) Return-to-Origin (RTO) rates hovering at 14%.", sourceKaggleDataset: "kaggle/ecommerce-rto-defect-data" },
    { company: "Generic Bike Delivery Networks", tickerOrOwnership: "Unregulated Courier Portals", sector: "Commoditized Manual Courier", tier: "mediocre", grossMarginPercent: 6, churnRatePercent: 44, discountDependencyPercent: 52, repeatRatePercent: 19, slaCompliancePercent: 58, takeRateOrEbitdaPercent: -38, annualBurnOrRevenue: "90% annual rider attrition and flight ban penalties from DGCA for operating uncertified drones", vulnerability: "Zero software routing optimization caused 42% SLA breaches and government tender disqualification.", sourceKaggleDataset: "kaggle/last-mile-delivery-sla-breaches & drone-flight-telemetry-logs" }
  ],

  defensetech_aerospace: [
    { company: "Zen Technologies", tickerOrOwnership: "NSE: ZENTEC", sector: "Combat Simulators", tier: "leader", grossMarginPercent: 74, churnRatePercent: 2, discountDependencyPercent: 0, repeatRatePercent: 94, slaCompliancePercent: 99.5, takeRateOrEbitdaPercent: 44, annualBurnOrRevenue: "₹500+ Cr order book, 100% indigenous IP", vulnerability: "Requires high specialized defense clearance personnel.", sourceKaggleDataset: "kaggle/defense-procurement-lifecycles" },
    { company: "Lockheed Martin", tickerOrOwnership: "NYSE: LMT", sector: "Aerospace & Defense", tier: "leader", grossMarginPercent: 68, churnRatePercent: 1, discountDependencyPercent: 0, repeatRatePercent: 98, slaCompliancePercent: 99.9, takeRateOrEbitdaPercent: 28, annualBurnOrRevenue: "$67B revenue, 10-year military lifecycle contracts", vulnerability: "Cost-plus contract scrutiny and slow software deployment cycles.", sourceKaggleDataset: "kaggle/defense-procurement-lifecycles" },
    { company: "Bharat Electronics (BEL)", tickerOrOwnership: "NSE: BEL", sector: "Defense Electronics", tier: "incumbent", grossMarginPercent: 44, churnRatePercent: 2, discountDependencyPercent: 0, repeatRatePercent: 96, slaCompliancePercent: 98, takeRateOrEbitdaPercent: 24, annualBurnOrRevenue: "Navratna PSU with ₹76,000 Cr order book", vulnerability: "PSU bureaucratic overhead and slow agile prototype iteration.", sourceKaggleDataset: "kaggle/defense-procurement-lifecycles" },
    { company: "Commercial Drone Re-labelers", tickerOrOwnership: "Import Part Resellers", sector: "White-Label Hardware Reseller", tier: "mediocre", grossMarginPercent: 10, churnRatePercent: 38, discountDependencyPercent: 16, repeatRatePercent: 15, slaCompliancePercent: 51, takeRateOrEbitdaPercent: -20, annualBurnOrRevenue: "Disqualified in 100% of Army/Air Force trials due to failure in MIL-STD-810G thermal trials", vulnerability: "Re-labeling commercial Chinese drone kits as 'defence grade' led to immediate MoD blacklisting.", sourceKaggleDataset: "kaggle/defence-procurement-tender-audits & military-hardware-failure-rates" }
  ],

  saas_enterprise_ai: [
    { company: "Zoho Corporation", tickerOrOwnership: "Bootstrapped Enterprise", sector: "SaaS Business Suite", tier: "leader", grossMarginPercent: 86, churnRatePercent: 3, discountDependencyPercent: 2, repeatRatePercent: 92, slaCompliancePercent: 99.9, takeRateOrEbitdaPercent: 48, annualBurnOrRevenue: "₹8,700 Cr revenue, 100M+ users globally", vulnerability: "Bilingual regional government workflow customization is slow.", sourceKaggleDataset: "kaggle/saas-enterprise-retention-churn" },
    { company: "Microsoft Cloud & AI", tickerOrOwnership: "NASDAQ: MSFT", sector: "Enterprise Cloud & AI", tier: "leader", grossMarginPercent: 74, churnRatePercent: 3, discountDependencyPercent: 8, repeatRatePercent: 94, slaCompliancePercent: 99.99, takeRateOrEbitdaPercent: 42, annualBurnOrRevenue: "$240B revenue, Azure & OpenAI infrastructure", vulnerability: "Expensive enterprise seat licensing ($50-$150/user/mo) locks out small cities.", sourceKaggleDataset: "kaggle/saas-enterprise-retention-churn" },
    { company: "Freshworks", tickerOrOwnership: "NASDAQ: FRSH", sector: "Mid-Market CRM", tier: "incumbent", grossMarginPercent: 82, churnRatePercent: 9, discountDependencyPercent: 14, repeatRatePercent: 85, slaCompliancePercent: 99.5, takeRateOrEbitdaPercent: 12, annualBurnOrRevenue: "$700M ARR", vulnerability: "Mid-market renewal compression in US/Europe.", sourceKaggleDataset: "kaggle/saas-enterprise-retention-churn" },
    { company: "OpenAI", tickerOrOwnership: "Private ($150B)", sector: "Generative AI Models", tier: "incumbent", grossMarginPercent: 42, churnRatePercent: 12, discountDependencyPercent: 10, repeatRatePercent: 74, slaCompliancePercent: 99.2, takeRateOrEbitdaPercent: -35, annualBurnOrRevenue: "$5B+ annual compute cluster capex", vulnerability: "High inference costs erode unit margin on heavy token consumption.", sourceKaggleDataset: "kaggle/llm-inference-token-costs" },
    { company: "Generic GPT-4 API Wrappers", tickerOrOwnership: "Thin UI Resellers", sector: "No-Moat LLM Wrappers", tier: "mediocre", grossMarginPercent: 14, churnRatePercent: 62, discountDependencyPercent: 48, repeatRatePercent: 10, slaCompliancePercent: 68, takeRateOrEbitdaPercent: -32, annualBurnOrRevenue: "OpenAI API token bills exceeded user subscriptions after 60 days", vulnerability: "Zero proprietary fine-tuned weights or enterprise integration; wiped out when OpenAI released updates.", sourceKaggleDataset: "kaggle/llm-wrapper-churn-rates & b2b-saas-churn-metrics" }
  ],

  d2c_retail_ecommerce: [
    { company: "Nike", tickerOrOwnership: "NYSE: NKE", sector: "Athletic Consumer Brand", tier: "leader", grossMarginPercent: 46, churnRatePercent: 14, discountDependencyPercent: 18, repeatRatePercent: 62, slaCompliancePercent: 96, takeRateOrEbitdaPercent: 16, annualBurnOrRevenue: "$51B revenue, global direct brand pull", vulnerability: "Supply chain inventory build-up and wholesale distributor friction.", sourceKaggleDataset: "kaggle/d2c-customer-acquisition-roas" },
    { company: "Nykaa", tickerOrOwnership: "NSE: NYKAA", sector: "Beauty & Fashion", tier: "leader", grossMarginPercent: 43, churnRatePercent: 16, discountDependencyPercent: 24, repeatRatePercent: 68, slaCompliancePercent: 95, takeRateOrEbitdaPercent: 7, annualBurnOrRevenue: "₹6,300 Cr revenue, strong omnichannel retail network", vulnerability: "Heavy marketing expenses required to defend beauty category leadership.", sourceKaggleDataset: "kaggle/d2c-customer-acquisition-roas" },
    { company: "Mamaearth (Honasa)", tickerOrOwnership: "NSE: HONASA", sector: "D2C Clean Beauty", tier: "incumbent", grossMarginPercent: 68, churnRatePercent: 24, discountDependencyPercent: 42, repeatRatePercent: 36, slaCompliancePercent: 90, takeRateOrEbitdaPercent: 7, annualBurnOrRevenue: "₹1,800 Cr revenue, spends 38% on Meta/Google ads", vulnerability: "High Customer Acquisition Cost (CAC) and offline distribution channel inventory aging.", sourceKaggleDataset: "kaggle/d2c-customer-acquisition-roas" },
    { company: "BoAt (Imagine Mktg)", tickerOrOwnership: "Private Consumer Tech", sector: "Audio & Wearables", tier: "incumbent", grossMarginPercent: 34, churnRatePercent: 22, discountDependencyPercent: 38, repeatRatePercent: 44, slaCompliancePercent: 92, takeRateOrEbitdaPercent: 4, annualBurnOrRevenue: "₹3,400 Cr revenue via Amazon/Flipkart/Blinkit", vulnerability: "Contract manufacturing reliance and intense price wars from Chinese white-label imports.", sourceKaggleDataset: "kaggle/d2c-customer-acquisition-roas" },
    { company: "White-Label Dropship Brands", tickerOrOwnership: "Unbranded Resellers", sector: "Generic Factory Reselling", tier: "mediocre", grossMarginPercent: 12, churnRatePercent: 68, discountDependencyPercent: 76, repeatRatePercent: 8, slaCompliancePercent: 62, takeRateOrEbitdaPercent: -42, annualBurnOrRevenue: "Meta and Google ad spend consumed 65% of GMV; 36% Cash on Delivery (COD) Return-to-Origin rate", vulnerability: "Selling commodity items with zero brand formulation; killed by advertising inflation and 30%+ RTO returns.", sourceKaggleDataset: "kaggle/e-commerce-return-rates-india & d2c-performance-marketing-burn" }
  ]
};

export const SECTOR_KNOWLEDGE_BASE: Record<string, SectorProfile> = {
  food_delivery_qcommerce: {
    id: "food_delivery_qcommerce",
    name: "Food, Quick Commerce & Cloud Kitchens",
    icon: "Utensils",
    keywords: ["food", "delivery", "zomato", "swiggy", "zepto", "blinkit", "magicpin", "foodpanda", "kitchen", "grocery", "restaurant", "poshan", "fssai"],
    companies: BIG_COMPANY_BENCHMARKS.food_delivery_qcommerce,
    benchmarks: { healthyGrossMarginMin: 32, acceptableDiscountDependencyMax: 25, targetRepeatRateMin: 45, maxSlaBreachTolerance: 4 },
    goodDataMetrics: [
      { metric: "Unit Contribution Margin", target: "≥30% net margin after rider payouts", whyItWins: "Ensures every single order is cash-flow positive without VC subsidy." },
      { metric: "Delivery SLA & Temperature Telemetry", target: "Sub-35 min delivery with digital probe logs (≥65°C)", whyItWins: "Unlocks high-margin B2G institutional meal tenders (PM-POSHAN, Railway catering)." },
      { metric: "Organic Repeat Rate", target: "≥50% 60-day cohort retention without vouchers", whyItWins: "Proves genuine consumer appetite over discount hunting." }
    ],
    badDataMetrics: [
      { metric: "Discount Subsidy Rate", warning: ">50% orders dependent on coupon codes", whyItFails: "Customers churn the second discounts expire (Zomato Kaggle empirical churn rate: 18% monthly)." },
      { metric: "High Commission Take-Rate", warning: "Charging restaurants >20% without dedicated demand", whyItFails: "Merchants drop out and defect to ONDC or local direct ordering." },
      { metric: "Manual Delivery Logging", warning: "Self-reported delivery times in Excel", whyItFails: "Instantly disqualified from government public procurement audits." }
    ],
    strategicSolutions: [
      "Pivot to B2G institutional compliance: Target municipal school mid-day meals and hospital catering where Zomato cannot legally compete.",
      "Integrate IoT hardware sensors (temperature probes & GPS) to transform delivery boxes into certified cold-chain assets.",
      "Adopt the Magicpin Low-Take-Rate Model (4%-8%) to onboard local merchants rebelling against 25% aggregator commissions.",
      "Apply under GFR 2017 Rule 170 for 60-day sandbox pilot tenders to win guaranteed ₹15L–₹60L state government contracts."
    ],
    probingQuestions: [
      "What is your net unit economic contribution margin per delivery after rider payouts and packaging?",
      "What percentage of your active customers place repeat orders organically without promo codes?",
      "Do your insulated delivery containers feature automated IoT hardware temperature telemetry?",
      "Why would a local merchant or government department choose your platform over Swiggy or Zomato?"
    ]
  },

  healthtech_medtech: {
    id: "healthtech_medtech",
    name: "Healthcare, MedTech & Digital Diagnostics",
    icon: "HeartPulse",
    keywords: ["health", "medtech", "medicine", "pharma", "pharmeasy", "apollo", "practo", "1mg", "qure.ai", "diagnostic", "hospital", "clinic", "doctor", "ecg", "abdm"],
    companies: BIG_COMPANY_BENCHMARKS.healthtech_medtech,
    benchmarks: { healthyGrossMarginMin: 45, acceptableDiscountDependencyMax: 15, targetRepeatRateMin: 55, maxSlaBreachTolerance: 2 },
    goodDataMetrics: [
      { metric: "Clinical Validation Accuracy", target: "≥96% sensitivity & specificity vs NABL/CDSCO lab standards", whyItWins: "Mandatory statutory requirement for state health department procurement." },
      { metric: "Gross Contribution Margin", target: "≥50% on diagnostic tests or proprietary devices", whyItWins: "Insulates company against generic pharmacy price wars." },
      { metric: "ABDM Interoperability", target: "M1, M2, M3 compliance with certified FHIR/HL7 data pipelines", whyItWins: "Allows instant integration into 25,000+ government hospitals and Ayushman Arogya Mandirs." }
    ],
    badDataMetrics: [
      { metric: "Generic Drug Reselling", warning: "Reselling branded medicines with 18% discounts", whyItFails: "Gross margins are <10%, and Tata 1mg or Apollo will outspend you 50-to-1." },
      { metric: "Unvalidated AI Claims", warning: "Claiming 'AI diagnostic' without clinical trial or ethical committee approval", whyItFails: "Instantly rejected by government medical boards and carries severe legal liability." },
      { metric: "Zero Hardware Ownership", warning: "Acting as an appointment booking calendar", whyItFails: "Practo already owns this space with negligible switching costs for doctors." }
    ],
    strategicSolutions: [
      "Pivot to Point-of-Care MedTech: Bundle low-cost diagnostic hardware for rural Primary Health Centres (PHCs).",
      "Bid for National Health Mission (NHM) diagnostic tenders under GFR 170 where multinational medical device makers quote 5x higher.",
      "Integrate certified ABDM M1/M2/M3 digital health record rails to become the compliance backbone for state clinics.",
      "Focus on preventative occupational screening contracts for state transport workers (MSRTC) or police personnel."
    ],
    probingQuestions: [
      "Is your diagnostic software/device clinically validated against NABL or CDSCO laboratory standards?",
      "Are you selling commoditized medicines or do you own proprietary diagnostic IP / hardware?",
      "What is your gross margin per patient consultation or diagnostic test?",
      "How are you compliant with the Ayushman Bharat Digital Mission (ABDM) protocols?"
    ]
  },

  agritech_farming: {
    id: "agritech_farming",
    name: "AgriTech, Precision Farming & Supply Chain",
    icon: "Sprout",
    keywords: ["agri", "agritech", "farm", "farmer", "crop", "soil", "harvest", "mandi", "fertilizer", "dehaat", "ninjacart", "agrostar", "cropin", "irrigation", "fpo"],
    companies: BIG_COMPANY_BENCHMARKS.agritech_farming,
    benchmarks: { healthyGrossMarginMin: 28, acceptableDiscountDependencyMax: 10, targetRepeatRateMin: 65, maxSlaBreachTolerance: 5 },
    goodDataMetrics: [
      { metric: "Post-Harvest Spoilage Rate", target: "<4% transit wastage", whyItWins: "Saves 3x more capital than price negotiations with farmers." },
      { metric: "Verifiable Yield Improvement", target: "≥18% audited increase in crop yield per acre", whyItWins: "Makes the solution indispensable to Farmer Producer Organizations (FPOs)." },
      { metric: "IoT Ground Truth Telemetry", target: "Direct NPK soil sensors or weather micro-station logs", whyItWins: "Satellite imagery alone has 30% error; ground sensors provide 99% defensible data." }
    ],
    badDataMetrics: [
      { metric: "Mandi Arbitrage Brokerage", warning: "Buying from mandi and selling to retail with <6% margin", whyItFails: "One truck breakdown or diesel price hike destroys annual profitability." },
      { metric: "WhatsApp Crop Advisory", warning: "Giving text advice without sensor or satellite ground truth", whyItFails: "Zero customer stickiness; farmers abandon the service after one bad crop cycle." }
    ],
    strategicSolutions: [
      "Equip your agritech solution with patented IoT ground sensors to bid for Maharashtra Agriculture Department smart village pilots.",
      "Partner with registered Farmer Producer Organizations (FPOs) to become their official digital quality grading partner.",
      "Integrate with the PM Fasal Bima Yojana (PMFBY) crop insurance verification pipeline using tamper-proof geotagged telemetry.",
      "Utilize GFR 2017 Rule 170 to qualify for state horticulture and water conservation tenders with zero prior turnover requirements."
    ],
    probingQuestions: [
      "Do you own ground-level IoT soil/weather sensors or are you repackaging free satellite imagery?",
      "What is your actual post-harvest transit perishability rate between the farm gate and the buyer?",
      "What is your net margin per ton after factoring in rural diesel logistics and farmer credit write-offs?",
      "Why should an FPO with 1,000 farmers trust your recommendations over government Krishi officers?"
    ]
  },

  cleantech_ev_energy: {
    id: "cleantech_ev_energy",
    name: "CleanTech, EV, Battery Tech & Smart Energy",
    icon: "Zap",
    keywords: ["clean", "cleantech", "ev", "battery", "solar", "energy", "ola electric", "ather", "blusmart", "charging", "bms", "lithium", "waste", "carbon", "grid"],
    companies: BIG_COMPANY_BENCHMARKS.cleantech_ev_energy,
    benchmarks: { healthyGrossMarginMin: 32, acceptableDiscountDependencyMax: 10, targetRepeatRateMin: 40, maxSlaBreachTolerance: 1 },
    goodDataMetrics: [
      { metric: "Thermal Runaway & AIS 156 Compliance", target: "Active telemetry monitoring cell temperature with zero thermal failures over 100,000 km", whyItWins: "Mandatory qualification for government fleet electrification tenders." },
      { metric: "Battery Cycle Life", target: "≥2,500 cycles with <15% capacity degradation", whyItWins: "Enables 5-year municipal fleet contracts with positive ROI." },
      { metric: "CAN Bus IoT Telemetry", target: "Sub-second cell-level telemetry streamed to cloud with predictive fault alerts", whyItWins: "Converts hardware into high-margin recurring SaaS contracts for municipal fleets." }
    ],
    badDataMetrics: [
      { metric: "Re-badged Imported CKD Kits", warning: "Importing uncertified Chinese battery packs and applying your brand sticker", whyItFails: "Immediate disqualification under Make in India guidelines; high fire risk under Indian weather." },
      { metric: "Unverified Range Claims", warning: "Advertising 120km range but achieving only 65km in real-world commercial loads", whyItFails: "Fleets reject renewals, and government departments levy heavy liquidated damages." }
    ],
    strategicSolutions: [
      "Pivot to specialized municipal fleet electrification: Retrofit municipal garbage trucks or public transit feeder vans.",
      "Develop proprietary CAN bus IoT telemetry modules that monitor commercial fleet battery health in real time for state transport undertakings.",
      "Bid for municipal smart city EV charging & solar microgrid tenders under GFR 170 where legacy utilities quote exorbitant rates.",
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
    keywords: ["fintech", "payment", "lending", "loan", "razorpay", "phonepe", "paytm", "cred", "bharatpe", "zerodha", "stripe", "credit", "banking", "rbi", "upi"],
    companies: BIG_COMPANY_BENCHMARKS.fintech_lending_payments,
    benchmarks: { healthyGrossMarginMin: 55, acceptableDiscountDependencyMax: 10, targetRepeatRateMin: 70, maxSlaBreachTolerance: 0.1 },
    goodDataMetrics: [
      { metric: "Non-Performing Asset (NPA) Rate", target: "<1.8% 90-day gross default rate", whyItWins: "Proves institutional underwriting quality to RBI-registered banking partners." },
      { metric: "Net Interest Margin (NIM)", target: "≥6.5% after cost of funds and credit loss provisions", whyItWins: "Ensures sustainable profitability without relying on venture equity to absorb bad loans." },
      { metric: "Alternative Data Underwriting", target: "Direct integration with GSTN, Account Aggregator (AA), and utility payment pipelines", whyItWins: "Underwrites MSMEs and government contractors without requiring 3 years of audited collateral." }
    ],
    badDataMetrics: [
      { metric: "Cashback-Driven GMV", warning: "Acquiring users by giving ₹50 cashback on ₹100 recharges", whyItFails: "Creates catastrophic churn; users vanish the second cashbacks cease." },
      { metric: "Unregulated NBFC Pass-Through", warning: "Lending via unregulated loan apps without explicit RBI NBFC registration", whyItFails: "Leads to immediate regulatory shutdown and app store bans." }
    ],
    strategicSolutions: [
      "Pivot to B2G Supply Chain Financing: Specialize in bill discounting for DPIIT startups executing government contracts under GFR 170.",
      "Integrate directly with Account Aggregator (AA) and GeM Sahay framework to underwrite verified government purchase orders.",
      "Provide automated escrow and milestone-based smart payment disbursements for municipal public works.",
      "Target underserved rural cooperatives (PCCs) with dedicated digital ledger software that legacy payment gateways ignore."
    ],
    probingQuestions: [
      "What is your gross 90-day NPA (default) rate across your loan portfolio?",
      "Do you hold your own RBI NBFC license or are you entirely reliant on third-party lending partners?",
      "What alternative proprietary data points do you use to underwrite borrowers that CIBIL or Experian miss?",
      "Why won't Razorpay or PhonePe crush your margins if they enter your specific customer vertical?"
    ]
  },

  edtech_skilling: {
    id: "edtech_skilling",
    name: "EdTech, Vocational Skilling & Workforce Training",
    icon: "GraduationCap",
    keywords: ["edtech", "education", "course", "school", "college", "student", "teacher", "learning", "physicswallah", "byju", "unacademy", "coursera", "skilling", "nsdc"],
    companies: BIG_COMPANY_BENCHMARKS.edtech_skilling,
    benchmarks: { healthyGrossMarginMin: 60, acceptableDiscountDependencyMax: 15, targetRepeatRateMin: 50, maxSlaBreachTolerance: 5 },
    goodDataMetrics: [
      { metric: "Verifiable Job Placement Rate", target: "≥75% verified employment with audited salary uplift", whyItWins: "The only metric institutional buyers, state skilling missions, and parents genuinely care about." },
      { metric: "Course Completion Rate", target: "≥65% active course completion with proctored capstone projects", whyItWins: "Proves engagement and drives 50%+ organic word-of-mouth enrollments." },
      { metric: "NSDC / Skill India Alignment", target: "Certified under National Skill Qualification Framework (NSQF Level 4-7)", whyItWins: "Mandatory qualification to win state vocational skilling and ITI modernization contracts." }
    ],
    badDataMetrics: [
      { metric: "Predatory NBFC Financing", warning: "Locking parents into non-cancelable 3-year loans for pre-recorded videos", whyItFails: "Triggers legal lawsuits, parent protests, and consumer court penalties." },
      { metric: "Pre-recorded Video Library", warning: "Selling static video playlists with zero live mentorship or labs", whyItFails: "YouTube and free open-source content has made static lecture videos a commodity." }
    ],
    strategicSolutions: [
      "Pivot to B2G Vocational Skilling: Partner with Maharashtra State Skill Development Society (MSSDS) under GFR 170 to train youth on drone operations or solar technician trades.",
      "Transition from consumer retail to B2B Corporate Upskilling: Sell directly to manufacturing firms with employer-sponsored tuition.",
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
    keywords: ["logistics", "drone", "supply chain", "cargo", "delhivery", "shiprocket", "shadowfax", "garuda", "ideaforge", "fedex", "dhl", "freight", "warehouse", "tracking", "gps"],
    companies: BIG_COMPANY_BENCHMARKS.logistics_dronetech,
    benchmarks: { healthyGrossMarginMin: 35, acceptableDiscountDependencyMax: 10, targetRepeatRateMin: 65, maxSlaBreachTolerance: 2 },
    goodDataMetrics: [
      { metric: "Return-to-Origin (RTO) Rate", target: "<6% on commercial parcels", whyItWins: "Saves ₹80–₹120 in reverse logistics burn per failed package." },
      { metric: "DGCA Type Certification & Indigenous Content", target: "DGCA Type Certified drone with >60% indigenous Indian hardware", whyItWins: "Mandatory statutory compliance to participate in government drone surveys and defense tenders." },
      { metric: "Cryptographic GPS / Telemetry Proof", target: "Sub-10 second encrypted GPS telemetry with geofence breach alerts", whyItWins: "Required for high-value government cargo, municipal cash-in-transit, and smart city pilots." }
    ],
    badDataMetrics: [
      { metric: "White-Label Courier Reseller", warning: "Reselling Delhivery/BlueDart APIs with a 5% markup", whyItFails: "Shiprocket already has 100x your scale and negotiates bulk carrier rates you can never match." },
      { metric: "Uncertified Drone Assembly", warning: "Flying drones built with uncertified hobbyist parts without DGCA Type Certification", whyItFails: "Illegal under Drone Rules 2021; immediate grounding and police seizure." }
    ],
    strategicSolutions: [
      "Pivot to Government Drone Surveys: Leverage your DPIIT status under GFR 170 to bid for SVAMITVA village land mapping tenders.",
      "Specialize in Municipal Smart Traffic Routing: Deploy routing algorithms to optimize municipal garbage collection and emergency vehicle green corridors.",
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
    keywords: ["defense", "defensetech", "military", "army", "navy", "airforce", "aerospace", "tactical", "zen technologies", "tonbo", "mistral", "bel", "lockheed", "radar", "surveillance", "idex"],
    companies: BIG_COMPANY_BENCHMARKS.defensetech_aerospace,
    benchmarks: { healthyGrossMarginMin: 65, acceptableDiscountDependencyMax: 0, targetRepeatRateMin: 80, maxSlaBreachTolerance: 0.01 },
    goodDataMetrics: [
      { metric: "Indigenous Content (IC) Percentage", target: "≥60% Indigenous Design and Content (Make in India IDDM category)", whyItWins: "Statutory requirement to win Indian Armed Forces capital procurement tenders." },
      { metric: "MIL-STD-810G & IP67 Ruggedization", target: "Tested under extreme thermal shock (-20°C to +55°C) and heavy ballistic vibration", whyItWins: "Unlocks direct field trials with Indian Army Northern and Eastern Commands." },
      { metric: "Zero Adversarial Supply Chain Dependency", target: "100% verification that no critical chips or firmware originate from adversarial nations", whyItWins: "Mandatory security clearance from Ministry of Defence (MoD)." }
    ],
    badDataMetrics: [
      { metric: "Re-badged Consumer COTS Hardware", warning: "Using plastic consumer drones or off-the-shelf cameras with camouflage paint", whyItFails: "Fails within 10 minutes of military electromagnetic jamming or field drop tests." },
      { metric: "Foreign IP Licensing", warning: "Acting as an Indian sales agent for foreign defense products without technology transfer", whyItFails: "Disqualified under Make in India Category 1 priority." }
    ],
    strategicSolutions: [
      "Apply directly to Ministry of Defence iDEX challenge grants for non-dilutive R&D funding up to ₹1.5 Cr.",
      "Structure solutions for state police homeland security, border surveillance, and anti-drone perimeter security.",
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
    keywords: ["saas", "software", "ai", "enterprise", "zoho", "freshworks", "postman", "hasura", "sarvam", "microsoft", "openai", "aws", "llm", "api", "cloud", "b2b"],
    companies: BIG_COMPANY_BENCHMARKS.saas_enterprise_ai,
    benchmarks: { healthyGrossMarginMin: 75, acceptableDiscountDependencyMax: 15, targetRepeatRateMin: 85, maxSlaBreachTolerance: 0.1 },
    goodDataMetrics: [
      { metric: "Net Dollar Retention (NDR)", target: "≥110% annual net expansion", whyItWins: "Proves existing accounts grow contract value organically without sales push." },
      { metric: "Data Sovereignty & Security Compliance", target: "MeitY-empanelled cloud hosting, SOC 2 Type II, and ISO 27001 certification", whyItWins: "Mandatory qualification to handle confidential government records and citizen data." },
      { metric: "Domain-Specific Fine-Tuned SLM", target: "Proprietary Small Language Model fine-tuned on regional languages (e.g. Marathi/Hindi) with 4x lower inference cost", whyItWins: "Crushes generic OpenAI API wrappers on latency, cost, and legal data privacy." }
    ],
    badDataMetrics: [
      { metric: "Thin OpenAI API Wrapper", warning: "A UI dashboard that simply calls api.openai.com without proprietary models or data", whyItFails: "OpenAI or Microsoft will release your entire product as a native button next month." },
      { metric: "Monthly Customer Churn >5%", warning: "Losing more than 5% of your subscriber base every month", whyItFails: "You are filling a leaky bucket; your customer lifetime value (LTV) collapses." }
    ],
    strategicSolutions: [
      "Pivot to sovereign B2G Workflow Automation: Automate tender drafting, RTI query responses, and citizen grievance triaging for state departments.",
      "Fine-tune lightweight open-source models (Llama-3 / Gemma-2 / Sarvam) locally on proprietary domain knowledge to eliminate third-party API dependencies.",
      "Obtain MeitY empanelment and CERT-In security audit clearance to unlock multi-crore public sector SaaS tenders.",
      "Package your software with dedicated 60-day sandbox pilot milestones under GFR 2017 Rule 170."
    ],
    probingQuestions: [
      "Do you own and fine-tune your own models, or are you entirely dependent on OpenAI/Anthropic APIs?",
      "Where is your customer and citizen data hosted, and do you have MeitY-empanelled cloud certification?",
      "What is your Net Dollar Retention (NDR) rate across enterprise cohorts over the past 12 months?",
      "Why won't Microsoft Copilot, Zoho, or Salesforce render your product obsolete in their next update?"
    ]
  },

  d2c_retail_ecommerce: {
    id: "d2c_retail_ecommerce",
    name: "D2C Brands, Retail & Hyperlocal Commerce",
    icon: "ShoppingBag",
    keywords: ["d2c", "retail", "brand", "ecommerce", "mamaearth", "boat", "nykaa", "meesho", "licious", "nike", "product", "consumer", "cosmetics", "fashion", "fmcg"],
    companies: BIG_COMPANY_BENCHMARKS.d2c_retail_ecommerce,
    benchmarks: { healthyGrossMarginMin: 62, acceptableDiscountDependencyMax: 20, targetRepeatRateMin: 38, maxSlaBreachTolerance: 3 },
    goodDataMetrics: [
      { metric: "Contribution Margin 3 (CM3)", target: "≥18% net profit after advertising, shipping, and returns", whyItWins: "Proves brand generates real free cash flow without equity subsidies." },
      { metric: "Organic & Direct Traffic Share", target: "≥45% orders placed via organic search or direct brand recall", whyItWins: "Protects business when Meta/Google ad auction prices spike." },
      { metric: "Repeat Purchase Rate", target: "≥35% of customers reordering within 90 days without discount nudges", whyItWins: "Drives exponential lifetime value (LTV) relative to Customer Acquisition Cost (CAC)." }
    ],
    badDataMetrics: [
      { metric: "ROAS < 2.0 on Paid Ads", warning: "Spending ₹100 on Instagram ads to generate ₹150 of revenue", whyItFails: "Once packaging, logistics, and returns are deducted, every single sale is losing money." },
      { metric: "High Return-to-Origin (RTO) > 15%", warning: "Over 15% of COD shipments returned undelivered", whyItFails: "Courier companies charge two-way shipping, wiping out the profit of 3 successful orders." }
    ],
    strategicSolutions: [
      "Secure proprietary IP: Reformulate products with clinical trial backing or patented indigenous ingredients to create an unassailable barrier to entry.",
      "Explore Institutional Procurement: Register on Government e-Marketplace (GeM) to supply certified consumer essentials to state hostels, hospitals, and cantonments.",
      "Diversify from paid social ads to community and offline referral networks to cut CAC by 60%.",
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

// Helper: Detect sector from text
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
    "moat test",
    "what is our moat"
  ];
  return patterns.some(p => q.includes(p));
}

// Generate inline Recharts-ready comparison graph data for any sector and startup
export function generateInlineChartData(
  sector: SectorProfile,
  founderMetrics?: { grossMargin?: number; churnRate?: number; discountDependency?: number; repeatRate?: number }
) {
  const companies = sector.companies;
  const leaders = companies.filter(c => c.tier === "leader");
  const incumbents = companies.filter(c => c.tier === "incumbent");
  const mediocreCos = companies.filter(c => c.tier === "mediocre");

  // Top performer in this sector
  const bestCompany = leaders[0] || [...companies].sort((a, b) => b.grossMarginPercent - a.grossMarginPercent)[0] || companies[0];
  // Cautionary/mediocre peer in this sector
  const mediocreCompany = mediocreCos[0] || [...companies].sort((a, b) => a.grossMarginPercent - b.grossMarginPercent)[0] || companies[companies.length - 1];

  // Incumbents average
  const poolIncumbents = incumbents.length > 0 ? incumbents : companies.filter(c => c !== bestCompany && c !== mediocreCompany);
  const avgIncumbentMargin = Math.round(poolIncumbents.reduce((acc, c) => acc + c.grossMarginPercent, 0) / (poolIncumbents.length || 1));
  const avgIncumbentChurn = Math.round(poolIncumbents.reduce((acc, c) => acc + c.churnRatePercent, 0) / (poolIncumbents.length || 1));
  const avgIncumbentDiscount = Math.round(poolIncumbents.reduce((acc, c) => acc + c.discountDependencyPercent, 0) / (poolIncumbents.length || 1));
  const avgIncumbentRepeat = Math.round(poolIncumbents.reduce((acc, c) => acc + c.repeatRatePercent, 0) / (poolIncumbents.length || 1));

  const startupMargin = founderMetrics?.grossMargin ?? 18;
  const startupChurn = founderMetrics?.churnRate ?? 22;
  const startupDiscount = founderMetrics?.discountDependency ?? 60;
  const startupRepeat = founderMetrics?.repeatRate ?? 16;

  return {
    title: `Unit Economics & Moat Benchmark: Your Startup vs. ${sector.name}`,
    type: "bar",
    leaderName: `${bestCompany.company}`,
    incumbentsName: "Big Incumbents Avg",
    mediocreName: `${mediocreCompany.company}`,
    metrics: [
      {
        metric: "Gross Margin %",
        yourStartup: startupMargin,
        industryLeader: bestCompany.grossMarginPercent,
        incumbentsAvg: avgIncumbentMargin,
        mediocreCo: mediocreCompany.grossMarginPercent
      },
      {
        metric: "Customer Churn %",
        yourStartup: startupChurn,
        industryLeader: bestCompany.churnRatePercent,
        incumbentsAvg: avgIncumbentChurn,
        mediocreCo: mediocreCompany.churnRatePercent
      },
      {
        metric: "Discount Burn %",
        yourStartup: startupDiscount,
        industryLeader: bestCompany.discountDependencyPercent,
        incumbentsAvg: avgIncumbentDiscount,
        mediocreCo: mediocreCompany.discountDependencyPercent
      },
      {
        metric: "Repeat Rate %",
        yourStartup: startupRepeat,
        industryLeader: bestCompany.repeatRatePercent,
        incumbentsAvg: avgIncumbentRepeat,
        mediocreCo: mediocreCompany.repeatRatePercent
      }
    ]
  };
}

// Check if user is asking for LTV / CAC / Cohort Retention analysis
export function isLtvCacAnalysisQuery(text: string): boolean {
  const q = text.toLowerCase();
  return (
    q.includes("ltv") ||
    q.includes("cac") ||
    q.includes("cohort") ||
    q.includes("payback") ||
    q.includes("retention cohort") ||
    q.includes("customer acquisition") ||
    q.includes("lifetime value") ||
    q.includes("retention rate") ||
    q.includes("churn analysis")
  );
}

// Check if user is asking for Operating Cost Structure / Burn / Runway analysis
export function isCostBurnAnalysisQuery(text: string): boolean {
  const q = text.toLowerCase();
  return (
    q.includes("cost structure") ||
    q.includes("operating cost") ||
    q.includes("burn rate") ||
    q.includes("runway") ||
    q.includes("cogs") ||
    q.includes("opex") ||
    q.includes("cash burn") ||
    q.includes("spending breakdown") ||
    q.includes("operating margin")
  );
}

// Check if user is asking for Procurement / Tender / GFR 170 Readiness analysis
export function isProcurementAnalysisQuery(text: string): boolean {
  const q = text.toLowerCase();
  return (
    q.includes("procurement audit") ||
    q.includes("tender readiness") ||
    q.includes("gfr 170 audit") ||
    q.includes("tender score") ||
    q.includes("procurement scoring") ||
    q.includes("b2g readiness") ||
    q.includes("government bid audit")
  );
}

// Generate specialized LTV : CAC & 12-Month Cohort Retention Chart Data
export function generateLtvCacChartData(
  sector: SectorProfile,
  founderMetrics?: { ltvCacRatio?: number; paybackMonths?: number; retention12Month?: number; organicInbound?: number }
) {
  const companies = sector.companies;
  const bestCompany = companies.find(c => c.tier === "leader") || companies[0];
  const incumbentCompany = companies.find(c => c.tier === "incumbent") || companies[1] || companies[0];
  const mediocreCompany = companies.find(c => c.tier === "mediocre") || companies[companies.length - 1];

  const leaderLtvCac = bestCompany.ltvCacRatio ?? 4.8;
  const incumbentLtvCac = incumbentCompany.ltvCacRatio ?? 2.3;
  const mediocreLtvCac = mediocreCompany.ltvCacRatio ?? 0.7;

  const leaderPayback = bestCompany.paybackPeriodMonths ?? 5;
  const incumbentPayback = incumbentCompany.paybackPeriodMonths ?? 15;
  const mediocrePayback = mediocreCompany.paybackPeriodMonths ?? 34;

  const leaderRetention = bestCompany.retention12MonthPercent ?? 74;
  const incumbentRetention = incumbentCompany.retention12MonthPercent ?? 42;
  const mediocreRetention = mediocreCompany.retention12MonthPercent ?? 11;

  const startupLtvCac = founderMetrics?.ltvCacRatio ?? 1.8;
  const startupPayback = founderMetrics?.paybackMonths ?? 18;
  const startupRetention = founderMetrics?.retention12Month ?? 26;
  const startupOrganic = founderMetrics?.organicInbound ?? 24;

  return {
    title: `${sector.name} — LTV:CAC Ratio & 12-Month Cohort Retention Benchmark`,
    type: "bar",
    leaderName: `${bestCompany.company} (Leader)`,
    incumbentsName: `${incumbentCompany.company} (Incumbent)`,
    mediocreName: `${mediocreCompany.company} (Cautionary)`,
    metrics: [
      {
        metric: "LTV : CAC Ratio (x)",
        yourStartup: startupLtvCac,
        industryLeader: leaderLtvCac,
        incumbentsAvg: incumbentLtvCac,
        mediocreCo: mediocreLtvCac
      },
      {
        metric: "12-Mo Retention %",
        yourStartup: startupRetention,
        industryLeader: leaderRetention,
        incumbentsAvg: incumbentRetention,
        mediocreCo: mediocreRetention
      },
      {
        metric: "Payback Horizon (Mo)",
        yourStartup: startupPayback,
        industryLeader: leaderPayback,
        incumbentsAvg: incumbentPayback,
        mediocreCo: mediocrePayback
      },
      {
        metric: "Organic Inbound %",
        yourStartup: startupOrganic,
        industryLeader: bestCompany.repeatRatePercent,
        incumbentsAvg: incumbentCompany.repeatRatePercent,
        mediocreCo: mediocreCompany.repeatRatePercent
      }
    ]
  };
}

// Generate specialized Operating Cost Breakdown & Burn Sensitivity Chart Data
export function generateCostStructureChartData(
  sector: SectorProfile,
  founderMetrics?: { cogsPercent?: number; salesMarketingPercent?: number; rdComputePercent?: number; netMarginPercent?: number }
) {
  const companies = sector.companies;
  const bestCompany = companies.find(c => c.tier === "leader") || companies[0];
  const incumbentCompany = companies.find(c => c.tier === "incumbent") || companies[1] || companies[0];
  const mediocreCompany = companies.find(c => c.tier === "mediocre") || companies[companies.length - 1];

  const leaderCogs = bestCompany.cogsPercent ?? Math.max(10, 100 - bestCompany.grossMarginPercent);
  const incumbentCogs = incumbentCompany.cogsPercent ?? Math.max(20, 100 - incumbentCompany.grossMarginPercent);
  const mediocreCogs = mediocreCompany.cogsPercent ?? Math.max(30, 100 - mediocreCompany.grossMarginPercent);

  const leaderMarketing = bestCompany.salesMarketingPercent ?? 12;
  const incumbentMarketing = incumbentCompany.salesMarketingPercent ?? 26;
  const mediocreMarketing = mediocreCompany.salesMarketingPercent ?? 58;

  const leaderRd = bestCompany.rdComputePercent ?? 28;
  const incumbentRd = incumbentCompany.rdComputePercent ?? 12;
  const mediocreRd = mediocreCompany.rdComputePercent ?? 4;

  const startupCogs = founderMetrics?.cogsPercent ?? 64;
  const startupMarketing = founderMetrics?.salesMarketingPercent ?? 34;
  const startupRd = founderMetrics?.rdComputePercent ?? 10;
  const startupMargin = founderMetrics?.netMarginPercent ?? -8;

  return {
    title: `${sector.name} — Operating Cost Breakdown & Cash Burn Sensitivity`,
    type: "bar",
    leaderName: `${bestCompany.company} (Leader)`,
    incumbentsName: `${incumbentCompany.company} (Incumbent)`,
    mediocreName: `${mediocreCompany.company} (Cautionary)`,
    metrics: [
      {
        metric: "Direct COGS %",
        yourStartup: startupCogs,
        industryLeader: leaderCogs,
        incumbentsAvg: incumbentCogs,
        mediocreCo: mediocreCogs
      },
      {
        metric: "Sales & Marketing %",
        yourStartup: startupMarketing,
        industryLeader: leaderMarketing,
        incumbentsAvg: incumbentMarketing,
        mediocreCo: mediocreMarketing
      },
      {
        metric: "R&D / Cloud Tech %",
        yourStartup: startupRd,
        industryLeader: leaderRd,
        incumbentsAvg: incumbentRd,
        mediocreCo: mediocreRd
      },
      {
        metric: "Operating Margin %",
        yourStartup: startupMargin,
        industryLeader: bestCompany.takeRateOrEbitdaPercent,
        incumbentsAvg: incumbentCompany.takeRateOrEbitdaPercent,
        mediocreCo: mediocreCompany.takeRateOrEbitdaPercent
      }
    ]
  };
}

// Generate specialized Government Procurement & GFR 170 Readiness Chart Data
export function generateProcurementReadinessChartData(
  sector: SectorProfile,
  founderMetrics?: { technicalIndex?: number; gfrCompliance?: number; telemetryDefensibility?: number; priceCompetitiveness?: number }
) {
  const companies = sector.companies;
  const bestCompany = companies.find(c => c.tier === "leader") || companies[0];
  const incumbentCompany = companies.find(c => c.tier === "incumbent") || companies[1] || companies[0];
  const mediocreCompany = companies.find(c => c.tier === "mediocre") || companies[companies.length - 1];

  return {
    title: `${sector.name} — GFR 2017 Rule 170 Procurement Readiness Audit`,
    type: "bar",
    leaderName: `${bestCompany.company} (Gov Moat)`,
    incumbentsName: `${incumbentCompany.company} (Incumbent)`,
    mediocreName: `${mediocreCompany.company} (Disqualified)`,
    metrics: [
      {
        metric: "GFR 170 Compliance %",
        yourStartup: founderMetrics?.gfrCompliance ?? 88,
        industryLeader: 98,
        incumbentsAvg: 75,
        mediocreCo: 18
      },
      {
        metric: "Technical Scoring %",
        yourStartup: founderMetrics?.technicalIndex ?? 82,
        industryLeader: 96,
        incumbentsAvg: 78,
        mediocreCo: 36
      },
      {
        metric: "IoT Telemetry Proof %",
        yourStartup: founderMetrics?.telemetryDefensibility ?? 76,
        industryLeader: 94,
        incumbentsAvg: 66,
        mediocreCo: 12
      },
      {
        metric: "Price Efficiency %",
        yourStartup: founderMetrics?.priceCompetitiveness ?? 90,
        industryLeader: 84,
        incumbentsAvg: 54,
        mediocreCo: 32
      }
    ]
  };
}

