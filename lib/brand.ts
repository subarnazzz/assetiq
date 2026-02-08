import {
    TrendingDown,
    Percent,
    Zap,
    Building2,
    Briefcase,
    Construction,
    Hotel,
    FileSpreadsheet,
    FileText,
    Activity,
    Landmark,
    CreditCard,
    Building,
    HardHat,
    Layers,
    RotateCw,
    Target
} from 'lucide-react';

export const BRAND = {
    name: "AssetIQ",
    domain: "assetiq.cloud",
    tagline: "The AI Asset Manager for enterprise real estate.",
    description: "We automate the financial data work that takes human teams weeks to perform, allowing you to make real-time decisions.",
    establishmentYear: 2025,
    cta: {
        primary: "Request Access",
        secondary: "Join the Waitlist",
        successMessage: "Our team will get back to you shortly.",
    },
    fonts: {
        headings: "Playfair Display",
        body: "Playfair Display",
        links: "JetBrains Mono",
        ui: "JetBrains Mono",
    },
    links: {
        product: "#features",
        about: "#about",
        privacy: "/privacy",
        terms: "/terms",
    },
    stats: [
        {
            icon: TrendingDown,
            value: "60+ hrs",
            label: "Monthly manual data work",
            iconColor: "text-red-500",
            bgAlpha: "bg-red-500/5",
            borderAlpha: "border-red-500/10"
        },
        {
            icon: Percent,
            value: "10%",
            label: "NOI leakage from blind spots",
            iconColor: "text-amber-500",
            bgAlpha: "bg-amber-500/5",
            borderAlpha: "border-amber-500/10"
        },
        {
            icon: Zap,
            value: "3x",
            label: "ROI in the first month",
            iconColor: "text-emerald-500",
            bgAlpha: "bg-emerald-500/5",
            borderAlpha: "border-emerald-500/10"
        }
    ],
    faqs: [
        {
            question: "Do I need to replace Yardi, AppFolio, or Procore?",
            answer: "No. {name} is an overlay. We audit your existing systems; we don't replace them. Keep your ERP, your PMS, your accounting software. We just make the data inside them accurate and connected."
        },
        {
            question: "How much work is implementation?",
            answer: "Implementation is remarkably light. Since we ingest existing reports, there's no complex API setup or IT infrastructure change required. Most firms are up and running in less than 48 hours."
        },
        {
            question: "Is my data used to train AI models?",
            answer: "No. Your data is encrypted and partitioned. We use proprietary AI models, but they do not 'learn' from your sensitive financial data for use with other clients. Your privacy and security are our top priorities."
        },
        {
            question: "Can you handle non-standard documents?",
            answer: "Yes. Our AI is designed to read and interpret data from virtually any chaotic export or custom spreadsheet format, including scanned PDFs, complex Excel workbooks, and varying CSV structures."
        },
        {
            question: "What systems do you integrate with?",
            answer: "We support over 90+ systems including Yardi, AppFolio, QuickBooks, MRI, Procore, and even custom legacy software. If your system can export data, {name} can read it."
        },
        {
            question: "How is pricing structured?",
            answer: "Our pricing is transparent and scales with your portfolio size. We offer a simple monthly subscription model with no hidden implementation fees or per-user costs."
        }
    ],
    tabs: [
        {
            id: 'multifamily',
            label: 'Multifamily & SFR',
            icon: Building2,
            operator: 'THE OPERATOR',
            files: [
                { name: 'Rent_Roll_Q4.xlsx', icon: FileSpreadsheet },
                { name: 'Utility_Bills_2024.pdf', icon: FileText }
            ],
            buttonText: 'Run Sample Audit',
            auditTitle: 'UTILITY RECAPTURE AUDIT',
            tableHeaders: ['UNIT', 'BILL PAID', 'TENANT BILLED', 'STATUS'],
            tableData: [
                { unit: 'Unit 402', paid: '$150.00', billed: '$0.00', status: 'Leakage Detected', statusType: 'error' },
                { unit: 'Unit 718', paid: '$203.50', billed: '$0.00', status: 'Leakage Detected', statusType: 'error' },
                { unit: 'Unit 115', paid: '$89.00', billed: '$89.00', status: 'Billed Correctly', statusType: 'success' }
            ],
            footer: 'Potential $42k/yr NOI Recovery'
        },
        {
            id: 'commercial',
            label: 'Commercial & Office',
            icon: Briefcase,
            operator: 'THE LANDLORD',
            files: [
                { name: 'Tenant_Ledger.xlsx', icon: FileSpreadsheet },
                { name: 'CAM_Recon_2023.pdf', icon: FileText }
            ],
            buttonText: 'Run Reconciliation',
            auditTitle: 'CAM RECONCILIATION AUDIT',
            tableHeaders: ['TENANT', 'CAM CHARGED', 'ACTUAL EXP', 'STATUS'],
            tableData: [
                { tenant: 'Tech Solutions Inc.', paid: '$12,500', billed: '$13,200', status: 'Underbilled', statusType: 'warning' },
                { tenant: 'Creative Studio', paid: '$5,400', billed: '$5,100', status: 'Overbilled', statusType: 'error' },
                { tenant: 'Main St. Cafe', paid: '$2,800', billed: '$2,800', status: 'Verified', statusType: 'success' }
            ],
            footer: 'Audit complete for 12 commercial leases'
        },
        {
            id: 'development',
            label: 'Development',
            icon: Construction,
            operator: 'THE DEVELOPER',
            files: [
                { name: 'Loan_Statement_March.pdf', icon: FileText },
                { name: 'Tax_Bills_Q1.pdf', icon: FileText }
            ],
            buttonText: 'Update Debt Table',
            auditTitle: 'LIVING BIBLE (DEBT SCHEDULE)',
            tableHeaders: ['PROJECT', 'BALANCE', 'MATURITY', 'STATUS'],
            tableData: [
                { project: 'Two Oaks Project', balance: '$2.4M', maturity: 'Dec 2025', status: 'Maturing Soon', statusType: 'warning' },
                { project: 'Marina Heights', balance: '$1.8M', maturity: 'Jun 2027', status: 'Current', statusType: 'success' },
                { project: 'Parkview Dev', balance: '$3.1M', maturity: 'Mar 2025', status: 'Action Required', statusType: 'error' }
            ],
            footer: 'Debt schedule auto-updated from 3 loan statements'
        },
        {
            id: 'hospitality',
            label: 'Hospitality & STR',
            icon: Hotel,
            operator: 'THE PORTFOLIO MANAGER',
            files: [
                { name: 'PMS_Inquiry_Export.csv', icon: FileSpreadsheet },
                { name: 'Work_Orders_Export.csv', icon: FileSpreadsheet }
            ],
            buttonText: 'Update Tables',
            auditTitle: 'ACCOUNTABILITY BOARD',
            tableHeaders: ['EMPLOYEE', 'OPEN WDS', 'UNCAT. EXP', 'STATUS'],
            tableData: [
                { employee: 'Mike T.', open: '5 Open WDs', uncat: '$1,200 Uncat.', status: 'Red Flag', statusType: 'error' },
                { employee: 'Sarah K.', open: '0 Open WDs', uncat: '$0 Uncat.', status: 'Clean', statusType: 'success' },
                { employee: 'James R.', open: '2 Open WDs', uncat: '$340 Uncat.', status: 'Review', statusType: 'warning' }
            ],
            footer: 'Staff see their name on the board • Fix data before you ask'
        }
    ],
    howItWorksSteps: [
        {
            id: "ingest",
            icon: Layers,
            header: "NO COMPLEX INTEGRATIONS",
            title: "Ingest",
            description: "We simply ingest the chaotic exports (PDFs, Excel, CSVs) you are already generating. No APIs or IT lift required."
        },
        {
            id: "audit",
            icon: RotateCw,
            header: "CATCH WHAT HUMANS MISS",
            title: "Audit",
            description: "Our AI instantly stitches your data together and audits it for leakage and discrepancies that human analysts miss."
        },
        {
            id: "report",
            icon: Target,
            header: "REAL-TIME SOURCE OF TRUTH",
            title: "Report",
            description: "We automate your reporting pipelines, giving you a real-time view so you can make decisions immediately rather than waiting for next month's update."
        }
    ],
    integrations: {
        systemIcons: [
            { icon: Building2, id: 0, x: 0, y: -100 },
            { icon: FileSpreadsheet, id: 1, x: 86, y: -50 },
            { icon: CreditCard, id: 2, x: 86, y: 50 },
            { icon: Building, id: 3, x: 0, y: 100 },
            { icon: HardHat, id: 4, x: -86, y: 50 },
            { icon: Briefcase, id: 5, x: -86, y: -50 },
        ],
        tags: [
            "Yardi", "AppFolio", "QuickBooks", "Airbnb", "Guesty", "Chase", "Procore", "Excel", "PDF", "+100 more"
        ]
    }
};
