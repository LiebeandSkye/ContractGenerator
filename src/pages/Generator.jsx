import { useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import ContractPDF from "../components/pdf/ContractPDF";
import InputField from "../components/form/InputField";
import TextAreaField from "../components/form/TextAreaField";
import Section from "../components/form/Section";

const Generator = () => {
    const [data, setData] = useState({
        clients: ["Richie's Online Market"],
        developers: ["Taing Daniel (Frontend)", "Kry Rithisak (Backend)"],
        project: "Richie's Online Market",
        price: 5000,
        
        overview: "The Developer agrees to design and develop a full-stack web application that allows customers to: browse and purchase grocery products online, order café items, book services (laundry and salon), choose pickup or delivery, and make secure online payments. The system will include an administrative dashboard for managing products, orders, and bookings.",
        
        scope: "Frontend (React + TailwindCSS): Homepage with categories and promotions, product listing and filtering, cart and checkout system, service booking interface (laundry & salon), mobile-responsive design.\n\nBackend (Node.js + Express): REST API for all data operations, authentication system, order processing logic, booking system with time slots, Stripe payment integration.\n\nDatabase (PostgreSQL): Product storage, user accounts, orders and order items, booking system.\n\nAdmin Dashboard: Add/edit/delete products, manage inventory, view and update orders, manage bookings and time slots.",
        
        deliverables: "Fully functional website (frontend + backend)\nAdmin dashboard\nDeployment setup (live website)\nSource code access\nBasic documentation (Guide Docs)",
        
        timeline: "Estimated completion: 4 months\nWeek 1: Setup & planning\nWeek 2: UI design\nWeek 3: Product system\nWeek 4: Payments & cart\nWeek 5: Booking system + testing",

        milestones: [
            { label: "Project kickoff and signed agreement", percent: 30 },
            { label: "Design approval and backend core system completion", percent: 30 },
            { label: "Full functionality completion (booking, Stripe, admin)", percent: 30 },
            { label: "Final deployment, testing, and 2 weeks support", percent: 10 },
        ],
        payment: {
            bankName: "ABA Bank",
            accountName: "Kry Rithisak",
            accountNumber: "123 456 789",
            currency: "USD",
        },
        policies: {
            revisions: "Includes up to 2 major revisions. Minor adjustments are allowed during development. Additional changes outside scope will be billed separately. The following are NOT included unless agreed separately: Mobile application, advanced AI features, complex logistics systems, third-party subscription systems.",
            support: "4 weeks of free support after delivery. Ongoing maintenance available at additional cost (3-6 Months for $400-$750).",
            latePayment: "Payments must be completed within 3 days of invoice issuance. A delay of more than 5 days may result in temporary suspension of work. A delay exceeding 10 days may result in contract termination. If payment is made in another currency, the conversion rate will be based on the rate at the time of transfer, and any discrepancies must be covered by the Client."
        }
    });

    const totalPercentage = data.milestones.reduce((acc, curr) => acc + (Number(curr.percent) || 0), 0);
    const isPercentageValid = totalPercentage === 100;

    const handleArrayChange = (field, index, value) => {
        const updated = [...data[field]];
        updated[index] = value;
        setData({ ...data, [field]: updated });
    };

    const addArrayItem = (field) => {
        setData({ ...data, [field]: [...data[field], ""] });
    };

    const removeArrayItem = (field, index) => {
        if (data[field].length > 1) {
            setData({ ...data, [field]: data[field].filter((_, i) => i !== index) });
        }
    };

    const updateMilestone = (index, field, value) => {
        const updated = [...data.milestones];
        updated[index][field] = value;
        setData({ ...data, milestones: updated });
    };

    const updatePolicy = (field, value) => {
        setData({ ...data, policies: { ...data.policies, [field]: value } });
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Contract Generator</h1>
                    <p className="mt-2 text-sm text-slate-500">Draft a legally-styled web development agreement in seconds.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column: Form */}
                    <div className="lg:col-span-8 space-y-6">
                        
                        <Section title="Parties & Project" description="Basic details of the agreement.">
                            <InputField label="Project Name" value={data.project} onChange={(e) => setData({ ...data, project: e.target.value })} />
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Client(s)</label>
                                    {data.clients.map((client, i) => (
                                        <div key={i} className="flex gap-2 mb-2">
                                            <input value={client} onChange={(e) => handleArrayChange("clients", i, e.target.value)} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder={`Client ${i + 1}`} />
                                            <button onClick={() => removeArrayItem("clients", i)} className="p-2 text-slate-400 hover:text-red-500">✕</button>
                                        </div>
                                    ))}
                                    <button onClick={() => addArrayItem("clients")} className="text-sm font-medium text-indigo-600 hover:text-indigo-700">+ Add Client</button>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Developer(s)</label>
                                    {data.developers.map((dev, i) => (
                                        <div key={i} className="flex gap-2 mb-2">
                                            <input value={dev} onChange={(e) => handleArrayChange("developers", i, e.target.value)} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder={`Developer ${i + 1}`} />
                                            <button onClick={() => removeArrayItem("developers", i)} className="p-2 text-slate-400 hover:text-red-500">✕</button>
                                        </div>
                                    ))}
                                    <button onClick={() => addArrayItem("developers")} className="text-sm font-medium text-indigo-600 hover:text-indigo-700">+ Add Developer</button>
                                </div>
                            </div>
                        </Section>

                        <Section title="Scope & Deliverables" description="What is being built and delivered.">
                            <TextAreaField label="Project Overview" value={data.overview} onChange={(e) => setData({ ...data, overview: e.target.value })} />
                            <TextAreaField label="Detailed Scope of Work" value={data.scope} onChange={(e) => setData({ ...data, scope: e.target.value })} />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <TextAreaField label="Deliverables" value={data.deliverables} onChange={(e) => setData({ ...data, deliverables: e.target.value })} />
                                <TextAreaField label="Timeline" value={data.timeline} onChange={(e) => setData({ ...data, timeline: e.target.value })} />
                            </div>
                        </Section>

                        <Section title="Compensation & Milestones">
                            <InputField label="Total Price ($)" type="number" value={data.price} onChange={(e) => setData({ ...data, price: Number(e.target.value) })} />
                            
                            <div className="mb-4 mt-4">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-medium text-slate-700">Total Allocated</span>
                                    <span className={`font-bold ${isPercentageValid ? 'text-emerald-600' : 'text-red-500'}`}>{totalPercentage}%</span>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-2">
                                    <div className={`h-2 rounded-full transition-all ${isPercentageValid ? 'bg-emerald-500' : totalPercentage > 100 ? 'bg-red-500' : 'bg-indigo-500'}`} style={{ width: `${Math.min(totalPercentage, 100)}%` }}></div>
                                </div>
                            </div>

                            {data.milestones.map((m, i) => (
                                <div key={i} className="flex gap-3 mb-3 items-center">
                                    <input placeholder="Phase Trigger" value={m.label} onChange={(e) => updateMilestone(i, "label", e.target.value)} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm" />
                                    <div className="relative">
                                        <input type="number" value={m.percent} onChange={(e) => updateMilestone(i, "percent", Number(e.target.value))} className="w-20 px-2 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-right pr-6 text-sm" />
                                        <span className="absolute right-2 top-2 text-slate-400 text-sm">%</span>
                                    </div>
                                    <button onClick={() => setData({ ...data, milestones: data.milestones.filter((_, idx) => idx !== i) })} className="p-2 text-slate-400 hover:text-red-500">✕</button>
                                </div>
                            ))}
                            <button onClick={() => setData({ ...data, milestones: [...data.milestones, { label: "", percent: 0 }] })} className="text-sm font-medium text-indigo-600 hover:text-indigo-700 mt-2">+ Add Milestone</button>
                        </Section>

                        <Section title="Payment Method">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <InputField label="Bank Name" value={data.payment.bankName} onChange={(e) => setData({ ...data, payment: { ...data.payment, bankName: e.target.value } })} />
                                <InputField label="Currency" value={data.payment.currency} onChange={(e) => setData({ ...data, payment: { ...data.payment, currency: e.target.value } })} />
                                <InputField label="Account Name" value={data.payment.accountName} onChange={(e) => setData({ ...data, payment: { ...data.payment, accountName: e.target.value } })} />
                                <InputField label="Account Number" value={data.payment.accountNumber} onChange={(e) => setData({ ...data, payment: { ...data.payment, accountNumber: e.target.value } })} />
                            </div>
                        </Section>

                        <Section title="Terms & Policies">
                            <TextAreaField label="Revision Policy & Limitations" value={data.policies.revisions} onChange={(e) => updatePolicy("revisions", e.target.value)} />
                            <TextAreaField label="Maintenance & Support" value={data.policies.support} onChange={(e) => updatePolicy("support", e.target.value)} />
                            <TextAreaField label="Late Payment Policy" value={data.policies.latePayment} onChange={(e) => updatePolicy("latePayment", e.target.value)} />
                        </Section>

                    </div>

                    {/* Right Column: Actions */}
                    <div className="lg:col-span-4">
                        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm sticky top-6">
                            <h3 className="text-lg font-semibold text-slate-800 mb-4">Export Document</h3>
                            
                            {!isPercentageValid ? (
                                <div className="p-4 bg-red-50 text-red-700 text-sm rounded-lg mb-4 border border-red-100">
                                    Milestones must equal exactly 100% to generate the PDF. Currently at {totalPercentage}%.
                                </div>
                            ) : null}

                            <PDFDownloadLink
                                document={<ContractPDF data={data} />}
                                fileName={`${data.project.replace(/\s+/g, "_")}_Contract.pdf`}
                                className={`block w-full text-center px-6 py-3 rounded-lg font-medium transition-all ${isPercentageValid ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-lg' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                                style={{ pointerEvents: isPercentageValid ? 'auto' : 'none' }}
                            >
                                {({ loading }) => (loading ? "Generating PDF..." : "Download Contract")}
                            </PDFDownloadLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Generator;