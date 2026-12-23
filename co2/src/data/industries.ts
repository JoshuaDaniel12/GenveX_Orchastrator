import { IndustryKey, IndustryDefinition } from '@/types/industry';

/* ============================================================
   INDUSTRY DEFINITIONS REGISTRY
   
   This file defines the four core industries. To add a new
   industry, add a new key to IndustryKey type and a new
   definition here. The rest of the system adapts automatically.
   ============================================================ */

const industries: Record<IndustryKey, IndustryDefinition> = {
  /* ---- CO₂ / CARBON MANAGEMENT ---- */
  co2: {
    key: 'co2',
    name: 'CO₂ / Carbon Management',
    shortName: 'CO₂',
    description:
      'Monitor CO₂ emissions from industrial sources and convert captured CO₂ into valuable calcium carbonate through mineral carbonation.',
    icon: 'Wind',
    accentColor: 'var(--color-industry-co2)',
    accentColorDim: 'var(--color-industry-co2-dim)',
    wasteStreams: [
      {
        id: 'co2_emissions',
        name: 'CO₂ Emissions',
        description: 'Carbon dioxide from industrial combustion and process emissions',
        unit: 'ppm / tonnes',
        typicalComposition: ['CO₂ 95-99%', 'N₂ trace', 'H₂O trace'],
        hazardLevel: 'low',
      },
    ],
    valuableProducts: [
      {
        id: 'calcium_carbonate',
        name: 'Calcium Carbonate (CaCO₃)',
        description: 'Precipitated calcium carbonate from mineral carbonation of CO₂',
        unit: 'tonnes',
        baseValuePerUnit: 150,
        applications: [
          'Paper manufacturing',
          'Plastic filler',
          'Construction material',
          'Paint pigment',
          'Pharmaceutical excipient',
        ],
      },
      {
        id: 'synthetic_natural_gas',
        name: 'Synthetic Methane (CH₄)',
        description: 'High-purity synthetic natural gas via Sabatier catalytic methanation of CO₂ and H₂',
        unit: 'tonnes',
        baseValuePerUnit: 850,
        applications: [
          'Natural gas grid injection',
          'Industrial heating & furnaces',
          'Chemical feedstock for methanol',
          'Clean compressed natural gas (CNG)',
        ],
      },
      {
        id: 'liquefied_e_methane',
        name: 'Electro-Methane (E-LNG)',
        description: 'Drop-in liquefied renewable fuel synthesized from captured CO₂ and green hydrogen',
        unit: 'tonnes',
        baseValuePerUnit: 1200,
        applications: [
          'Maritime heavy shipping fuel',
          'Long-haul heavy transport',
          'Gas turbine peak-power generation',
          'Strategic energy storage',
        ],
      },
      {
        id: 'carbon_mineralized_blocks',
        name: 'Carbon-Cured Concrete Units',
        description: 'High-strength precast concrete permanently mineralized with sequestered CO₂',
        unit: 'tonnes',
        baseValuePerUnit: 180,
        applications: [
          'Structural load-bearing blocks',
          'Pavement pavers & tiles',
          'Sea defence marine armour units',
          'Low-carbon infrastructure construction',
        ],
      },
      {
        id: 'algal_biomass_extract',
        name: 'Microalgae Bio-Extracts & Lipids',
        description: 'High-value photosynthetic microalgae cultivated using concentrated CO₂ streams',
        unit: 'tonnes',
        baseValuePerUnit: 2400,
        applications: [
          'Sustainable aviation biofuels (SAF)',
          'High-protein animal aquafeed',
          'Bio-fertilizers & biostimulants',
          'Nutraceuticals (Spirulina/Astaxanthin)',
        ],
      },
    ],
    conversionProcesses: [
      {
        id: 'mineral_carbonation',
        name: 'Mineral Carbonation',
        description: 'React CO₂ with calcium hydroxide in a wet chemical reactor to precipitate industrial-grade calcium carbonate',
        inputWaste: 'CO₂ Emissions',
        outputProduct: 'Calcium Carbonate (CaCO₃)',
        stages: [
          {
            id: 'capture',
            name: 'CO₂ Gas Inflow & Metering',
            description: 'Condition and inject pressurized industrial CO₂ into the reaction chamber',
            equipmentRequired: ['CO₂ source chamber', 'Gas pipeline', 'Inlet valve'],
          },
          {
            id: 'reaction',
            name: 'Aqueous Carbonation Reaction',
            description: 'Direct bubbling of CO₂ through alkaline slurry with continuous mechanical agitation',
            equipmentRequired: ['Reaction tank', 'Agitator shaft', 'Circulation pump'],
            duration: '45-90 minutes',
          },
          {
            id: 'collection',
            name: 'CaCO₃ Precipitation & Collection',
            description: 'Extract and dewater high-purity calcium carbonate crystals for industrial utilization',
            equipmentRequired: ['CaCO₃ collector', 'Discharge manifold'],
          },
        ],
        typicalEfficiency: 85,
        typicalThroughput: '20-80 tonnes CO₂/day',
      },
      {
        id: 'synthetic_methane',
        name: 'Synthetic Methane',
        description: 'Thermocatalytic Sabatier conversion (CO₂ + 4H₂ → CH₄ + 2H₂O) over high-temperature nickel catalyst beds',
        inputWaste: 'CO₂ Emissions & H₂',
        outputProduct: 'Synthetic Methane (CH₄)',
        stages: [
          {
            id: 'gas_mixing',
            name: 'CO₂ / H₂ Stoichiometric Mixing',
            description: 'Compress and preheat 1:4 stoichiometric mixture of CO₂ and hydrogen',
            equipmentRequired: ['Dual gas manifold', 'Compressor', 'Preheater'],
          },
          {
            id: 'catalytic_methanation',
            name: 'Multi-Tubular Sabatier Reaction',
            description: 'Exothermic catalytic conversion at 350-450°C yielding methane and superheated steam',
            equipmentRequired: ['Catalyst bed reactor', 'Cooling jacket', 'Thermocouple sensors'],
            duration: 'Continuous flow',
          },
          {
            id: 'condensation_storage',
            name: 'Steam Condensation & Methane Storage',
            description: 'Condense out reaction water and compress synthetic methane into pressurized Horton spheres',
            equipmentRequired: ['Condenser tower', 'Gas polishing dryer', 'Spherical gas tanks'],
          },
        ],
        typicalEfficiency: 92,
        typicalThroughput: '15-60 MWh equivalent/day',
      },
      {
        id: 'e_methane',
        name: 'E-Methane',
        description: 'Power-to-Gas electrochemical synthesis coupling renewable PEM water electrolysis with direct CO₂ methanation',
        inputWaste: 'CO₂ Emissions & Green Power',
        outputProduct: 'Electro-Methane (E-LNG)',
        stages: [
          {
            id: 'pem_electrolysis',
            name: 'Green Hydrogen PEM Electrolysis',
            description: 'Renewable-powered water splitting generating high-purity pressurized green hydrogen',
            equipmentRequired: ['PEM electrolyzer stack', 'DC power inverter', 'Deionized water feed'],
          },
          {
            id: 'electro_methanation',
            name: 'Direct CO₂ Electro-Methanation',
            description: 'Catalytic gas conversion synthesizing e-methane with zero fossil energy input',
            equipmentRequired: ['Electro-catalytic column', 'Heat recovery exchanger'],
            duration: 'Dynamic tracking',
          },
          {
            id: 'cryo_liquefaction',
            name: 'Cryogenic Liquefaction & E-LNG Storage',
            description: 'Sub-cool and liquefy e-methane to -162°C into insulated cryogenic storage bullet tanks',
            equipmentRequired: ['Cryogenic chiller', 'Cryo-storage tank', 'Grid interconnect'],
          },
        ],
        typicalEfficiency: 88,
        typicalThroughput: '5-25 tonnes E-LNG/day',
      },
      {
        id: 'carbon_cured_concrete',
        name: 'Carbon-Cured Concrete',
        description: 'Accelerated CO₂ mineralization curing of precast concrete in pressurized autoclave environmental chambers',
        inputWaste: 'CO₂ Emissions & Precast Mix',
        outputProduct: 'Carbon-Cured Concrete Units',
        stages: [
          {
            id: 'chamber_loading',
            name: 'Precast Unit Auto-Loading',
            description: 'Robotic rail transfer of unhardened precast concrete units into sealed curing autoclave',
            equipmentRequired: ['Autoclave curing chamber', 'Motorized rail trolley', 'Hydraulic seal door'],
          },
          {
            id: 'co2_injection_curing',
            name: 'High-Pressure CO₂ Permeation',
            description: 'Inject pure CO₂ at 0.5-2 bar; carbon dioxide permanently reacts with calcium silicates forming CaCO₃ rock',
            equipmentRequired: ['Multi-nozzle CO₂ manifold', 'Pressure transducer', 'Laser mineralization scanner'],
            duration: '2-4 hours',
          },
          {
            id: 'palletizing_dispatch',
            name: 'Cured Block Extraction & Palletizing',
            description: 'Extract structurally enhanced, permanently carbon-sequestered green masonry units',
            equipmentRequired: ['Palletizer station', 'Compressive strength tester'],
          },
        ],
        typicalEfficiency: 96,
        typicalThroughput: '100-300 tonnes concrete/day',
      },
      {
        id: 'microalgae_biomass',
        name: 'Microalgae Biomass',
        description: 'Photo-bioreactive carbon biofixation in closed tubular borosilicate glass photobioreactors with LED spectra',
        inputWaste: 'CO₂ Emissions & Sunlight/LED',
        outputProduct: 'Microalgae Bio-Extracts & Lipids',
        stages: [
          {
            id: 'co2_microsparging',
            name: 'Micro-Bubble Gas Dissolution',
            description: 'Fine porous sparging injecting micron-scale CO₂ bubbles into circulating liquid culture',
            equipmentRequired: ['Micro-sparger array', 'pH controller', 'Recirculation pump'],
          },
          {
            id: 'photobioreactor_culture',
            name: 'Tubular Photobioreaction',
            description: 'Rapid photosynthetic cell division inside illuminated helical glass tube loops',
            equipmentRequired: ['Borosilicate tube coils', 'Spectrum LED arrays', 'Nutrient dosing manifold'],
            duration: 'Continuous harvest cycle',
          },
          {
            id: 'centrifugal_harvesting',
            name: 'Centrifuge Separation & Bio-Drying',
            description: 'Centrifugal dewatering of green microalgae biomass cake and lipid extraction',
            equipmentRequired: ['Disc-stack centrifuge', 'Vacuum spray dryer', 'Biomass silo'],
          },
        ],
        typicalEfficiency: 90,
        typicalThroughput: '5-15 tonnes dry biomass/week',
      },
    ],
    kpis: [
      { id: 'co2_level', label: 'CO₂ Level', unit: 'ppm', icon: 'Gauge', source: 'iot' },
      { id: 'co2_captured', label: 'CO₂ Captured', unit: 'tonnes', icon: 'ArrowDownToLine', source: 'calculated' },
      { id: 'conversion_rate', label: 'Conversion Rate', unit: '%', icon: 'Percent', source: 'calculated' },
      { id: 'caco3_produced', label: 'Product Generated', unit: 'tonnes', icon: 'Package', source: 'calculated' },
      { id: 'estimated_revenue', label: 'Est. Revenue', unit: '$', icon: 'DollarSign', source: 'calculated', isEstimated: true },
      { id: 'pump_status', label: 'Pump Status', unit: '', icon: 'Droplets', source: 'iot' },
    ],
    equipment: [
      { id: 'co2_source', name: 'CO₂ Source Chamber', type: 'vessel', description: 'Industrial CO₂ emission source', position: [-4, 0, 0] },
      { id: 'gas_pipeline', name: 'Gas Pipeline', type: 'piping', description: 'CO₂ gas transfer pipeline', position: [-2, 0, 0] },
      { id: 'valve_1', name: 'Inlet Valve', type: 'valve', description: 'Gas flow control valve', sensors: ['flow_rate'], position: [-1, 0, 0] },
      { id: 'pump', name: 'Circulation Pump', type: 'pump', description: 'Liquid circulation pump for reaction', sensors: ['pressure', 'flow_rate'], position: [0, -1, 0] },
      { id: 'reactor', name: 'Reaction Tank', type: 'reactor', description: 'Mineral carbonation reactor vessel', sensors: ['temperature', 'pH', 'pressure'], position: [1, 0, 0] },
      { id: 'collector', name: 'CaCO₃ Collector', type: 'vessel', description: 'Product collection and storage', position: [3, 0, 0] },
    ],
    standards: [
      {
        id: 'eu_ets',
        name: 'EU Emissions Trading System (EU ETS)',
        authority: 'European Commission',
        jurisdiction: 'European Union',
        description: 'Cap-and-trade system for greenhouse gas emissions. Facilities must hold allowances for each tonne of CO₂ emitted.',
        sourceUrl: 'https://climate.ec.europa.eu/eu-action/eu-emissions-trading-system-eu-ets_en',
        effectiveDate: '2005-01-01',
        lastVerified: '2024-06-01',
      },
    ],
    iotPaths: {
      co2_ppm: '/iot/co2_ppm',
      pump: '/iot/pump',
      approval: '/iot/approval',
      emergencyStop: '/iot/emergencyStop',
      status: '/iot/status',
    },
  },

  /* ---- STEEL & IRON ---- */
  steel_iron: {
    key: 'steel_iron',
    name: 'Steel & Iron',
    shortName: 'Steel',
    description:
      'Process blast furnace and steel slag into high-value construction aggregates, road sub-base material, and precast concrete blocks.',
    icon: 'Anvil',
    accentColor: 'var(--color-industry-steel)',
    accentColorDim: 'var(--color-industry-steel-dim)',
    wasteStreams: [
      {
        id: 'blast_furnace_slag',
        name: 'Blast Furnace Slag',
        description: 'Non-metallic byproduct from iron smelting in blast furnaces',
        unit: 'tonnes',
        typicalComposition: ['CaO 30-40%', 'SiO₂ 30-40%', 'Al₂O₃ 10-20%', 'MgO 5-15%'],
        hazardLevel: 'low',
      },
      {
        id: 'steel_slag',
        name: 'Steel Slag',
        description: 'Byproduct from steelmaking processes (BOF/EAF)',
        unit: 'tonnes',
        typicalComposition: ['CaO 40-55%', 'SiO₂ 10-20%', 'Fe₂O₃ 15-30%', 'MgO 5-10%'],
        hazardLevel: 'medium',
      },
    ],
    valuableProducts: [
      {
        id: 'construction_aggregate',
        name: 'Construction Aggregates',
        description: 'Processed slag used as aggregate in construction applications',
        unit: 'tonnes',
        baseValuePerUnit: 25,
        applications: ['Concrete production', 'Road construction', 'Foundation fill', 'Drainage material'],
      },
      {
        id: 'road_subbase',
        name: 'Road Sub-base Material',
        description: 'Graded and processed slag for road construction sub-base layers',
        unit: 'tonnes',
        baseValuePerUnit: 18,
        applications: ['Highway construction', 'Parking lots', 'Industrial yard surfaces'],
      },
      {
        id: 'precast_blocks',
        name: 'Precast Concrete Blocks',
        description: 'Concrete masonry blocks using slag as aggregate',
        unit: 'units',
        baseValuePerUnit: 2.5,
        applications: ['Building construction', 'Retaining walls', 'Landscaping'],
      },
    ],
    conversionProcesses: [
      {
        id: 'slag_processing',
        name: 'Slag Processing & Aggregate Production',
        description: 'Cool, crush, screen, and size slag into usable construction materials',
        inputWaste: 'Blast Furnace Slag',
        outputProduct: 'Construction Aggregates',
        stages: [
          { id: 'collection', name: 'Slag Collection', description: 'Collect molten or cooled slag from steelmaking', equipmentRequired: ['Slag ladle', 'Transport vehicle'] },
          { id: 'cooling', name: 'Cooling', description: 'Air or water cool slag to handling temperature', equipmentRequired: ['Cooling bed', 'Water spray system'] },
          { id: 'crushing', name: 'Crushing', description: 'Reduce slag to required particle sizes', equipmentRequired: ['Jaw crusher', 'Cone crusher'] },
          { id: 'screening', name: 'Screening & Sizing', description: 'Separate crushed material into graded sizes', equipmentRequired: ['Vibrating screen', 'Grizzly feeder'] },
          { id: 'separation', name: 'Material Separation', description: 'Remove metallic inclusions and separate materials', equipmentRequired: ['Magnetic separator', 'Air classifier'] },
          { id: 'storage', name: 'Storage & Dispatch', description: 'Store graded aggregates for shipment', equipmentRequired: ['Storage bins', 'Conveyor', 'Loading equipment'] },
        ],
        typicalEfficiency: 90,
        typicalThroughput: '100-500 tonnes/day',
      },
    ],
    kpis: [
      { id: 'slag_input', label: 'Slag Input', unit: 'tonnes/hr', icon: 'ArrowDownToLine', source: 'iot' },
      { id: 'crusher_throughput', label: 'Crusher Output', unit: 'tonnes/hr', icon: 'Hammer', source: 'iot' },
      { id: 'aggregate_produced', label: 'Aggregate Produced', unit: 'tonnes', icon: 'Mountain', source: 'calculated' },
      { id: 'screening_efficiency', label: 'Screening Efficiency', unit: '%', icon: 'Filter', source: 'calculated' },
      { id: 'estimated_revenue', label: 'Est. Revenue', unit: '$', icon: 'DollarSign', source: 'calculated', isEstimated: true },
      { id: 'conveyor_status', label: 'Conveyor Status', unit: '', icon: 'ArrowRight', source: 'iot' },
    ],
    equipment: [
      { id: 'slag_pit', name: 'Slag Collection Area', type: 'collection', description: 'Molten/cooled slag reception area', position: [-5, 0, 0] },
      { id: 'cooling_bed', name: 'Cooling Area', type: 'cooling', description: 'Slag cooling bed/yard', position: [-3, 0, 0] },
      { id: 'conveyor_1', name: 'Primary Conveyor', type: 'conveyor', description: 'Belt conveyor to crusher', position: [-1.5, 0, 0] },
      { id: 'crusher', name: 'Crusher Unit', type: 'crusher', description: 'Jaw/cone crusher for slag', sensors: ['vibration', 'load', 'throughput'], position: [0, 0, 0] },
      { id: 'screen', name: 'Screening Unit', type: 'screen', description: 'Vibrating screen for sizing', sensors: ['vibration', 'output_rate'], position: [2, 0, 0] },
      { id: 'storage_bins', name: 'Storage Bins', type: 'storage', description: 'Graded aggregate storage', position: [4, 0, 0] },
    ],
    standards: [
      {
        id: 'en_12620',
        name: 'EN 12620 - Aggregates for Concrete',
        authority: 'European Committee for Standardization (CEN)',
        jurisdiction: 'European Union',
        description: 'Specifies properties for natural, manufactured, and recycled aggregates for concrete.',
        sourceUrl: 'https://standards.cencenelec.eu/',
        effectiveDate: '2002-06-01',
        lastVerified: '2024-01-01',
      },
    ],
    iotPaths: {
      slag_level: '/iot/steel/slag_level',
      crusher_load: '/iot/steel/crusher_load',
      conveyor_speed: '/iot/steel/conveyor_speed',
      screen_vibration: '/iot/steel/screen_vibration',
    },
  },

  /* ---- ENERGY / THERMAL ---- */
  energy_thermal: {
    key: 'energy_thermal',
    name: 'Energy / Thermal',
    shortName: 'Energy',
    description:
      'Valorize coal fly ash and bottom ash from thermal power plants into low-carbon concrete, geopolymer bricks, and soil stabilizers.',
    icon: 'Flame',
    accentColor: 'var(--color-industry-energy)',
    accentColorDim: 'var(--color-industry-energy-dim)',
    wasteStreams: [
      {
        id: 'fly_ash',
        name: 'Fly Ash',
        description: 'Fine particulate residue from coal combustion captured by electrostatic precipitators',
        unit: 'tonnes',
        typicalComposition: ['SiO₂ 40-60%', 'Al₂O₃ 20-35%', 'Fe₂O₃ 5-15%', 'CaO 1-12%'],
        hazardLevel: 'medium',
      },
      {
        id: 'bottom_ash',
        name: 'Bottom Ash',
        description: 'Coarse ash residue collected at the bottom of the combustion chamber',
        unit: 'tonnes',
        typicalComposition: ['SiO₂ 45-60%', 'Al₂O₃ 15-25%', 'Fe₂O₃ 5-15%', 'CaO 2-10%'],
        hazardLevel: 'low',
      },
    ],
    valuableProducts: [
      {
        id: 'low_carbon_concrete',
        name: 'Low-Carbon Concrete',
        description: 'Concrete with fly ash as partial cement replacement, reducing CO₂ footprint',
        unit: 'tonnes',
        baseValuePerUnit: 80,
        applications: ['Building construction', 'Infrastructure', 'Precast elements'],
      },
      {
        id: 'geopolymer_bricks',
        name: 'Geopolymer Bricks',
        description: 'Bricks produced using fly ash-based geopolymer chemistry instead of clay firing',
        unit: 'units',
        baseValuePerUnit: 0.8,
        applications: ['Building construction', 'Paving', 'Landscaping'],
      },
      {
        id: 'soil_stabilizer',
        name: 'Soil Stabilizer',
        description: 'Processed fly ash for use in soil stabilization and agricultural applications',
        unit: 'tonnes',
        baseValuePerUnit: 35,
        applications: ['Road base stabilization', 'Embankment construction', 'Agricultural soil conditioning'],
      },
    ],
    conversionProcesses: [
      {
        id: 'ash_valorization',
        name: 'Ash Valorization',
        description: 'Process fly/bottom ash into construction and agricultural products',
        inputWaste: 'Fly Ash',
        outputProduct: 'Low-Carbon Concrete',
        stages: [
          { id: 'collection', name: 'Ash Collection', description: 'Collect fly ash from ESP and bottom ash from combustion chamber', equipmentRequired: ['ESP hopper', 'Bottom ash conveyor'] },
          { id: 'storage', name: 'Ash Storage', description: 'Store collected ash in silos for conditioning', equipmentRequired: ['Silo', 'Conveyor'] },
          { id: 'conditioning', name: 'Material Conditioning', description: 'Grade, classify, and condition ash for product use', equipmentRequired: ['Classifier', 'Conditioner'] },
          { id: 'mixing', name: 'Mixing', description: 'Mix conditioned ash with binders and additives', equipmentRequired: ['Mixer', 'Batching system'] },
          { id: 'forming', name: 'Product Formation', description: 'Form final product (concrete, bricks, or stabilizer)', equipmentRequired: ['Mould', 'Press', 'Curing system'] },
        ],
        typicalEfficiency: 80,
        typicalThroughput: '50-200 tonnes/day',
      },
    ],
    kpis: [
      { id: 'ash_collected', label: 'Ash Collected', unit: 'tonnes/hr', icon: 'ArrowDownToLine', source: 'iot' },
      { id: 'silo_level', label: 'Silo Level', unit: '%', icon: 'Container', source: 'iot' },
      { id: 'product_output', label: 'Product Output', unit: 'tonnes', icon: 'Package', source: 'calculated' },
      { id: 'mixing_efficiency', label: 'Mixing Efficiency', unit: '%', icon: 'Blend', source: 'calculated' },
      { id: 'estimated_revenue', label: 'Est. Revenue', unit: '$', icon: 'DollarSign', source: 'calculated', isEstimated: true },
      { id: 'curing_status', label: 'Curing Status', unit: '', icon: 'Timer', source: 'iot' },
    ],
    equipment: [
      { id: 'thermal_plant', name: 'Thermal Plant', type: 'source', description: 'Coal-fired thermal power plant', position: [-6, 0, 0] },
      { id: 'esp_hopper', name: 'ESP Ash Collection', type: 'collection', description: 'Electrostatic precipitator ash hoppers', position: [-4, 0, 0] },
      { id: 'ash_silo', name: 'Ash Silo', type: 'storage', description: 'Fly ash storage silo', sensors: ['level', 'temperature'], position: [-2, 0, 0] },
      { id: 'conveyor', name: 'Conveyor System', type: 'conveyor', description: 'Ash transfer conveyor', position: [0, 0, 0] },
      { id: 'mixer', name: 'Mixing Tank', type: 'mixer', description: 'Material mixing and batching', sensors: ['speed', 'load', 'moisture'], position: [2, 0, 0] },
      { id: 'forming_unit', name: 'Forming Unit', type: 'former', description: 'Product forming equipment', position: [4, 0, 0] },
    ],
    standards: [
      {
        id: 'astm_c618',
        name: 'ASTM C618 - Standard Specification for Fly Ash',
        authority: 'ASTM International',
        jurisdiction: 'United States / International',
        description: 'Specification for coal fly ash and raw or calcined natural pozzolan for use in concrete.',
        sourceUrl: 'https://www.astm.org/c0618-23.html',
        effectiveDate: '1968-01-01',
        lastVerified: '2024-01-01',
      },
    ],
    iotPaths: {
      ash_flow_rate: '/iot/energy/ash_flow',
      silo_level: '/iot/energy/silo_level',
      mixer_speed: '/iot/energy/mixer_speed',
    },
  },

  /* ---- ALUMINUM ---- */
  aluminum: {
    key: 'aluminum',
    name: 'Aluminum',
    shortName: 'Aluminum',
    description:
      'Process bauxite residue (red mud) from alumina production into construction bricks, paint pigments, and ceramic fillers.',
    icon: 'Gem',
    accentColor: 'var(--color-industry-aluminum)',
    accentColorDim: 'var(--color-industry-aluminum-dim)',
    wasteStreams: [
      {
        id: 'red_mud',
        name: 'Red Mud / Bauxite Residue',
        description: 'Highly alkaline residue from alumina extraction via the Bayer process',
        unit: 'tonnes',
        typicalComposition: ['Fe₂O₃ 30-50%', 'Al₂O₃ 10-22%', 'SiO₂ 5-20%', 'TiO₂ 3-12%', 'Na₂O 2-10%', 'CaO 2-8%'],
        hazardLevel: 'high',
      },
    ],
    valuableProducts: [
      {
        id: 'construction_bricks',
        name: 'Construction Bricks',
        description: 'Acid-neutralized red mud bricks for building construction',
        unit: 'units',
        baseValuePerUnit: 0.6,
        applications: ['Residential construction', 'Commercial buildings', 'Boundary walls'],
      },
      {
        id: 'paint_pigments',
        name: 'Paint Pigments',
        description: 'Iron oxide pigments extracted from red mud for paint manufacturing',
        unit: 'kg',
        baseValuePerUnit: 3.5,
        applications: ['Architectural paint', 'Industrial coatings', 'Colorants'],
      },
      {
        id: 'ceramic_fillers',
        name: 'Ceramic Fillers',
        description: 'Processed red mud as filler material in ceramic and tile production',
        unit: 'tonnes',
        baseValuePerUnit: 120,
        applications: ['Ceramic tiles', 'Sanitaryware', 'Refractory materials'],
      },
    ],
    conversionProcesses: [
      {
        id: 'red_mud_processing',
        name: 'Red Mud Valorization',
        description: 'Neutralize and process red mud into construction and industrial products',
        inputWaste: 'Red Mud / Bauxite Residue',
        outputProduct: 'Construction Bricks',
        stages: [
          { id: 'storage', name: 'Red Mud Storage', description: 'Receive and store red mud from Bayer process', equipmentRequired: ['Storage tank', 'Agitator'] },
          { id: 'neutralization', name: 'Neutralization', description: 'Reduce alkalinity using acid or seawater neutralization', equipmentRequired: ['Neutralization reactor', 'Acid dosing system'] },
          { id: 'conditioning', name: 'Material Conditioning', description: 'Dewater and condition neutralized material', equipmentRequired: ['Filter press', 'Dryer'] },
          { id: 'processing', name: 'Product-Specific Processing', description: 'Process conditioned material into target product', equipmentRequired: ['Brick press', 'Grinding mill', 'Calcination furnace'] },
          { id: 'finishing', name: 'Finishing & Quality Control', description: 'Final product finishing and quality testing', equipmentRequired: ['Quality lab', 'Packaging'] },
        ],
        typicalEfficiency: 75,
        typicalThroughput: '30-100 tonnes/day',
      },
    ],
    kpis: [
      { id: 'red_mud_input', label: 'Red Mud Input', unit: 'tonnes/hr', icon: 'ArrowDownToLine', source: 'iot' },
      { id: 'ph_level', label: 'pH Level', unit: 'pH', icon: 'TestTube', source: 'iot' },
      { id: 'neutralization_rate', label: 'Neutralization Rate', unit: '%', icon: 'Percent', source: 'calculated' },
      { id: 'product_output', label: 'Product Output', unit: 'units', icon: 'Package', source: 'calculated' },
      { id: 'estimated_revenue', label: 'Est. Revenue', unit: '$', icon: 'DollarSign', source: 'calculated', isEstimated: true },
      { id: 'reactor_status', label: 'Reactor Status', unit: '', icon: 'FlaskConical', source: 'iot' },
    ],
    equipment: [
      { id: 'bayer_unit', name: 'Bauxite Processing', type: 'source', description: 'Bayer process unit generating red mud', position: [-5, 0, 0] },
      { id: 'storage_tank', name: 'Red Mud Storage', type: 'storage', description: 'Red mud holding tank', sensors: ['level', 'pH', 'temperature'], position: [-3, 0, 0] },
      { id: 'neutralizer', name: 'Neutralization Reactor', type: 'reactor', description: 'Acid neutralization vessel', sensors: ['pH', 'temperature', 'agitator_speed'], position: [-1, 0, 0] },
      { id: 'pump_system', name: 'Pump System', type: 'pump', description: 'Transfer pumps between vessels', position: [0, -1, 0] },
      { id: 'mixer', name: 'Conditioning Mixer', type: 'mixer', description: 'Material conditioning and mixing', position: [1, 0, 0] },
      { id: 'forming', name: 'Product Forming', type: 'former', description: 'Brick press / grinding mill / furnace', position: [3, 0, 0] },
    ],
    standards: [
      {
        id: 'eu_waste_dir',
        name: 'EU Waste Framework Directive 2008/98/EC',
        authority: 'European Parliament and Council',
        jurisdiction: 'European Union',
        description: 'Sets the basic concepts and definitions related to waste management, including end-of-waste criteria.',
        sourceUrl: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32008L0098',
        effectiveDate: '2008-11-19',
        lastVerified: '2024-03-01',
      },
    ],
    iotPaths: {
      red_mud_level: '/iot/aluminum/red_mud_level',
      ph_level: '/iot/aluminum/ph_level',
      reactor_temp: '/iot/aluminum/reactor_temp',
    },
  },
  thermoelectric: {
    key: 'thermoelectric',
    name: 'ThermOElectric Energy Harvesting',
    shortName: 'Thermoelectric',
    description:
      'Generate electricity from waste heat using thermoelectric couples (Seebeck effect) with thermal mass heat sources and cooling sinks.',
    icon: 'Zap',
    accentColor: 'var(--color-industry-thermoelectric)',
    accentColorDim: 'var(--color-industry-thermoelectric-dim)',
    wasteStreams: [
      {
        id: 'waste_heat',
        name: 'Waste Heat',
        description: 'Low-grade thermal energy from industrial processes or engines',
        unit: 'kW',
        typicalComposition: ['Heat 80-95%'],
        hazardLevel: 'low',
      },
    ],
    valuableProducts: [
      {
        id: 'electricity',
        name: 'Electrical Power',
        description: 'DC power generated from Seebeck effect across temperature differential',
        unit: 'W',
        baseValuePerUnit: 1,
        applications: ['Sensor networks', 'Low-power electronics', 'Grid supplemental power'],
      },
    ],
    conversionProcesses: [
      {
        id: 'thermoelectric_conversion',
        name: 'Thermoelectric Conversion',
        description: 'Generate DC power from waste heat differential across TE couples',
        inputWaste: 'Waste Heat',
        outputProduct: 'Electrical Power',
        stages: [
          {
            id: 'heat_source',
            name: 'Hot Side Thermal Source',
            description: 'Maintain high temperature on p-type thermoelectric couples',
            equipmentRequired: ['Thermal mass heat source', 'Insulated enclosure'],
          },
          {
            id: 'heat_sink',
            name: 'Cold Side Thermal Sink',
            description: 'Maintain low temperature on n-type thermoelectric couples',
            equipmentRequired: ['Thermal cooling sink', 'Heat dissipation fins'],
          },
          {
            id: 'power_conditioning',
            name: 'Power Conditioning & Regulation',
            description: 'DC-DC conversion and voltage regulation from TE output',
            equipmentRequired: ['DC-DC converter', 'Voltage regulator', 'Capacitor bank'],
          },
        ],
        typicalEfficiency: 5,
        typicalThroughput: '10-100 W per module',
      },
    ],
    kpis: [
      { id: 'temperature_differential', label: 'Temperature Differential', unit: '°C', icon: 'Thermometer', source: 'iot' },
      { id: 'voltage_output', label: 'Voltage Output', unit: 'V', icon: 'Voltage', source: 'iot' },
      { id: 'current_output', label: 'Current Output', unit: 'A', icon: 'Current', source: 'iot' },
      { id: 'power_output', label: 'Power Output', unit: 'W', icon: 'Power', source: 'iot' },
      { id: 'efficiency', label: 'Conversion Efficiency', unit: '%', icon: 'Percent', source: 'calculated' },
    ],
    equipment: [
      { id: 'heat_source', name: 'Thermal Heat Source', type: 'vessel', description: 'Insulated thermal mass at high temperature', position: [-5, 0, 0] },
      { id: 'heat_sink', name: 'Thermal Cooling Sink', type: 'vessel', description: 'Heat sink at low temperature', position: [5, 0, 0] },
      { id: 'thermoelectric_module', name: 'TE Couple Array', type: 'module', description: 'p-n junction thermoelectric module array', position: [0, 0.5, 0] },
      { id: 'power_conditioner', name: 'DC Power Conditioner', type: 'conditioner', description: 'DC-DC conversion and voltage regulation', position: [0, 1.5, 0] },
    ],
    iotPaths: {
      temperature_hot: '/iot/thermoelectric/temperature_hot',
      temperature_cold: '/iot/thermoelectric/temperature_cold',
      voltage_output: '/iot/thermoelectric/voltage_output',
      current_output: '/iot/thermoelectric/current_output',
    },
    standards: [
      {
        id: 'iso_50001',
        name: 'ISO 50001 Energy Management',
        authority: 'ISO',
        jurisdiction: 'International',
        description: 'Framework for industrial energy recovery and waste-heat harvesting efficiency.',
        sourceUrl: 'https://www.iso.org/iso-50001-energy-management.html',
        effectiveDate: '2018-08-21',
        lastVerified: '2024-03-01',
      },
    ],
  },
};

/**
 * Get a specific industry definition by key.
 */
export function getIndustryDefinition(key: IndustryKey): IndustryDefinition {
  return industries[key];
}

export const getIndustry = getIndustryDefinition;

/**
 * Get all industry definitions.
 */
export function getAllIndustries(): IndustryDefinition[] {
  return Object.values(industries);
}

/**
 * Get all industry keys.
 */
export function getAllIndustryKeys(): IndustryKey[] {
  return Object.keys(industries) as IndustryKey[];
}

export default industries;
