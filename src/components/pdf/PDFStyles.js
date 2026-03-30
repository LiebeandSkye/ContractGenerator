import { StyleSheet } from "@react-pdf/renderer";

export const styles = StyleSheet.create({
    page: {
        padding: 50,
        fontFamily: "Times-Roman",
        fontSize: 11,
        color: "#1a1a1a",
        lineHeight: 1.6,
    },
    header: {
        marginBottom: 30,
        borderBottom: "1 solid #e5e5e5",
        paddingBottom: 15,
        textAlign: "center",
    },
    title: {
        fontFamily: "Times-Bold",
        fontSize: 20,
        letterSpacing: 1,
        textTransform: "uppercase",
    },
    subtitle: {
        fontSize: 10,
        color: "#666",
        marginTop: 5,
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontFamily: "Times-Bold",
        fontSize: 12,
        marginBottom: 8,
        textTransform: "uppercase",
        borderBottom: "1 solid #000",
        paddingBottom: 2,
    },
    text: {
        marginBottom: 8,
        textAlign: "justify",
    },
    bold: {
        fontFamily: "Times-Bold",
    },
    list: {
        marginLeft: 15,
        marginBottom: 10,
    },
    listItem: {
        marginBottom: 4,
    },
    table: {
        display: "table",
        width: "100%",
        borderStyle: "solid",
        borderWidth: 1,
        borderColor: "#bfbfbf",
        borderRightWidth: 0,
        borderBottomWidth: 0,
        marginTop: 10,
        marginBottom: 10,
    },
    tableRow: {
        margin: "auto",
        flexDirection: "row",
    },
    tableHeader: {
        backgroundColor: "#f3f4f6",
        fontFamily: "Times-Bold",
    },
    tableCol: {
        width: "33.33%",
        borderStyle: "solid",
        borderWidth: 1,
        borderColor: "#bfbfbf",
        borderLeftWidth: 0,
        borderTopWidth: 0,
    },
    tableCell: {
        margin: 8,
        fontSize: 10,
    },
    signatureSection: {
        marginTop: 50,
        flexDirection: "row",
        justifyContent: "space-between",
    },
    signatureBlock: {
        width: "40%",
    },
    signatureLine: {
        borderTop: "1 solid #000",
        marginTop: 40,
        paddingTop: 5,
    },
    signatureText: {
        fontSize: 10,
        fontFamily: "Times-Bold",
    },
});