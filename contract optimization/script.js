// Contract Optimization Dashboard Data and Logic

// Sample data for 2025-2030 contract optimization
const contractData = {
    years: ['2025', '2026', '2027', '2028', '2029', '2030'],
    costSavings: [1200000, 1450000, 1680000, 1920000, 2180000, 2450000],
    costAvoidance: [800000, 950000, 1100000, 1280000, 1450000, 1620000],
    realizedSavings: [900000, 1150000, 1350000, 1580000, 1820000, 2100000]
};

// Quarterly data for detailed analysis
const quarterlyData = {
    quarters: ['Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025', 'Q1 2026', 'Q2 2026', 'Q3 2026', 'Q4 2026'],
    savings: [280000, 320000, 290000, 310000, 340000, 370000, 360000, 380000],
    avoidance: [180000, 210000, 200000, 210000, 220000, 240000, 235000, 255000],
    realized: [210000, 240000, 220000, 230000, 260000, 290000, 285000, 315000]
};

// Chart variables
let savingsChart, quarterlyChart, yearlyBreakdownChart, assetsChart;

// OQ Assets and Contract Categories Data
const assetsData = {
    assets: ['OQ SAOC', 'OQ RPI', 'OQEP', 'OQGN', 'OQBI', 'OTTCO', 'Marafiq', 'OQAE'],
    categories: ['IT Services', 'Facilities', 'Professional Services', 'Marketing', 'Operations', 'Maintenance'],
    savingsByAsset: {
        'OQ SAOC': {
            'IT Services': 850000,
            'Facilities': 620000,
            'Professional Services': 420000,
            'Marketing': 280000,
            'Operations': 750000,
            'Maintenance': 380000
        },
        'OQ RPI': {
            'IT Services': 720000,
            'Facilities': 540000,
            'Professional Services': 360000,
            'Marketing': 240000,
            'Operations': 680000,
            'Maintenance': 320000
        },
        'OQEP': {
            'IT Services': 680000,
            'Facilities': 480000,
            'Professional Services': 320000,
            'Marketing': 200000,
            'Operations': 620000,
            'Maintenance': 280000
        },
        'OQGN': {
            'IT Services': 560000,
            'Facilities': 420000,
            'Professional Services': 280000,
            'Marketing': 180000,
            'Operations': 520000,
            'Maintenance': 240000
        },
        'OQBI': {
            'IT Services': 480000,
            'Facilities': 360000,
            'Professional Services': 240000,
            'Marketing': 160000,
            'Operations': 440000,
            'Maintenance': 200000
        },
        'OTTCO': {
            'IT Services': 420000,
            'Facilities': 320000,
            'Professional Services': 200000,
            'Marketing': 140000,
            'Operations': 380000,
            'Maintenance': 180000
        },
        'Marafiq': {
            'IT Services': 380000,
            'Facilities': 280000,
            'Professional Services': 180000,
            'Marketing': 120000,
            'Operations': 340000,
            'Maintenance': 160000
        },
        'OQAE': {
            'IT Services': 320000,
            'Facilities': 240000,
            'Professional Services': 160000,
            'Marketing': 100000,
            'Operations': 280000,
            'Maintenance': 140000
        }
    }
};

// Top Saving Contracts Data
const contractsData = [
    {
        id: "460002345",
        contractType: "Renewable",
        name: "IT Infrastructure Services",
        asset: "OQ SAOC",
        category: "IT Services",
        vendor: "TechCorp Solutions",
        originalValue: 2500000,
        optimizedValue: 1850000,
        savings: 650000,
        savingsPercent: 26.0,
        commitmentValue: 2500000,
        releasedAmount: 1200000,
        status: "Active",
        startDate: "2025-01-15",
        endDate: "2027-01-14",
        riskLevel: "Low"
    },
    {
        id: "460002346",
        contractType: "Renewable",
        name: "Facilities Management",
        asset: "OQ RPI",
        category: "Facilities",
        vendor: "FacilityMax Ltd",
        originalValue: 1800000,
        optimizedValue: 1350000,
        savings: 450000,
        savingsPercent: 25.0,
        commitmentValue: 1800000,
        releasedAmount: 900000,
        status: "Active",
        startDate: "2025-02-01",
        endDate: "2026-01-31",
        riskLevel: "Medium"
    },
    {
        id: "460002347",
        contractType: "Once off",
        name: "Operations Consulting",
        asset: "OQEP",
        category: "Professional Services",
        vendor: "OptiConsult Group",
        originalValue: 1200000,
        optimizedValue: 900000,
        savings: 300000,
        savingsPercent: 25.0,
        commitmentValue: 1200000,
        releasedAmount: 400000,
        status: "Under Review",
        startDate: "2025-03-01",
        endDate: "2025-12-31",
        riskLevel: "Low"
    },
    {
        id: "460002348",
        contractType: "Once off",
        name: "Marketing Campaign Services",
        asset: "OQGN",
        category: "Marketing",
        vendor: "Creative Solutions",
        originalValue: 900000,
        optimizedValue: 675000,
        savings: 225000,
        savingsPercent: 25.0,
        commitmentValue: 900000,
        releasedAmount: 675000,
        status: "Active",
        startDate: "2025-01-01",
        endDate: "2025-12-31",
        riskLevel: "High"
    },
    {
        id: "460002349",
        contractType: "Renewable",
        name: "Equipment Maintenance",
        asset: "OQBI",
        category: "Maintenance",
        vendor: "MaintenancePro Inc",
        originalValue: 1500000,
        optimizedValue: 1200000,
        savings: 300000,
        savingsPercent: 20.0,
        commitmentValue: 1500000,
        releasedAmount: 750000,
        status: "Active",
        startDate: "2025-01-10",
        endDate: "2026-01-09",
        riskLevel: "Medium"
    },
    {
        id: "460002350",
        contractType: "Renewable",
        name: "Security Services",
        asset: "OTTCO",
        category: "Operations",
        vendor: "SecureGuard Systems",
        originalValue: 800000,
        optimizedValue: 640000,
        savings: 160000,
        savingsPercent: 20.0,
        commitmentValue: 800000,
        releasedAmount: 200000,
        status: "Pending",
        startDate: "2025-04-01",
        endDate: "2026-03-31",
        riskLevel: "Low"
    },
    {
        id: "460002351",
        contractType: "Renewable",
        name: "Cleaning Services",
        asset: "Marafiq",
        category: "Facilities",
        vendor: "CleanPro Services",
        originalValue: 600000,
        optimizedValue: 480000,
        savings: 120000,
        savingsPercent: 20.0,
        commitmentValue: 600000,
        releasedAmount: 480000,
        status: "Active",
        startDate: "2025-02-15",
        endDate: "2026-02-14",
        riskLevel: "Low"
    },
    {
        id: "460002352",
        contractType: "Once off",
        name: "Legal Advisory Services",
        asset: "OQAE",
        category: "Professional Services",
        vendor: "LegalExperts LLC",
        originalValue: 750000,
        optimizedValue: 600000,
        savings: 150000,
        savingsPercent: 20.0,
        commitmentValue: 750000,
        releasedAmount: 375000,
        status: "Under Review",
        startDate: "2025-03-15",
        endDate: "2026-03-14",
        riskLevel: "Medium"
    },
    {
        id: "460002353",
        contractType: "Renewable",
        name: "Network Infrastructure",
        asset: "OQ SAOC",
        category: "IT Services",
        vendor: "NetSolutions Pro",
        originalValue: 2200000,
        optimizedValue: 1760000,
        savings: 440000,
        savingsPercent: 20.0,
        commitmentValue: 2200000,
        releasedAmount: 1100000,
        status: "Active",
        startDate: "2025-01-20",
        endDate: "2027-01-19",
        riskLevel: "Low"
    },
    {
        id: "460002354",
        contractType: "Once off",
        name: "Training & Development",
        asset: "OQ RPI",
        category: "Professional Services",
        vendor: "SkillBuilder Academy",
        originalValue: 500000,
        optimizedValue: 400000,
        savings: 100000,
        savingsPercent: 20.0,
        commitmentValue: 500000,
        releasedAmount: 500000,
        status: "Completed",
        startDate: "2025-01-01",
        endDate: "2025-06-30",
        riskLevel: "Low"
    },
    {
        id: "460002355",
        contractType: "Renewable",
        name: "Waste Management",
        asset: "OQEP",
        category: "Operations",
        vendor: "EcoWaste Solutions",
        originalValue: 400000,
        optimizedValue: 320000,
        savings: 80000,
        savingsPercent: 20.0,
        commitmentValue: 400000,
        releasedAmount: 200000,
        status: "Active",
        startDate: "2025-02-01",
        endDate: "2026-01-31",
        riskLevel: "Medium"
    },
    {
        id: "460002356",
        contractType: "Once off",
        name: "Office Supplies",
        asset: "OQGN",
        category: "Operations",
        vendor: "SupplyChain Plus",
        originalValue: 300000,
        optimizedValue: 240000,
        savings: 60000,
        savingsPercent: 20.0,
        commitmentValue: 300000,
        releasedAmount: 240000,
        status: "Active",
        startDate: "2025-01-01",
        endDate: "2025-12-31",
        riskLevel: "Low"
    },
    {
        id: "460002357",
        contractType: "Renewable",
        name: "Data Center Services",
        asset: "OQ SAOC",
        category: "IT Services",
        vendor: "CloudTech Solutions",
        originalValue: 5000000,
        optimizedValue: 3750000,
        savings: 1250000,
        savingsPercent: 25.0,
        commitmentValue: 5000000,
        releasedAmount: 3750000,
        status: "Active",
        startDate: "2024-08-01",
        endDate: "2027-07-31",
        riskLevel: "Low"
    },
    {
        id: "460002358",
        contractType: "Once off",
        name: "Emergency Response Training",
        asset: "OQ RPI",
        category: "Professional Services",
        vendor: "SafetyFirst Academy",
        originalValue: 150000,
        optimizedValue: 120000,
        savings: 30000,
        savingsPercent: 20.0,
        commitmentValue: 150000,
        releasedAmount: 150000,
        status: "Completed",
        startDate: "2024-11-01",
        endDate: "2025-02-28",
        riskLevel: "Low"
    },
    {
        id: "460002359",
        contractType: "Renewable",
        name: "Transportation Services",
        asset: "OQEP",
        category: "Operations",
        vendor: "LogiMove Corp",
        originalValue: 800000,
        optimizedValue: 600000,
        savings: 200000,
        savingsPercent: 25.0,
        commitmentValue: 800000,
        releasedAmount: 200000,
        status: "Active",
        startDate: "2025-03-01",
        endDate: "2026-02-28",
        riskLevel: "Medium"
    },
    {
        id: "460002360",
        contractType: "Once off",
        name: "Software Development",
        asset: "OQGN",
        category: "IT Services",
        vendor: "DevSoft Inc",
        originalValue: 2200000,
        optimizedValue: 1650000,
        savings: 550000,
        savingsPercent: 25.0,
        commitmentValue: 2200000,
        releasedAmount: 1100000,
        status: "Under Review",
        startDate: "2024-12-01",
        endDate: "2025-11-30",
        riskLevel: "High"
    },
    {
        id: "460002361",
        contractType: "Renewable",
        name: "Utilities Management",
        asset: "OQBI",
        category: "Facilities",
        vendor: "PowerGrid Solutions",
        originalValue: 1200000,
        optimizedValue: 960000,
        savings: 240000,
        savingsPercent: 20.0,
        commitmentValue: 1200000,
        releasedAmount: 960000,
        status: "Active",
        startDate: "2024-10-01",
        endDate: "2026-09-30",
        riskLevel: "Low"
    },
    {
        id: "460002362",
        contractType: "Once off",
        name: "Marketing Analytics Platform",
        asset: "OTTCO",
        category: "Marketing",
        vendor: "AnalyticsPro Ltd",
        originalValue: 650000,
        optimizedValue: 520000,
        savings: 130000,
        savingsPercent: 20.0,
        commitmentValue: 650000,
        releasedAmount: 520000,
        status: "Active",
        startDate: "2024-09-15",
        endDate: "2025-09-14",
        riskLevel: "Medium"
    },
    {
        id: "460002363",
        contractType: "Renewable",
        name: "Health & Safety Consulting",
        asset: "Marafiq",
        category: "Professional Services",
        vendor: "SafetyExperts Group",
        originalValue: 400000,
        optimizedValue: 320000,
        savings: 80000,
        savingsPercent: 20.0,
        commitmentValue: 400000,
        releasedAmount: 320000,
        status: "Active",
        startDate: "2024-07-01",
        endDate: "2026-06-30",
        riskLevel: "Low"
    },
    {
        id: "460002364",
        contractType: "Once off",
        name: "Financial Audit Services",
        asset: "OQAE",
        category: "Professional Services",
        vendor: "AuditPro Partners",
        originalValue: 350000,
        optimizedValue: 280000,
        savings: 70000,
        savingsPercent: 20.0,
        commitmentValue: 350000,
        releasedAmount: 350000,
        status: "Completed",
        startDate: "2024-06-01",
        endDate: "2024-12-31",
        riskLevel: "Low"
    },
    {
        id: "460002365",
        contractType: "Renewable",
        name: "Cybersecurity Services",
        asset: "OQ SAOC",
        category: "IT Services",
        vendor: "CyberShield Corp",
        originalValue: 1800000,
        optimizedValue: 1260000,
        savings: 540000,
        savingsPercent: 30.0,
        commitmentValue: 1800000,
        releasedAmount: 1260000,
        status: "Active",
        startDate: "2024-05-01",
        endDate: "2027-04-30",
        riskLevel: "High"
    },
    {
        id: "460002366",
        contractType: "Once off",
        name: "Process Optimization Study",
        asset: "OQ RPI",
        category: "Professional Services",
        vendor: "EfficiencyExperts Inc",
        originalValue: 500000,
        optimizedValue: 375000,
        savings: 125000,
        savingsPercent: 25.0,
        commitmentValue: 500000,
        releasedAmount: 125000,
        status: "Under Review",
        startDate: "2025-01-15",
        endDate: "2025-07-15",
        riskLevel: "Medium"
    },
    {
        id: "460002367",
        contractType: "Renewable",
        name: "Equipment Leasing",
        asset: "OQEP",
        category: "Operations",
        vendor: "LeaseTech Solutions",
        originalValue: 900000,
        optimizedValue: 720000,
        savings: 180000,
        savingsPercent: 20.0,
        commitmentValue: 900000,
        releasedAmount: 720000,
        status: "Active",
        startDate: "2024-04-01",
        endDate: "2026-03-31",
        riskLevel: "Low"
    },
    {
        id: "460002368",
        contractType: "Once off",
        name: "Brand Identity Redesign",
        asset: "OQGN",
        category: "Marketing",
        vendor: "CreativeBrand Studio",
        originalValue: 280000,
        optimizedValue: 210000,
        savings: 70000,
        savingsPercent: 25.0,
        commitmentValue: 280000,
        releasedAmount: 280000,
        status: "Completed",
        startDate: "2024-03-01",
        endDate: "2024-08-31",
        riskLevel: "Low"
    },
    {
        id: "460002369",
        contractType: "Renewable",
        name: "Maintenance Support",
        asset: "OQBI",
        category: "Maintenance",
        vendor: "TechMaintain Pro",
        originalValue: 1100000,
        optimizedValue: 880000,
        savings: 220000,
        savingsPercent: 20.0,
        commitmentValue: 1100000,
        releasedAmount: 880000,
        status: "Active",
        startDate: "2024-02-01",
        endDate: "2026-01-31",
        riskLevel: "Medium"
    },
    {
        id: "460002370",
        contractType: "Once off",
        name: "Quality Assurance Program",
        asset: "OTTCO",
        category: "Professional Services",
        vendor: "QualityFirst Associates",
        originalValue: 450000,
        optimizedValue: 360000,
        savings: 90000,
        savingsPercent: 20.0,
        commitmentValue: 450000,
        releasedAmount: 360000,
        status: "Active",
        startDate: "2024-01-15",
        endDate: "2025-01-14",
        riskLevel: "Low"
    }
];

// Over Consume Contracts Data
const overConsumeContractsData = [
    {
        id: "460002357",
        contractType: "Renewable",
        name: "IT Support Services",
        asset: "OQ SAOC",
        category: "IT Services",
        vendor: "TechEmergency Ltd",
        allocatedUnits: 1000,
        consumedUnits: 1438,
        overConsume: 438,
        overConsumePercent: 43.8,
        unitType: "Support Hours",
        unitCost: 800,
        status: "Active",
        startDate: "2025-01-01",
        endDate: "2025-12-31",
        riskLevel: "High",
        reason: "Increased system complexity and user requests"
    },
    {
        id: "460002358",
        contractType: "Once off",
        name: "Equipment Maintenance Services",
        asset: "OQ RPI",
        category: "Operations",
        vendor: "Industrial Solutions Inc",
        allocatedUnits: 2500,
        consumedUnits: 3200,
        overConsume: 700,
        overConsumePercent: 28.0,
        unitType: "Maintenance Hours",
        unitCost: 1000,
        status: "Completed",
        startDate: "2024-06-01",
        endDate: "2025-03-31",
        riskLevel: "Medium",
        reason: "Equipment breakdowns and preventive maintenance needs"
    },
    {
        id: "460002359",
        contractType: "Renewable",
        name: "Security Monitoring Services",
        asset: "OQEP",
        category: "Operations",
        vendor: "SecureTech Pro",
        allocatedUnits: 600,
        consumedUnits: 850,
        overConsume: 250,
        overConsumePercent: 41.7,
        unitType: "Monitoring Days",
        unitCost: 1000,
        status: "Under Review",
        startDate: "2025-02-01",
        endDate: "2026-01-31",
        riskLevel: "High",
        reason: "Increased security incidents and extended coverage"
    },
    {
        id: "460002360",
        contractType: "Once off",
        name: "Environmental Consulting",
        asset: "OQGN",
        category: "Professional Services",
        vendor: "EcoCompliance Experts",
        allocatedUnits: 300,
        consumedUnits: 420,
        overConsume: 120,
        overConsumePercent: 40.0,
        unitType: "Consulting Days",
        unitCost: 1000,
        status: "Completed",
        startDate: "2024-09-01",
        endDate: "2025-02-28",
        riskLevel: "Medium",
        reason: "Additional regulatory assessments and site visits"
    },
    {
        id: "460002361",
        contractType: "Renewable",
        name: "Fleet Fuel Services",
        asset: "OQBI",
        category: "Operations",
        vendor: "FleetMax Solutions",
        allocatedUnits: 450,
        consumedUnits: 580,
        overConsume: 130,
        overConsumePercent: 28.9,
        unitType: "Fuel Units (1000L)",
        unitCost: 1000,
        status: "Active",
        startDate: "2025-01-15",
        endDate: "2026-01-14",
        riskLevel: "Medium",
        reason: "Increased operational activities and route changes"
    },
    {
        id: "460002362",
        contractType: "Once off",
        name: "Software Licenses",
        asset: "OTTCO",
        category: "IT Services",
        vendor: "DigitalTech Corp",
        allocatedUnits: 1200,
        consumedUnits: 1650,
        overConsume: 450,
        overConsumePercent: 37.5,
        unitType: "User Licenses",
        unitCost: 1000,
        status: "Active",
        startDate: "2024-10-01",
        endDate: "2025-09-30",
        riskLevel: "High",
        reason: "Rapid team expansion and additional software needs"
    },
    {
        id: "460002363",
        contractType: "Renewable",
        name: "Catering Services",
        asset: "Marafiq",
        category: "Facilities",
        vendor: "Premium Catering Co",
        allocatedUnits: 200,
        consumedUnits: 275,
        overConsume: 75,
        overConsumePercent: 37.5,
        unitType: "Meal Units (1000 meals)",
        unitCost: 1000,
        status: "Active",
        startDate: "2025-01-01",
        endDate: "2025-12-31",
        riskLevel: "Low",
        reason: "Increased workforce and special events catering"
    },
    {
        id: "460002364",
        contractType: "Once off",
        name: "Legal Advisory Services",
        asset: "OQAE",
        category: "Professional Services",
        vendor: "Elite Legal Partners",
        allocatedUnits: 500,
        consumedUnits: 720,
        overConsume: 220,
        overConsumePercent: 44.0,
        unitType: "Advisory Hours",
        unitCost: 1000,
        status: "Completed",
        startDate: "2024-08-01",
        endDate: "2025-01-31",
        riskLevel: "Medium",
        reason: "Complex legal matters and extended negotiations"
    }
];

// Filter and search variables
let filteredContracts = [...contractsData];
let filteredOverConsumeContracts = [...overConsumeContractsData];
let currentSortField = 'savings';
let currentSortDirection = 'desc';
let currentOverConsumeSortField = 'overConsume';
let currentOverConsumeSortDirection = 'desc';

// Yearly breakdown data for detailed analysis
const yearlyBreakdownData = {
    2025: {
        totalSavings: 1200000,
        totalAvoidance: 800000,
        totalRealized: 900000,
        assets: {
            'OQ SAOC': { savings: 280000, avoidance: 180000, realized: 210000 },
            'OQ RPI': { savings: 240000, avoidance: 160000, realized: 180000 },
            'OQEP': { savings: 200000, avoidance: 140000, realized: 150000 },
            'OQGN': { savings: 180000, avoidance: 120000, realized: 135000 },
            'OQBI': { savings: 160000, avoidance: 100000, realized: 120000 },
            'OTTCO': { savings: 140000, avoidance: 100000, realized: 105000 }
        },
        categories: {
            'IT Services': { savings: 350000, avoidance: 200000, realized: 280000 },
            'Operations': { savings: 300000, avoidance: 180000, realized: 240000 },
            'Facilities': { savings: 250000, avoidance: 160000, realized: 200000 },
            'Professional Services': { savings: 150000, avoidance: 120000, realized: 90000 },
            'Maintenance': { savings: 100000, avoidance: 80000, realized: 60000 },
            'Marketing': { savings: 50000, avoidance: 60000, realized: 30000 }
        }
    },
    2026: {
        totalSavings: 1450000,
        totalAvoidance: 950000,
        totalRealized: 1150000,
        assets: {
            'OQ SAOC': { savings: 340000, avoidance: 220000, realized: 270000 },
            'OQ RPI': { savings: 290000, avoidance: 190000, realized: 230000 },
            'OQEP': { savings: 240000, avoidance: 170000, realized: 190000 },
            'OQGN': { savings: 220000, avoidance: 140000, realized: 170000 },
            'OQBI': { savings: 190000, avoidance: 120000, realized: 150000 },
            'OTTCO': { savings: 170000, avoidance: 110000, realized: 140000 }
        },
        categories: {
            'IT Services': { savings: 420000, avoidance: 240000, realized: 350000 },
            'Operations': { savings: 360000, avoidance: 220000, realized: 300000 },
            'Facilities': { savings: 300000, avoidance: 190000, realized: 250000 },
            'Professional Services': { savings: 180000, avoidance: 140000, realized: 120000 },
            'Maintenance': { savings: 120000, avoidance: 100000, realized: 80000 },
            'Marketing': { savings: 70000, avoidance: 60000, realized: 50000 }
        }
    },
    2027: {
        totalSavings: 1680000,
        totalAvoidance: 1100000,
        totalRealized: 1350000,
        assets: {
            'OQ SAOC': { savings: 390000, avoidance: 260000, realized: 320000 },
            'OQ RPI': { savings: 340000, avoidance: 220000, realized: 270000 },
            'OQEP': { savings: 280000, avoidance: 200000, realized: 220000 },
            'OQGN': { savings: 250000, avoidance: 160000, realized: 200000 },
            'OQBI': { savings: 220000, avoidance: 140000, realized: 180000 },
            'OTTCO': { savings: 200000, avoidance: 120000, realized: 160000 }
        },
        categories: {
            'IT Services': { savings: 490000, avoidance: 280000, realized: 410000 },
            'Operations': { savings: 420000, avoidance: 260000, realized: 350000 },
            'Facilities': { savings: 350000, avoidance: 220000, realized: 290000 },
            'Professional Services': { savings: 210000, avoidance: 160000, realized: 140000 },
            'Maintenance': { savings: 140000, avoidance: 120000, realized: 100000 },
            'Marketing': { savings: 70000, avoidance: 60000, realized: 60000 }
        }
    },
    2028: {
        totalSavings: 1920000,
        totalAvoidance: 1280000,
        totalRealized: 1580000,
        assets: {
            'OQ SAOC': { savings: 450000, avoidance: 300000, realized: 370000 },
            'OQ RPI': { savings: 390000, avoidance: 260000, realized: 320000 },
            'OQEP': { savings: 320000, avoidance: 230000, realized: 260000 },
            'OQGN': { savings: 290000, avoidance: 180000, realized: 230000 },
            'OQBI': { savings: 250000, avoidance: 160000, realized: 210000 },
            'OTTCO': { savings: 220000, avoidance: 150000, realized: 190000 }
        },
        categories: {
            'IT Services': { savings: 560000, avoidance: 320000, realized: 470000 },
            'Operations': { savings: 480000, avoidance: 300000, realized: 400000 },
            'Facilities': { savings: 400000, avoidance: 250000, realized: 330000 },
            'Professional Services': { savings: 240000, avoidance: 180000, realized: 180000 },
            'Maintenance': { savings: 160000, avoidance: 140000, realized: 120000 },
            'Marketing': { savings: 80000, avoidance: 90000, realized: 80000 }
        }
    },
    2029: {
        totalSavings: 2180000,
        totalAvoidance: 1450000,
        totalRealized: 1820000,
        assets: {
            'OQ SAOC': { savings: 510000, avoidance: 340000, realized: 430000 },
            'OQ RPI': { savings: 440000, avoidance: 290000, realized: 370000 },
            'OQEP': { savings: 360000, avoidance: 260000, realized: 300000 },
            'OQGN': { savings: 330000, avoidance: 200000, realized: 270000 },
            'OQBI': { savings: 280000, avoidance: 180000, realized: 240000 },
            'OTTCO': { savings: 260000, avoidance: 180000, realized: 210000 }
        },
        categories: {
            'IT Services': { savings: 630000, avoidance: 360000, realized: 540000 },
            'Operations': { savings: 540000, avoidance: 340000, realized: 460000 },
            'Facilities': { savings: 450000, avoidance: 280000, realized: 380000 },
            'Professional Services': { savings: 270000, avoidance: 200000, realized: 220000 },
            'Maintenance': { savings: 180000, avoidance: 160000, realized: 140000 },
            'Marketing': { savings: 110000, avoidance: 110000, realized: 80000 }
        }
    },
    2030: {
        totalSavings: 2450000,
        totalAvoidance: 1620000,
        totalRealized: 2100000,
        assets: {
            'OQ SAOC': { savings: 570000, avoidance: 380000, realized: 490000 },
            'OQ RPI': { savings: 490000, avoidance: 320000, realized: 420000 },
            'OQEP': { savings: 410000, avoidance: 290000, realized: 350000 },
            'OQGN': { savings: 370000, avoidance: 220000, realized: 310000 },
            'OQBI': { savings: 320000, avoidance: 200000, realized: 270000 },
            'OTTCO': { savings: 290000, avoidance: 210000, realized: 260000 }
        },
        categories: {
            'IT Services': { savings: 710000, avoidance: 400000, realized: 630000 },
            'Operations': { savings: 610000, avoidance: 380000, realized: 530000 },
            'Facilities': { savings: 510000, avoidance: 320000, realized: 440000 },
            'Professional Services': { savings: 310000, avoidance: 220000, realized: 250000 },
            'Maintenance': { savings: 200000, avoidance: 180000, realized: 160000 },
            'Marketing': { savings: 110000, avoidance: 120000, realized: 90000 }
        }
    }
};

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupCharts();
    populateDataTable();
    populateContractsTable();
    populateOverConsumeContractsTable();
    updateOverConsumeSummary();
    setupPerformanceAnalysisChart();
    startRealTimeUpdates();
    updateLastUpdatedTime();
});

// Initialize dashboard with data (animations removed)
function initializeDashboard() {
    // Update KPI values directly without animations
    updateKPIValues();
}

// Update KPI card values (animations removed)
function updateKPIValues() {
    const totalSavings = contractData.costSavings.reduce((a, b) => a + b, 0);
    const totalAvoidance = contractData.costAvoidance.reduce((a, b) => a + b, 0);
    const totalRealized = contractData.realizedSavings.reduce((a, b) => a + b, 0);
    const optimizationRate = ((totalRealized / (totalSavings + totalAvoidance)) * 100).toFixed(1);

    // Update values directly without animations
    document.getElementById('totalSavings').textContent = formatCurrency(totalSavings);
    document.getElementById('totalAvoidance').textContent = formatCurrency(totalAvoidance);
    document.getElementById('totalRealized').textContent = formatCurrency(totalRealized);
    document.getElementById('optimizationRate').textContent = optimizationRate + '%';
}

// Animation function removed to eliminate motion effects

// Format currency values
function formatCurrency(value) {
    if (value >= 1000000) {
        return '$' + (value / 1000000).toFixed(1) + 'M';
    } else if (value >= 1000) {
        return '$' + (value / 1000).toFixed(0) + 'K';
    } else {
        return '$' + value.toLocaleString();
    }
}

// Setup all charts
function setupCharts() {
    setupSavingsChart();
    setupQuarterlyChart();
    setupYearlyBreakdownChart();
    setupAssetsChart();
}

// Main savings trend chart
function setupSavingsChart() {
    const ctx = document.getElementById('savingsChart').getContext('2d');
    
    savingsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: contractData.years,
            datasets: [
                {
                    label: 'Cost Savings',
                    data: contractData.costSavings,
                    borderColor: '#1e3a5f',
                    backgroundColor: 'rgba(30, 58, 95, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#1e3a5f',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6
                },
                {
                    label: 'Cost Avoidance',
                    data: contractData.costAvoidance,
                    borderColor: '#2c5282',
                    backgroundColor: 'rgba(44, 82, 130, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#2c5282',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6
                },
                {
                    label: 'Realized Savings',
                    data: contractData.realizedSavings,
                    borderColor: '#4a5568',
                    backgroundColor: 'rgba(74, 85, 104, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#4a5568',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12,
                            weight: '500'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#1e3a5f',
                    borderWidth: 1,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 12,
                            weight: '500'
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        callback: function(value) {
                            return formatCurrency(value);
                        },
                        font: {
                            size: 12
                        }
                    }
                }
            },
            elements: {
                point: {
                    hoverRadius: 8
                }
            }
        }
    });
}

// Quarterly performance chart - Changed to Pie Chart
function setupQuarterlyChart() {
    const ctx = document.getElementById('quarterlyChart').getContext('2d');
    
    // Calculate totals for each category across all quarters
    const totalSavings = quarterlyData.savings.reduce((a, b) => a + b, 0);
    const totalAvoidance = quarterlyData.avoidance.reduce((a, b) => a + b, 0);
    const totalRealized = quarterlyData.realized.reduce((a, b) => a + b, 0);
    
    quarterlyChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Cost Savings', 'Cost Avoidance', 'Realized Savings'],
            datasets: [{
                data: [totalSavings, totalAvoidance, totalRealized],
                backgroundColor: [
                    '#1e3a5f',
                    '#2c5282', 
                    '#4a5568'
                ],
                borderColor: '#ffffff',
                borderWidth: 3,
                hoverBorderWidth: 5,
                hoverBorderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12,
                            weight: '500'
                        },
                        generateLabels: function(chart) {
                            const data = chart.data;
                            if (data.labels.length && data.datasets.length) {
                                return data.labels.map((label, i) => {
                                    const value = data.datasets[0].data[i];
                                    const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
                                    const percentage = ((value / total) * 100).toFixed(1);
                                    return {
                                        text: `${label}: ${formatCurrency(value)} (${percentage}%)`,
                                        fillStyle: data.datasets[0].backgroundColor[i],
                                        strokeStyle: data.datasets[0].backgroundColor[i],
                                        lineWidth: 1,
                                        pointStyle: 'circle'
                                    };
                                });
                            }
                            return [];
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#1e3a5f',
                    borderWidth: 2,
                    cornerRadius: 10,
                    padding: 15,
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${context.label}: ${formatCurrency(context.parsed)} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Yearly breakdown doughnut chart
function setupYearlyBreakdownChart() {
    const ctx = document.getElementById('yearlyBreakdown').getContext('2d');
    
    const totalByYear = contractData.years.map((year, index) => 
        contractData.costSavings[index] + contractData.costAvoidance[index] + contractData.realizedSavings[index]
    );
    
    yearlyBreakdownChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: contractData.years,
            datasets: [{
                data: totalByYear,
                backgroundColor: [
                    '#1e3a5f',
                    '#2c5282',
                    '#4a5568',
                    '#718096',
                    '#a0aec0',
                    '#cbd5e0'
                ],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 11,
                            weight: '500'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#1e3a5f',
                    borderWidth: 1,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return context.label + ': ' + formatCurrency(context.parsed) + ' (' + percentage + '%) - Click for details';
                        }
                    }
                }
            },
            onClick: (event, elements) => {
                if (elements.length > 0) {
                    const elementIndex = elements[0].index;
                    const year = contractData.years[elementIndex];
                    showYearlyBreakdownModal(year);
                }
            },
            onHover: (event, elements) => {
                event.native.target.style.cursor = elements.length > 0 ? 'pointer' : 'default';
            }
        }
    });
}

// Chart control functions
function showAllData() {
    savingsChart.data.datasets.forEach(dataset => {
        dataset.hidden = false;
    });
    savingsChart.update();
    updateChartButtons('All');
}

function showSavingsOnly() {
    savingsChart.data.datasets.forEach((dataset, index) => {
        dataset.hidden = index !== 0;
    });
    savingsChart.update();
    updateChartButtons('Savings');
}

function showAvoidanceOnly() {
    savingsChart.data.datasets.forEach((dataset, index) => {
        dataset.hidden = index !== 1;
    });
    savingsChart.update();
    updateChartButtons('Avoidance');
}

function updateChartButtons(activeButton) {
    const buttons = document.querySelectorAll('.chart-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent === activeButton) {
            btn.classList.add('active');
        }
    });
}

// Populate data table
function populateDataTable() {
    const tableBody = document.getElementById('dataTableBody');
    
    contractData.years.forEach((year, index) => {
        const savings = contractData.costSavings[index];
        const avoidance = contractData.costAvoidance[index];
        const realized = contractData.realizedSavings[index];
        const total = savings + avoidance + realized;
        const growthRate = index > 0 ? 
            (((total / (contractData.costSavings[index-1] + contractData.costAvoidance[index-1] + contractData.realizedSavings[index-1])) - 1) * 100).toFixed(1) + '%' : 
            'N/A';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${year}</strong></td>
            <td>${formatCurrency(savings)}</td>
            <td>${formatCurrency(avoidance)}</td>
            <td>${formatCurrency(realized)}</td>
            <td><strong>${formatCurrency(total)}</strong></td>
            <td><span style="color: ${growthRate === 'N/A' ? '#666' : '#1e3a5f'}">${growthRate}</span></td>
        `;
        tableBody.appendChild(row);
    });
}

// Simulate real-time updates
function startRealTimeUpdates() {
    // Update data every 30 seconds (simulated)
    setInterval(() => {
        updateRandomData();
    }, 30000);
}

function updateRandomData() {
    // Add small random variations to simulate real-time updates
    const variation = 0.02; // 2% variation
    
    contractData.costSavings = contractData.costSavings.map(value => 
        Math.floor(value * (1 + (Math.random() - 0.5) * variation))
    );
    
    contractData.costAvoidance = contractData.costAvoidance.map(value => 
        Math.floor(value * (1 + (Math.random() - 0.5) * variation))
    );
    
    contractData.realizedSavings = contractData.realizedSavings.map(value => 
        Math.floor(value * (1 + (Math.random() - 0.5) * variation))
    );
    
    // Update charts
    savingsChart.data.datasets[0].data = contractData.costSavings;
    savingsChart.data.datasets[1].data = contractData.costAvoidance;
    savingsChart.data.datasets[2].data = contractData.realizedSavings;
    savingsChart.update();
    
    // Update KPIs
    updateKPIValues();
}

// Search functionality for the table
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const tableRows = document.querySelectorAll('#dataTableBody tr');
            
            tableRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        });
    }
});

// Export functionality
document.addEventListener('DOMContentLoaded', function() {
    const exportBtn = document.querySelector('.export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            exportToCSV();
        });
    }
});

function exportToCSV() {
    const headers = ['Year', 'Cost Savings', 'Cost Avoidance', 'Realized Savings', 'Total Value'];
    const csvContent = [headers.join(',')];
    
    contractData.years.forEach((year, index) => {
        const row = [
            year,
            contractData.costSavings[index],
            contractData.costAvoidance[index],
            contractData.realizedSavings[index],
            contractData.costSavings[index] + contractData.costAvoidance[index] + contractData.realizedSavings[index]
        ];
        csvContent.push(row.join(','));
    });
    
    const csvString = csvContent.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'contract_optimization_data.csv';
    a.click();
    
    window.URL.revokeObjectURL(url);
}

// Add loading states
function showLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.add('loading');
    }
}

function hideLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.remove('loading');
    }
}

// Update last updated time
function updateLastUpdatedTime() {
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    const timeString = now.toLocaleDateString('en-US', options);
    const lastUpdatedElement = document.getElementById('lastUpdated');
    if (lastUpdatedElement) {
        lastUpdatedElement.textContent = timeString;
    }
}

// Assets and Contract Categories Chart
function setupAssetsChart() {
    const ctx = document.getElementById('assetsChart').getContext('2d');
    
    // Prepare datasets for each contract category
    const datasets = assetsData.categories.map((category, index) => {
        const colors = [
            '#1e3a5f', '#2c5282', '#4a5568', '#718096', '#a0aec0', '#cbd5e0'
        ];
        
        return {
            label: category,
            data: assetsData.assets.map(asset => assetsData.savingsByAsset[asset][category]),
            backgroundColor: colors[index % colors.length],
            borderColor: colors[index % colors.length],
            borderWidth: 1,
            borderRadius: 4
        };
    });
    
    assetsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: assetsData.assets,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            size: 11,
                            weight: '500'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#1e3a5f',
                    borderWidth: 2,
                    cornerRadius: 10,
                    padding: 15,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatCurrency(context.parsed.y);
                        },
                        afterBody: function(context) {
                            if (context.length > 0) {
                                const assetName = context[0].label;
                                const totalSavings = assetsData.categories.reduce((sum, category) => {
                                    return sum + assetsData.savingsByAsset[assetName][category];
                                }, 0);
                                return 'Total Asset Savings: ' + formatCurrency(totalSavings);
                            }
                            return '';
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 10,
                            weight: '500'
                        },
                        maxRotation: 45
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        callback: function(value) {
                            return formatCurrency(value);
                        },
                        font: {
                            size: 11
                        }
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
}

// Navigation function for KPI breakdown pages
function navigateToBreakdown(type) {
    // Create the breakdown page filename
    const pageMap = {
        'cost-savings': 'cost-savings-breakdown.html',
        'cost-avoidance': 'cost-avoidance-breakdown.html',
        'realized-savings': 'realized-savings-breakdown.html',
        'optimization-rate': 'optimization-rate-breakdown.html'
    };
    
    const targetPage = pageMap[type];
    if (targetPage) {
        // Get the clicked card
        const card = event.target.closest('.kpi-card');
        
        // Add loading state
        card.style.transform = 'scale(0.95)';
        card.style.opacity = '0.8';
        
        // Show loading indicator
        const originalContent = card.innerHTML;
        const loadingHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; color: #1e3a5f;">
                <i class="fas fa-spinner fa-spin" style="font-size: 2rem; margin-bottom: 10px;"></i>
                <span style="font-size: 0.9rem;">Loading breakdown...</span>
            </div>
        `;
        
        setTimeout(() => {
            card.innerHTML = loadingHTML;
            
            // Navigate after a short delay
            setTimeout(() => {
                window.location.href = targetPage;
            }, 800);
        }, 100);
    }
}

// Contracts table functions
function populateContractsTable() {
    filteredContracts = [...contractsData];
    sortContracts(currentSortField, currentSortDirection);
    renderContractsTable();
}

function renderContractsTable() {
    const tableBody = document.getElementById('contractsTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    filteredContracts.forEach(contract => {
        const row = document.createElement('tr');
        const releasedPercent = ((contract.releasedAmount / contract.commitmentValue) * 100).toFixed(1);
        
        row.innerHTML = `
            <td><strong>${contract.id}</strong></td>
            <td><span class="contract-type-badge contract-type-${contract.contractType.toLowerCase().replace(' ', '-')}">${contract.contractType}</span></td>
            <td>${contract.name}</td>
            <td><span class="asset-badge">${contract.asset}</span></td>
            <td><span class="category-badge">${contract.category}</span></td>
            <td>${contract.vendor}</td>
            <td>${formatCurrency(contract.originalValue)}</td>
            <td class="commitment-cell">
                <div class="commitment-amount">${formatCurrency(contract.commitmentValue)}</div>
            </td>
            <td class="released-cell">
                <div class="released-amount">${formatCurrency(contract.releasedAmount)}</div>
                <div class="released-percent">${releasedPercent}%</div>
            </td>
            <td>${formatCurrency(contract.optimizedValue)}</td>
            <td class="savings-cell">
                <div class="savings-amount">${formatCurrency(contract.savings)}</div>
                <div class="savings-percent">${contract.savingsPercent}%</div>
            </td>
            <td><span class="status-badge status-${contract.status.toLowerCase().replace(' ', '-')}">${contract.status}</span></td>
            <td><span class="risk-badge risk-${contract.riskLevel.toLowerCase()}">${contract.riskLevel}</span></td>
            <td>${formatDate(contract.startDate)}</td>
            <td>${formatDate(contract.endDate)}</td>
        `;
        tableBody.appendChild(row);
    });
    
    updateContractsCount();
}

function sortContracts(field, direction) {
    filteredContracts.sort((a, b) => {
        let aValue = a[field];
        let bValue = b[field];
        
        if (typeof aValue === 'string') {
            aValue = aValue.toLowerCase();
            bValue = bValue.toLowerCase();
        }
        
        if (direction === 'asc') {
            return aValue > bValue ? 1 : -1;
        } else {
            return aValue < bValue ? 1 : -1;
        }
    });
}

function filterContracts() {
    const searchTerm = document.getElementById('contractSearch').value.toLowerCase();
    const assetFilter = document.getElementById('assetFilter').value;
    const categoryFilter = document.getElementById('categoryFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    const riskFilter = document.getElementById('riskFilter').value;
    const contractTypeFilter = document.getElementById('contractTypeFilter').value;
    
    filteredContracts = contractsData.filter(contract => {
        const matchesSearch = !searchTerm || 
            contract.name.toLowerCase().includes(searchTerm) ||
            contract.vendor.toLowerCase().includes(searchTerm) ||
            contract.id.toLowerCase().includes(searchTerm);
        
        const matchesAsset = !assetFilter || contract.asset === assetFilter;
        const matchesCategory = !categoryFilter || contract.category === categoryFilter;
        const matchesStatus = !statusFilter || contract.status === statusFilter;
        const matchesRisk = !riskFilter || contract.riskLevel === riskFilter;
        const matchesContractType = !contractTypeFilter || contract.contractType === contractTypeFilter;
        
        return matchesSearch && matchesAsset && matchesCategory && matchesStatus && matchesRisk && matchesContractType;
    });
    
    sortContracts(currentSortField, currentSortDirection);
    renderContractsTable();
}

function sortTable(field) {
    if (currentSortField === field) {
        currentSortDirection = currentSortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        currentSortField = field;
        currentSortDirection = 'desc';
    }
    
    sortContracts(currentSortField, currentSortDirection);
    renderContractsTable();
    updateSortIndicators();
}

function updateSortIndicators() {
    // Remove all existing sort indicators
    document.querySelectorAll('.sort-indicator').forEach(indicator => {
        indicator.remove();
    });
    
    // Add sort indicator to current field
    const headerCell = document.querySelector(`[onclick="sortTable('${currentSortField}')"]`);
    if (headerCell) {
        const indicator = document.createElement('span');
        indicator.className = 'sort-indicator';
        indicator.innerHTML = currentSortDirection === 'asc' ? ' ↑' : ' ↓';
        headerCell.appendChild(indicator);
    }
}

function clearFilters() {
    document.getElementById('contractSearch').value = '';
    document.getElementById('assetFilter').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('statusFilter').value = '';
    document.getElementById('riskFilter').value = '';
    document.getElementById('contractTypeFilter').value = '';
    
    filteredContracts = [...contractsData];
    sortContracts(currentSortField, currentSortDirection);
    renderContractsTable();
}

function exportContracts() {
    const headers = ['Contract ID', 'Contract Type', 'Contract Name', 'Asset', 'Category', 'Vendor', 'Original Value', 'Commitment Value', 'Released Amount', 'Released %', 'Optimized Value', 'Savings', 'Savings %', 'Status', 'Risk Level', 'Start Date', 'End Date'];
    const csvContent = [headers.join(',')];
    
    filteredContracts.forEach(contract => {
        const releasedPercent = ((contract.releasedAmount / contract.commitmentValue) * 100).toFixed(1);
        const row = [
            contract.id,
            contract.contractType,
            `"${contract.name}"`,
            contract.asset,
            contract.category,
            `"${contract.vendor}"`,
            contract.originalValue,
            contract.commitmentValue,
            contract.releasedAmount,
            releasedPercent,
            contract.optimizedValue,
            contract.savings,
            contract.savingsPercent,
            contract.status,
            contract.riskLevel,
            contract.startDate,
            contract.endDate
        ];
        csvContent.push(row.join(','));
    });
    
    const csvString = csvContent.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'top_saving_contracts.csv';
    a.click();
    
    window.URL.revokeObjectURL(url);
}

function updateContractsCount() {
    const countElement = document.getElementById('contractsCount');
    if (countElement) {
        countElement.textContent = `Showing ${filteredContracts.length} of ${contractsData.length} contracts`;
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

// Over Consume Contracts Functions
function populateOverConsumeContractsTable() {
    filteredOverConsumeContracts = [...overConsumeContractsData];
    sortOverConsumeContracts(currentOverConsumeSortField, currentOverConsumeSortDirection);
    renderOverConsumeContractsTable();
}

function renderOverConsumeContractsTable() {
    const tableBody = document.getElementById('overConsumeContractsTableBody');
    
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    filteredOverConsumeContracts.forEach(contract => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${contract.id}</strong></td>
            <td><span class="contract-type-badge contract-type-${contract.contractType.toLowerCase().replace(' ', '-')}">${contract.contractType}</span></td>
            <td>${contract.name}</td>
            <td><span class="asset-badge">${contract.asset}</span></td>
            <td><span class="category-badge">${contract.category}</span></td>
            <td>${contract.vendor}</td>
            <td>${contract.allocatedUnits} ${contract.unitType}</td>
            <td>${contract.consumedUnits} ${contract.unitType}</td>
            <td class="overconsume-cell">
                <div class="overconsume-amount">${contract.overConsume} ${contract.unitType}</div>
                <div class="overconsume-percent">+${contract.overConsumePercent}%</div>
            </td>
            <td class="overconsume-percent">${contract.overConsumePercent}%</td>
            <td>${formatCurrency(contract.overConsume * contract.unitCost)}</td>
            <td><span class="status-badge status-${contract.status.toLowerCase().replace(' ', '-')}">${contract.status}</span></td>
            <td><span class="risk-badge risk-${contract.riskLevel.toLowerCase()}">${contract.riskLevel}</span></td>
            <td class="reason-cell" title="${contract.reason}">${contract.reason}</td>
        `;
        tableBody.appendChild(row);
    });
    
    updateOverConsumeContractsCount();
}

function sortOverConsumeContracts(field, direction) {
    filteredOverConsumeContracts.sort((a, b) => {
        let aValue = a[field];
        let bValue = b[field];
        
        if (typeof aValue === 'string') {
            aValue = aValue.toLowerCase();
            bValue = bValue.toLowerCase();
        }
        
        if (direction === 'asc') {
            return aValue > bValue ? 1 : -1;
        } else {
            return aValue < bValue ? 1 : -1;
        }
    });
}

function filterOverConsumeContracts() {
    const searchTerm = document.getElementById('overConsumeContractSearch').value.toLowerCase();
    const assetFilter = document.getElementById('overConsumeAssetFilter').value;
    const categoryFilter = document.getElementById('overConsumeCategoryFilter').value;
    const statusFilter = document.getElementById('overConsumeStatusFilter').value;
    const riskFilter = document.getElementById('overConsumeRiskFilter').value;
    const contractTypeFilter = document.getElementById('overConsumeContractTypeFilter').value;
    
    filteredOverConsumeContracts = overConsumeContractsData.filter(contract => {
        const matchesSearch = !searchTerm || 
            contract.name.toLowerCase().includes(searchTerm) ||
            contract.vendor.toLowerCase().includes(searchTerm) ||
            contract.id.toLowerCase().includes(searchTerm) ||
            contract.reason.toLowerCase().includes(searchTerm) ||
            contract.unitType.toLowerCase().includes(searchTerm);
        
        const matchesAsset = !assetFilter || contract.asset === assetFilter;
        const matchesCategory = !categoryFilter || contract.category === categoryFilter;
        const matchesStatus = !statusFilter || contract.status === statusFilter;
        const matchesRisk = !riskFilter || contract.riskLevel === riskFilter;
        const matchesContractType = !contractTypeFilter || contract.contractType === contractTypeFilter;
        
        return matchesSearch && matchesAsset && matchesCategory && matchesStatus && matchesRisk && matchesContractType;
    });
    
    sortOverConsumeContracts(currentOverConsumeSortField, currentOverConsumeSortDirection);
    renderOverConsumeContractsTable();
}

function sortOverConsumeTable(field) {
    if (currentOverConsumeSortField === field) {
        currentOverConsumeSortDirection = currentOverConsumeSortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        currentOverConsumeSortField = field;
        currentOverConsumeSortDirection = 'desc';
    }
    
    sortOverConsumeContracts(currentOverConsumeSortField, currentOverConsumeSortDirection);
    renderOverConsumeContractsTable();
    updateOverConsumeSortIndicators();
}

function updateOverConsumeSortIndicators() {
    // Remove all existing sort indicators
    document.querySelectorAll('.overconsume-contracts-section .sort-indicator').forEach(indicator => {
        indicator.remove();
    });
    
    // Add indicator to current sort field
    const headerCell = document.querySelector(`.overconsume-contracts-section th[onclick="sortOverConsumeTable('${currentOverConsumeSortField}')"]`);
    if (headerCell) {
        const indicator = document.createElement('span');
        indicator.className = 'sort-indicator';
        indicator.innerHTML = currentOverConsumeSortDirection === 'asc' ? ' ↑' : ' ↓';
        headerCell.appendChild(indicator);
    }
}

function clearOverConsumeFilters() {
    document.getElementById('overConsumeContractSearch').value = '';
    document.getElementById('overConsumeAssetFilter').value = '';
    document.getElementById('overConsumeCategoryFilter').value = '';
    document.getElementById('overConsumeStatusFilter').value = '';
    document.getElementById('overConsumeRiskFilter').value = '';
    document.getElementById('overConsumeContractTypeFilter').value = '';
    
    filteredOverConsumeContracts = [...overConsumeContractsData];
    sortOverConsumeContracts(currentOverConsumeSortField, currentOverConsumeSortDirection);
    renderOverConsumeContractsTable();
}

function exportOverConsumeContracts() {
    const headers = ['Contract ID', 'Contract Type', 'Contract Name', 'Asset', 'Category', 'Vendor', 'Allocated Units', 'Consumed Units', 'Over Consume Units', 'Over Consume %', 'Unit Type', 'Financial Impact', 'Status', 'Risk Level', 'Reason'];
    const csvContent = [headers.join(',')];
    
    filteredOverConsumeContracts.forEach(contract => {
        const row = [
            contract.id,
            contract.contractType,
            `"${contract.name}"`,
            contract.asset,
            contract.category,
            `"${contract.vendor}"`,
            contract.allocatedUnits,
            contract.consumedUnits,
            contract.overConsume,
            contract.overConsumePercent,
            `"${contract.unitType}"`,
            contract.overConsume * contract.unitCost,
            contract.status,
            contract.riskLevel,
            `"${contract.reason}"`
        ];
        csvContent.push(row.join(','));
    });
    
    const csvString = csvContent.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'overconsume_contracts.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

function updateOverConsumeContractsCount() {
    const countElement = document.getElementById('overConsumeContractsTableCount');
    if (countElement) {
        const count = filteredOverConsumeContracts.length;
        countElement.textContent = `${count} contract${count !== 1 ? 's' : ''} found`;
    }
}

function updateOverConsumeSummary() {
    const totalOverConsume = overConsumeContractsData.reduce((sum, contract) => sum + contract.overConsume, 0);
    const avgOverConsumePercent = overConsumeContractsData.reduce((sum, contract) => sum + contract.overConsumePercent, 0) / overConsumeContractsData.length;
    const contractsCount = overConsumeContractsData.length;
    const totalFinancialImpact = overConsumeContractsData.reduce((sum, contract) => sum + (contract.overConsume * contract.unitCost), 0);
    
    const totalOverConsumeElement = document.getElementById('totalOverConsume');
    const avgOverConsumePercentElement = document.getElementById('avgOverConsumePercent');
    const overConsumeContractsCountElement = document.getElementById('overConsumeContractsCount');
    const totalOverConsumeValueElement = document.getElementById('totalOverConsumeValue');
    
    if (totalOverConsumeElement) totalOverConsumeElement.textContent = totalOverConsume.toLocaleString() + ' Units';
    if (avgOverConsumePercentElement) avgOverConsumePercentElement.textContent = avgOverConsumePercent.toFixed(1) + '%';
    if (overConsumeContractsCountElement) overConsumeContractsCountElement.textContent = contractsCount;
    if (totalOverConsumeValueElement) totalOverConsumeValueElement.textContent = formatCurrency(totalFinancialImpact);
}

// Performance Analysis Chart Variables
let performanceChart = null;

// Calculate contract performance metrics
function calculateContractPerformance(contract) {
    const startDate = new Date(contract.startDate);
    const endDate = new Date(contract.endDate);
    const currentDate = new Date();
    
    // Calculate time completion percentage
    const totalDuration = endDate - startDate;
    const elapsedTime = currentDate - startDate;
    const timeCompletionPercent = Math.min(Math.max((elapsedTime / totalDuration) * 100, 0), 100);
    
    // Calculate value optimization percentage
    let valueOptimizationPercent = 0;
    if (contract.savings) {
        // For regular contracts with savings
        valueOptimizationPercent = (contract.savings / contract.originalValue) * 100;
    } else if (contract.optimizedValue && contract.originalValue) {
        // Alternative calculation
        valueOptimizationPercent = ((contract.originalValue - contract.optimizedValue) / contract.originalValue) * 100;
    } else {
        // Random value for demonstration (in real scenario, this would be actual data)
        valueOptimizationPercent = Math.random() * 30 + 10; // 10-40%
    }
    
    return {
        timePercent: Math.round(timeCompletionPercent),
        valuePercent: Math.round(Math.max(valueOptimizationPercent, 0))
    };
}

// Get contract color based on performance quadrant and time completion
function getContractColor(timePercent, valuePercent) {
    // Special colors for contracts exceeding 80% time completion (Critical Zone)
    if (timePercent > 80) {
        if (valuePercent >= 20) {
            return '#FF4500'; // Bright Orange-Red for high value but delayed (Critical)
        } else {
            return '#DC143C'; // Crimson for low value and delayed (Urgent)
        }
    }
    
    // High contrast color scheme for contracts under 80% time completion
    if (valuePercent >= 20 && timePercent <= 80) {
        return '#006400'; // Dark Green for high value, on time (Excellent)
    } else if (valuePercent < 20 && timePercent <= 80) {
        return '#4169E1'; // Royal Blue for low value, on time (Average)
    } else {
        return '#9932CC'; // Dark Orchid for edge cases
    }
}

// Calculate dot size based on contract value
function getContractDotSize(contractValue) {
    // Normalize contract value to a size between 6 and 25 pixels
    const minValue = 100000;  // Minimum contract value
    const maxValue = 5000000; // Maximum contract value
    const minSize = 6;        // Minimum dot size
    const maxSize = 25;       // Maximum dot size
    
    const normalizedValue = Math.min(Math.max(contractValue, minValue), maxValue);
    const size = minSize + ((normalizedValue - minValue) / (maxValue - minValue)) * (maxSize - minSize);
    
    return Math.round(size);
}

// Setup Performance Analysis Chart
function setupPerformanceAnalysisChart() {
    const ctx = document.getElementById('performanceAnalysisChart');
    if (!ctx) return;
    
    const chartData = preparePerformanceChartData();
    
    performanceChart = new Chart(ctx, {
        type: 'scatter',
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: false
                },
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#1e3a5f',
                    borderWidth: 1,
                    cornerRadius: 8,
                    callbacks: {
                        title: function(context) {
                            const point = context[0];
                            const contractIndex = point.dataIndex;
                            
                            // Get filtered data to match correct contract
                            const assetFilter = document.getElementById('chartAssetFilter')?.value || '';
                            const categoryFilter = document.getElementById('chartCategoryFilter')?.value || '';
                            
                            let filteredData = contractsData;
                            if (assetFilter) {
                                filteredData = filteredData.filter(contract => contract.asset === assetFilter);
                            }
                            if (categoryFilter) {
                                filteredData = filteredData.filter(contract => contract.category === categoryFilter);
                            }
                            
                            const contract = filteredData[contractIndex];
                            return contract ? contract.name : 'Contract';
                        },
                        label: function(context) {
                            const point = context;
                            const contractIndex = point.dataIndex;
                            
                            // Get filtered data to match correct contract
                            const assetFilter = document.getElementById('chartAssetFilter')?.value || '';
                            const categoryFilter = document.getElementById('chartCategoryFilter')?.value || '';
                            
                            let filteredData = contractsData;
                            if (assetFilter) {
                                filteredData = filteredData.filter(contract => contract.asset === assetFilter);
                            }
                            if (categoryFilter) {
                                filteredData = filteredData.filter(contract => contract.category === categoryFilter);
                            }
                            
                            const contract = filteredData[contractIndex];
                            if (!contract) return '';
                            
                            const releasedPercent = ((contract.releasedAmount / contract.commitmentValue) * 100).toFixed(1);
                            
                            return [
                                `Asset: ${contract.asset}`,
                                `Category: ${contract.category}`,
                                `Contract Value: ${formatCurrency(contract.originalValue)}`,
                                `Commitment Value: ${formatCurrency(contract.commitmentValue)}`,
                                `Released Amount: ${formatCurrency(contract.releasedAmount)} (${releasedPercent}%)`,
                                `Remaining: ${formatCurrency(contract.commitmentValue - contract.releasedAmount)}`,
                                `Time Completion: ${point.parsed.x}%`,
                                `Value Optimization: ${point.parsed.y}%`,
                                `Status: ${contract.status}`,
                                `Savings: ${formatCurrency(contract.savings || 0)}`
                            ];
                        }
                    }
                }
            },
            scales: {
                x: {
                    type: 'linear',
                    position: 'bottom',
                    min: 0,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Time Completion (%)',
                        font: {
                            size: 16,
                            weight: 'bold'
                        },
                        color: '#1a202c'
                    },
                    grid: {
                        color: '#cbd5e0',
                        drawBorder: true,
                        lineWidth: 1
                    },
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        },
                        color: '#2d3748',
                        font: {
                            weight: '600'
                        }
                    }
                },
                y: {
                    min: 0,
                    max: 50,
                    title: {
                        display: true,
                        text: 'Value Optimization (%)',
                        font: {
                            size: 16,
                            weight: 'bold'
                        },
                        color: '#1a202c'
                    },
                    grid: {
                        color: '#cbd5e0',
                        drawBorder: true,
                        lineWidth: 1
                    },
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        },
                        color: '#2d3748',
                        font: {
                            weight: '600'
                        }
                    }
                }
            },
            elements: {
                point: {
                    borderWidth: 3,
                    borderColor: '#ffffff'
                }
            }
        }
    });
}

// Prepare data for performance chart
function preparePerformanceChartData() {
    const assetFilter = document.getElementById('chartAssetFilter')?.value || '';
    const categoryFilter = document.getElementById('chartCategoryFilter')?.value || '';
    
    let filteredData = contractsData;
    
    if (assetFilter) {
        filteredData = filteredData.filter(contract => contract.asset === assetFilter);
    }
    if (categoryFilter) {
        filteredData = filteredData.filter(contract => contract.category === categoryFilter);
    }
    
    const scatterData = filteredData.map(contract => {
        const performance = calculateContractPerformance(contract);
        const dotSize = getContractDotSize(contract.originalValue);
        const color = getContractColor(performance.timePercent, performance.valuePercent);
        
        return {
            x: performance.timePercent,
            y: performance.valuePercent,
            backgroundColor: color,
            borderColor: '#ffffff',
            pointRadius: dotSize,
            pointHoverRadius: dotSize + 4,
            pointBorderWidth: 3,
            pointHoverBorderWidth: 4
        };
    });
    
    return {
        datasets: [{
            label: 'Contracts',
            data: scatterData,
            backgroundColor: scatterData.map(point => point.backgroundColor),
            borderColor: scatterData.map(point => point.borderColor),
            pointBackgroundColor: scatterData.map(point => point.backgroundColor),
            pointBorderColor: scatterData.map(point => point.borderColor),
            pointRadius: scatterData.map(point => point.pointRadius),
            pointHoverRadius: scatterData.map(point => point.pointHoverRadius),
            pointBorderWidth: scatterData.map(point => point.pointBorderWidth),
            pointHoverBorderWidth: scatterData.map(point => point.pointHoverBorderWidth)
        }]
    };
}

// Update performance chart based on filters
function updatePerformanceChart() {
    if (!performanceChart) return;
    
    const newData = preparePerformanceChartData();
    performanceChart.data = newData;
    performanceChart.update();
}

// Show yearly breakdown modal
function showYearlyBreakdownModal(year) {
    const yearData = yearlyBreakdownData[year];
    if (!yearData) return;
    
    // Create modal HTML
    const modalHTML = `
        <div id="yearlyBreakdownModal" class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${year} Detailed Breakdown</h2>
                    <button class="modal-close" onclick="closeYearlyBreakdownModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <!-- Summary Cards -->
                    <div class="breakdown-summary-cards">
                        <div class="summary-card-small">
                            <div class="summary-icon-small">
                                <i class="fas fa-dollar-sign"></i>
                            </div>
                            <div class="summary-content-small">
                                <h4>Cost Savings</h4>
                                <div class="summary-value-small">${formatCurrency(yearData.totalSavings)}</div>
                            </div>
                        </div>
                        <div class="summary-card-small">
                            <div class="summary-icon-small">
                                <i class="fas fa-shield-alt"></i>
                            </div>
                            <div class="summary-content-small">
                                <h4>Cost Avoidance</h4>
                                <div class="summary-value-small">${formatCurrency(yearData.totalAvoidance)}</div>
                            </div>
                        </div>
                        <div class="summary-card-small">
                            <div class="summary-icon-small">
                                <i class="fas fa-chart-line"></i>
                            </div>
                            <div class="summary-content-small">
                                <h4>Realized Savings</h4>
                                <div class="summary-value-small">${formatCurrency(yearData.totalRealized)}</div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Charts Section -->
                    <div class="modal-charts-section">
                        <div class="modal-chart-container">
                            <h3>Savings by Asset</h3>
                            <canvas id="modalAssetChart"></canvas>
                        </div>
                        <div class="modal-chart-container">
                            <h3>Savings by Category</h3>
                            <canvas id="modalCategoryChart"></canvas>
                        </div>
                    </div>
                    
                    <!-- Detailed Tables -->
                    <div class="modal-tables-section">
                        <div class="modal-table-container">
                            <h3>Asset Breakdown</h3>
                            <table class="modal-table">
                                <thead>
                                    <tr>
                                        <th>Asset</th>
                                        <th>Cost Savings</th>
                                        <th>Cost Avoidance</th>
                                        <th>Realized Savings</th>
                                        <th>Total Value</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${Object.entries(yearData.assets).map(([asset, data]) => `
                                        <tr>
                                            <td><strong>${asset}</strong></td>
                                            <td>${formatCurrency(data.savings)}</td>
                                            <td>${formatCurrency(data.avoidance)}</td>
                                            <td>${formatCurrency(data.realized)}</td>
                                            <td><strong>${formatCurrency(data.savings + data.avoidance + data.realized)}</strong></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                        
                        <div class="modal-table-container">
                            <h3>Category Breakdown</h3>
                            <table class="modal-table">
                                <thead>
                                    <tr>
                                        <th>Category</th>
                                        <th>Cost Savings</th>
                                        <th>Cost Avoidance</th>
                                        <th>Realized Savings</th>
                                        <th>Total Value</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${Object.entries(yearData.categories).map(([category, data]) => `
                                        <tr>
                                            <td><strong>${category}</strong></td>
                                            <td>${formatCurrency(data.savings)}</td>
                                            <td>${formatCurrency(data.avoidance)}</td>
                                            <td>${formatCurrency(data.realized || data.realizar || 0)}</td>
                                            <td><strong>${formatCurrency(data.savings + data.avoidance + (data.realized || data.realizar || 0))}</strong></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to DOM
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Setup modal charts
    setTimeout(() => {
        setupModalCharts(year, yearData);
    }, 100);
    
    // Add event listener for clicking outside modal
    document.getElementById('yearlyBreakdownModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeYearlyBreakdownModal();
        }
    });
}

function setupModalCharts(year, yearData) {
    // Asset Chart
    const assetCtx = document.getElementById('modalAssetChart').getContext('2d');
    const assetLabels = Object.keys(yearData.assets);
    const assetTotals = assetLabels.map(asset => {
        const data = yearData.assets[asset];
        return data.savings + data.avoidance + data.realized;
    });
    
    new Chart(assetCtx, {
        type: 'bar',
        data: {
            labels: assetLabels,
            datasets: [{
                label: 'Total Value',
                data: assetTotals,
                backgroundColor: '#1e3a5f',
                borderColor: '#1e3a5f',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    }
                }
            }
        }
    });
    
    // Category Chart
    const categoryCtx = document.getElementById('modalCategoryChart').getContext('2d');
    const categoryLabels = Object.keys(yearData.categories);
    const categoryTotals = categoryLabels.map(category => {
        const data = yearData.categories[category];
        return data.savings + data.avoidance + (data.realized || data.realizar || 0);
    });
    
    new Chart(categoryCtx, {
        type: 'doughnut',
        data: {
            labels: categoryLabels,
            datasets: [{
                data: categoryTotals,
                backgroundColor: [
                    '#1e3a5f', '#2c5282', '#4a5568', 
                    '#718096', '#a0aec0', '#cbd5e0'
                ],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: {
                            size: 10
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return context.label + ': ' + formatCurrency(context.parsed) + ' (' + percentage + '%)';
                        }
                    }
                }
            }
        }
    });
}

function closeYearlyBreakdownModal() {
    const modal = document.getElementById('yearlyBreakdownModal');
    if (modal) {
        modal.remove();
    }
}

// Responsive chart resize
window.addEventListener('resize', function() {
    if (savingsChart) savingsChart.resize();
    if (quarterlyChart) quarterlyChart.resize();
    if (yearlyBreakdownChart) yearlyBreakdownChart.resize();
    if (assetsChart) assetsChart.resize();
    if (performanceChart) performanceChart.resize();
    
    // Update chart options for mobile
    const isMobile = window.innerWidth <= 768;
    updateChartsForMobile(isMobile);
});

// Function to update charts for mobile devices
function updateChartsForMobile(isMobile) {
    const mobileOptions = {
        plugins: {
            legend: {
                position: isMobile ? 'bottom' : 'top',
                labels: {
                    font: {
                        size: isMobile ? 10 : 12
                    },
                    boxWidth: isMobile ? 15 : 20,
                    padding: isMobile ? 10 : 15
                }
            },
            tooltip: {
                titleFont: {
                    size: isMobile ? 12 : 14
                },
                bodyFont: {
                    size: isMobile ? 10 : 12
                },
                mode: 'nearest',
                intersect: false
            }
        },
        scales: {
            x: {
                ticks: {
                    font: {
                        size: isMobile ? 10 : 12
                    },
                    maxRotation: isMobile ? 45 : 0
                }
            },
            y: {
                ticks: {
                    font: {
                        size: isMobile ? 10 : 12
                    }
                }
            }
        }
    };
    
    // Apply mobile optimizations to existing charts
    if (isMobile) {
        [savingsChart, quarterlyChart, yearlyBreakdownChart, assetsChart, performanceChart].forEach(chart => {
            if (chart && chart.options) {
                Chart.helpers.merge(chart.options, mobileOptions);
                chart.update('none');
            }
        });
    }
}

// Initialize mobile optimizations on load
document.addEventListener('DOMContentLoaded', function() {
    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
        // Add mobile class to body for CSS targeting
        document.body.classList.add('mobile-device');
        
        // Set up touch-friendly interactions
        setupTouchInteractions();
    }
});

// Setup touch-friendly interactions
function setupTouchInteractions() {
    // Add touch events for better mobile experience
    const cards = document.querySelectorAll('.kpi-card, .summary-card');
    cards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        card.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
    
    // Improve table scrolling on mobile
    const tables = document.querySelectorAll('.table-container');
    tables.forEach(container => {
        container.style.webkitOverflowScrolling = 'touch';
    });
}
