import { WindowControls } from "#components";
import WindowWrapper from "#hoc/WindowWrapper";
import { Download } from "lucide-react";
import { useState } from "react";
import { Document, Page, pdfjs } from 'react-pdf';

import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
).toString();

const Resume = () => {
    const [numPages, setNumPages] = useState(0);

    return (
        <>
            <div id="window-header">
                <WindowControls target={"resume"} />
                <h2>Marko_Demirovic_CV.pdf</h2>
                <a 
                href="/files/Marko_Demirovic_CV.pdf"
                download 
                className="cursor-pointer"
                title="Download resume"
                >
                    <Download className="icon" />
                </a>
            </div>
            <div className="resume-viewer">
                <Document
                    file="/files/Marko_Demirovic_CV.pdf"
                    onLoadSuccess={({ numPages: loadedPages }) => setNumPages(loadedPages)}
                >
                    {Array.from({ length: numPages }, (_, index) => (
                        <Page
                            key={`resume-page-${index + 1}`}
                            pageNumber={index + 1}
                            width={880}
                            renderTextLayer
                            renderAnnotationLayer
                        />
                    ))}
                </Document>
            </div>
        </>
    );
};

const ResumeWindow = WindowWrapper(Resume, 'resume');
export default ResumeWindow;
