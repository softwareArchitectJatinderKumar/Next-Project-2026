// import lpu_logo from "../../../../../public/images/logos/lpu_logo.png";
import lpu_logo from "../../../../../../public/images/logos/lpu_logo.png";
import { Button } from "@mui/material";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

interface ReceiptProps {
    data: {
        serialNo: string;
        financialYear: string;
        receiptNo: string;
        referenceNo: string;
        dated: string;
        yearTerm: string;
        receiptType: string;
        totalAmount: number;
        studentIDType: string;
        regdNo: string;
        studentName: string;
        guardianName: string;
        receivedFrom: string;
        feeAccountCode: string;
        facultyName: string;
        programName: string;
        amountInWords: string;
        facultyId: string;
        paymentDetails: {
            mode: string;
            number: string;
            dated: string;
            drawnOn: string;
            payableAt: string;
        };
    };
}

export default function PrintableReceipt({ data }: ReceiptProps) {

    const downloadPDF = () => {
        const input = document.getElementById("receipt-container");
        if (input) {
            html2canvas(input, { scale: 2 }).then((canvas) => {
                const imgData = canvas.toDataURL("image/png");
                const pdf = new jsPDF("p", "mm", "a4");
                const imgWidth = 190; // Adjusted to fit A4
                const imgHeight = (canvas.height * imgWidth) / canvas.width;

                pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
                pdf.save(`Receipt_${data.receiptNo}.pdf`);
            });
        }
    };

    return (
        <div>
            <div
                id="receipt-container"
                style={{
                    backgroundColor: "white",
                    padding: "2rem",
                    border: "1px solid black",
                    boxShadow: "none",
                    color: "#000",
                    maxWidth: "none",
                    margin: "0 auto",
                    fontSize: "0.875rem",
                    borderRadius: "8px"
                }}
            >
                {/* Header */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        borderBottom: "1px solid black",
                        paddingBottom: "8px",
                        marginBottom: "16px"
                    }}
                >
                    {/* Logo Section */}
                    <div style={{ display: "inline-block" }}>
                        <img
                            src={lpu_logo.src}
                            alt="LPU Logo"
                            style={{ height: "124px", objectFit: "contain" }}
                        />
                    </div>

                    {/* Receipt Info Section */}
                    <div style={{ display: "flex", flexDirection: "column" }}>
                        <p>
                            <span style={{ fontWeight: "bold" }}>Receipt No: </span>
                            <span style={{ borderBottom: "1px solid black", padding: "0 4px" }}>{data.referenceNo}</span>
                        </p>
                        <p style={{ display: "inline", marginTop: "20px", marginLeft: "100px" }}>
                            Lovely Faculty of Technology and Sciences
                        </p>
                    </div>

                    {/* Date Section */}
                    <div style={{ display: "inline-block" }}>
                        <p>
                            <span style={{ fontWeight: "bold" }}>Dated: </span>
                            <span style={{ borderBottom: "1px solid black" }}>{data.dated}</span>
                        </p>
                        <p style={{ display: "inline-block" }}>
                            <span style={{ fontWeight: "bold", marginLeft: "10px" }}>{data.studentIDType} </span>
                            <span style={{ borderBottom: "1px solid black" }}>{data.regdNo}</span>
                        </p>
                    </div>
                </div>

                {/* Main Content */}
                <div
                    style={{
                        gap: "8px 50px",
                        textAlign: "justify",
                        paddingBottom: "8px",
                        marginBottom: "10px"
                    }}
                >
                    <p style={{ display: "flex", justifyContent: "stretch" }}>
                        <span>
                            <span style={{ fontWeight: "bold", margin: "0 10px" }}>Received with thanks from Mr./Ms.: </span>
                            <span style={{ borderBottom: "1px solid black", padding: "0 4px" }}>{data.studentName}</span>
                        </span>
                        <span>
                            <span style={{ fontWeight: "bold", margin: "0 110px" }}>S/O, D/O: </span>
                            <span style={{ borderBottom: "1px solid black", padding: "0 4px" }}>{data.guardianName}</span>
                        </span>
                    </p>
                    <p style={{ display: "flex", justifyContent: "stretch" }}>
                        <span>
                            <span style={{ fontWeight: "bold", margin: "0 10px" }}>On accounts of: </span>
                            <span style={{ borderBottom: "1px solid black", padding: "0 4px" }}>{data.feeAccountCode}</span>
                        </span>
                        <span>
                            <span style={{ fontWeight: "bold", margin: "0 65px" }}>Year/Term: </span>
                            <span style={{ borderBottom: "1px solid black", padding: "0 4px" }}>{data.yearTerm}</span>
                        </span>
                    </p>
                </div>

                {/* Amount Section */}
                <div
                    style={{
                        marginTop: "1rem",
                        fontSize: "1.125rem",
                        fontWeight: "700",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "stretch",
                        backgroundColor: "#f3f4f6",
                        borderRadius: "8px",
                        padding: "0.5rem"
                    }}
                >
                    <span style={{ border: "1px solid black", padding: "0.5rem 1rem" }}>Rs. {data.totalAmount}</span>
                    <span style={{ textAlign: "center" }}>Rs. In Words: <span style={{ padding: "0 8px" }}>{data.amountInWords}</span></span>
                </div>

                {/* Notes */}
                <div
                    style={{
                        marginTop: "1rem",
                        fontSize: "0.875rem",
                        textAlign: "justify",
                        borderTop: "1px solid black",
                        paddingTop: "0.5rem",
                        lineHeight: "1.5"
                    }}
                >
                    <p style={{ fontWeight: "600", fontSize: "1rem" }}>Note:</p>
                    <ol style={{ paddingLeft: "1rem", marginTop: "0.5rem" }}>
                        <li>This is merely an acknowledgment receipt and must not be taken as a token of acceptance or confirmation of registration, admission, upgradation, or any similar process for any programme/course or facility.</li>
                        <li>Validity of this receipt is subject to the encashment of pay order/demand draft or any other instrument (if permitted) submitted for payment purposes on any account.</li>
                        <li>This receipt is subject to the terms and conditions.</li>
                        <li>The student/payee is fully responsible for the genuineness of the instrument submitted for payment. In case of any misuse, misinterpretation, or illegality, he/she will be responsible for legal consequences at his/her own risk and cost.</li>
                        <li>Faculty/School/Institute/Center/Programme/Facility etc., by whatever name it may be called, to be allotted can be different from what is mentioned herein and are subject to change from time to time.</li>
                        <li>Disputes, if any, shall be subject to the jurisdiction of the courts of Kapurthala (Punjab) only.</li>
                    </ol>
                </div>

                {/* Footer */}
                <div
                    style={{
                        marginTop: "1rem",
                        fontSize: "0.75rem",
                        borderTop: "1px solid black",
                        paddingTop: "0.5rem"
                    }}
                >
                    <p>LIT Campus, Jalandhar-Delhi, G.T. Road, Phagwara, Punjab (144411)</p>
                </div>
            </div>

            {/* PDF Download Button */}
            <div style={{ textAlign: "center", marginTop: "1rem" }}>
                <Button
                    variant="contained"
                    color="success"
                    onClick={downloadPDF}
                    style={{
                        backgroundColor: "#28a745",
                        color: "white",
                        borderRadius: "8px",
                        padding: "0.5rem 1rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontSize: "1rem"
                    }}
                >
                    <PictureAsPdfIcon style={{ fontSize: "1.25rem" }} /> Download in PDF
                </Button>
            </div>
        </div>

    );
}
