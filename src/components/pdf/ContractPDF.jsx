import { Document, Page, Text, View } from "@react-pdf/renderer";
import { styles } from "./PDFStyles";

const ContractPDF = ({ data }) => {
    const today = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    // Helper to render text with line breaks as proper paragraphs
    const renderParagraphs = (text) => {
        return text.split('\n').map((line, index) => (
            line.trim() !== "" ? <Text key={index} style={styles.text}>{line}</Text> : null
        ));
    };

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                <View style={styles.header}>
                    <Text style={styles.title}>Web Development Agreement</Text>
                    <Text style={styles.subtitle}>Effective Date: {today}</Text>
                </View>

                {/* 1. Parties */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>1. The Parties</Text>
                    <Text style={styles.text}>This Agreement is entered into by and between:</Text>
                    <View style={styles.list}>
                        <Text style={styles.bold}>Client(s):</Text>
                        {data.clients.filter(Boolean).map((c, i) => <Text key={i} style={styles.listItem}>• {c}</Text>)}
                    </View>
                    <View style={styles.list}>
                        <Text style={styles.bold}>Developer(s):</Text>
                        {data.developers.filter(Boolean).map((d, i) => <Text key={i} style={styles.listItem}>• {d}</Text>)}
                    </View>
                </View>

                {/* 2. Project Overview & Scope */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>2. Project Overview & Scope of Work</Text>
                    <Text style={[styles.text, styles.bold]}>Project Name: {data.project}</Text>
                    {renderParagraphs(data.overview)}
                    <Text style={[styles.text, styles.bold, { marginTop: 10 }]}>Technical Scope:</Text>
                    {renderParagraphs(data.scope)}
                </View>

                {/* 3. Deliverables & Timeline */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>3. Deliverables & Timeline</Text>
                    <Text style={[styles.text, styles.bold]}>Deliverables:</Text>
                    {renderParagraphs(data.deliverables)}
                    <Text style={[styles.text, styles.bold, { marginTop: 10 }]}>Timeline:</Text>
                    {renderParagraphs(data.timeline)}
                </View>

                {/* 4. Compensation */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>4. Payment Terms & Milestones</Text>
                    <Text style={styles.text}>
                        Total Project Cost: <Text style={styles.bold}>${data.price.toLocaleString()} {data.payment.currency}</Text>. 
                        Payments are non-refundable once the corresponding phase has begun.
                    </Text>

                    <View style={styles.table}>
                        <View style={[styles.tableRow, styles.tableHeader]}>
                            <View style={styles.tableCol}><Text style={styles.tableCell}>Milestone Trigger</Text></View>
                            <View style={styles.tableCol}><Text style={styles.tableCell}>Percentage</Text></View>
                            <View style={styles.tableCol}><Text style={styles.tableCell}>Amount Due</Text></View>
                        </View>
                        {data.milestones.map((m, i) => (
                            <View key={i} style={styles.tableRow}>
                                <View style={styles.tableCol}>
                                    <Text style={styles.tableCell}>{m.label}</Text>
                                </View>
                                <View style={styles.tableCol}>
                                    <Text style={styles.tableCell}>{m.percent}%</Text>
                                </View>
                                <View style={styles.tableCol}>
                                    <Text style={styles.tableCell}>
                                        ${(data.price * (m.percent / 100)).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>

                {/* 5. Payment Method & Late Fees */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>5. Payment Method & Policies</Text>
                    <Text style={styles.text}>All payments must be made via bank transfer using the details below. Payment confirmation (screenshot/receipt) must be provided within 24 hours of transfer. Work on each phase will only begin after payment confirmation.</Text>
                    <View style={styles.list}>
                        <Text style={styles.listItem}>• <Text style={styles.bold}>Bank Name:</Text> {data.payment.bankName}</Text>
                        <Text style={styles.listItem}>• <Text style={styles.bold}>Account Name:</Text> {data.payment.accountName}</Text>
                        <Text style={styles.listItem}>• <Text style={styles.bold}>Account Number:</Text> {data.payment.accountNumber}</Text>
                    </View>
                    <Text style={[styles.text, styles.bold, { marginTop: 5 }]}>Late Payments & Currency:</Text>
                    {renderParagraphs(data.policies.latePayment)}
                </View>

                {/* 6. Legal Terms */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>6. Revisions, Support & Ownership</Text>
                    <Text style={styles.text}><Text style={styles.bold}>Revisions:</Text> {data.policies.revisions}</Text>
                    <Text style={styles.text}><Text style={styles.bold}>Support:</Text> {data.policies.support}</Text>
                    <Text style={styles.text}><Text style={styles.bold}>Client Responsibilities:</Text> The Client agrees to provide necessary product data, images, and timely feedback to ensure project milestones are met.</Text>
                    <Text style={styles.text}><Text style={styles.bold}>Ownership & Termination:</Text> Full ownership of the final product is transferred upon full payment. The Developer may reuse non-sensitive code components. If terminated, completed work will be billed, and deposits remain non-refundable.</Text>
                </View>

                {/* Signatures */}
                <View style={styles.signatureSection}>
                    <View style={styles.signatureBlock}>
                        <Text style={styles.text}>For the Client:</Text>
                        <View style={styles.signatureLine}>
                            <Text style={styles.signatureText}>Authorized Signature & Date</Text>
                        </View>
                    </View>
                    <View style={styles.signatureBlock}>
                        <Text style={styles.text}>For the Developer(s):</Text>
                        <View style={styles.signatureLine}>
                            <Text style={styles.signatureText}>Authorized Signature & Date</Text>
                        </View>
                    </View>
                </View>

            </Page>
        </Document>
    );
};

export default ContractPDF;