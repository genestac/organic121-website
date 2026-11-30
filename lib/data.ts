import {
  Droplet, Factory, FlaskConical, Sprout, Waves, Settings, Leaf, SprayCan, Atom,
  Droplets, Wind, TreePine, Search, FileText, ClipboardList, Truck, HardHat, Play, Users, Wrench,
  type LucideIcon,
} from "lucide-react";

export type Solution = {
  id: string;
  title: string;
  desc: string;
  img: string;
  icon: LucideIcon;
  group: "Water" | "Waste & Energy" | "Climate";
};

export const waterSolutions: Solution[] = [
  { id: "water-treatment", title: "Water Treatment & Reuse", desc: "Filtration, membranes, disinfection and reuse systems tailored to the application.", img: "w-treatment", icon: Droplet, group: "Water" },
  { id: "stp-etp-cetp", title: "STP • ETP • CETP", desc: "Modular plants, industrial treatment, capacity upgrades and commissioning.", img: "w-stp", icon: Factory, group: "Water" },
  { id: "high-cod-zld", title: "High-COD Effluent & ZLD", desc: "Biological, electrochemical, membrane and evaporation-based treatment selected through testing.", img: "w-zld", icon: FlaskConical, group: "Water" },
  { id: "bioremediation", title: "In-situ Bioremediation", desc: "Site-specific biological programmes for polluted drains, ponds and channels.", img: "w-bio", icon: Sprout, group: "Water" },
  { id: "lake-pond", title: "Lake & Pond Restoration", desc: "Aeration, floating wetlands, source-control planning and water-quality monitoring.", img: "w-lake", icon: Waves, group: "Water" },
  { id: "smart-equipment", title: "Smart Equipment & O&M", desc: "Dosing skids, sensors, SCADA, maintenance and plant-performance optimisation.", img: "w-smart", icon: Settings, group: "Water" },
];

export const wasteSolutions: Solution[] = [
  { id: "biogas", title: "Biogas & Bio-CNG", desc: "Feedstock assessment, feasibility, project engineering, gas-treatment integration and implementation support.", img: "x-biogas", icon: Leaf, group: "Waste & Energy" },
  { id: "organic-waste", title: "Organic Waste & Sludge", desc: "Biological decomposition, composting support and sludge-management programmes.", img: "x-organic", icon: Sprout, group: "Waste & Energy" },
  { id: "odour", title: "Odour Management", desc: "Biological formulations, controlled dosing, spraying and misting for waste facilities, drains and treatment plants.", img: "x-odour", icon: SprayCan, group: "Waste & Energy" },
  { id: "hydrogen", title: "Hydrogen & Clean Energy", desc: "Feasibility studies, technology evaluation, specialist partnerships and project-development support.", img: "x-h2", icon: Atom, group: "Waste & Energy" },
];

export const climateSolutions: Solution[] = [
  { id: "air-to-water", title: "Air-to-Water", desc: "Atmospheric water generation for suitable sites, with water treatment and quality monitoring. Output depends on humidity, temperature and energy supply.", img: "c-a2w", icon: Droplets, group: "Climate" },
  { id: "fgd", title: "Flue-Gas Desulphurisation", desc: "SO₂-control technology selection, scrubber integration, retrofit planning and by-product management.", img: "c-fgd", icon: Wind, group: "Climate" },
  { id: "carbon-capture", title: "Carbon Capture", desc: "Capture feasibility, technology evaluation and integration planning for CO₂ recovery, utilisation or storage pathways.", img: "c-cc", icon: Leaf, group: "Climate" },
  { id: "afforestation", title: "Afforestation & Ecosystems", desc: "Native-species planning, land restoration, soil improvement and survival monitoring.", img: "c-aff", icon: TreePine, group: "Climate" },
];

export const allSolutions = [...waterSolutions, ...wasteSolutions, ...climateSolutions];

export const timeline: { label: string; desc: string; icon: LucideIcon }[] = [
  { label: "Site assessment", desc: "Understand the site, water or feedstock quality and constraints.", icon: Search },
  { label: "DPRs", desc: "Detailed project reports that define scope, options and approach.", icon: FileText },
  { label: "Process design", desc: "Technology selection and process engineering, informed by testing.", icon: Settings },
  { label: "BOQs", desc: "Clear bills of quantities for transparent costing and procurement.", icon: ClipboardList },
  { label: "Equipment supply", desc: "Treatment systems, skids and instruments supplied to specification.", icon: Truck },
  { label: "EPC", desc: "Engineering, procurement and construction under one responsibility.", icon: HardHat },
  { label: "Commissioning", desc: "Start-up, performance checks and handover.", icon: Play },
  { label: "Operator training", desc: "Your team trained to run the plant confidently.", icon: Users },
  { label: "O&M", desc: "Ongoing operation, maintenance and performance optimisation.", icon: Wrench },
];

export const engagementTypes = ["Consultancy", "Technology supply", "EPC", "O&M", "BOOT project", "Not sure yet"];

export const contact = {
  company: "Organic121 Scientific Pvt. Ltd.",
  address: "Unit No. 328, 3rd Floor, Suncity Success Tower, Sector 65, Gurugram, Haryana 122018, India",
  phone: "+91 8929979971",
  phoneHref: "tel:+918929979971",
  whatsappNumber: "918929979971",
  email: "info@organic121.com",
  web: "www.organic121.com",
};

export const pillars = [
  { n: "01", title: "Consultancy", desc: "Assessments, feasibility studies and technology selection." },
  { n: "02", title: "Technology Supply", desc: "Treatment systems, dosing skids, sensors and equipment." },
  { n: "03", title: "EPC", desc: "Engineering, procurement and construction through commissioning." },
  { n: "04", title: "Operations & Maintenance", desc: "Running, maintaining and optimising plant performance." },
];

export const tabs = [
  { key: "water", label: "Water", kicker: "Water for life", tag: "Restore. Treat. Reuse.", intro: "Integrated water and wastewater solutions for municipalities, industries and communities.", note: "Designed around water quality, site conditions and applicable discharge or reuse requirements.", items: waterSolutions },
  { key: "waste", label: "Waste & Energy", kicker: "Turn waste into opportunity", tag: "Recover resources. Improve operations. Develop cleaner energy.", intro: "From biogas and sludge to odour control and hydrogen feasibility.", note: "Project configuration and resource-recovery outputs depend on feedstock testing and feasibility.", items: wasteSolutions },
  { key: "climate", label: "Climate", kicker: "Cleaner air. A more resilient world.", tag: "Assessment, engineering and technology partnerships.", intro: "Climate resilience and industrial emissions solutions.", note: "FGD controls sulphur dioxide; carbon capture addresses CO\u2082. Carbon benefits require measurement and verification.", items: climateSolutions },
] as const;
