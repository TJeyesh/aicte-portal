import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCw, Download } from 'lucide-react';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Configure worker
pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

const PdfViewer = ({ url }) => {
    const [numPages, setNumPages] = useState(null);
    const [pageNumber, setPageNumber] = useState(1);
    const [scale, setScale] = useState(1.0);
    const [rotation, setRotation] = useState(0);

    function onDocumentLoadSuccess({ numPages }) {
        setNumPages(numPages);
        setPageNumber(1);
    }

    const changePage = (offset) => {
        setPageNumber(prevPageNumber => {
            const newPage = prevPageNumber + offset;
            return Math.min(Math.max(1, newPage), numPages || 1);
        });
    }

    const zoom = (delta) => {
        setScale(prev => Math.min(Math.max(0.5, prev + delta), 2.5));
    }

    return (
        <div className="flex flex-col h-full bg-brand-surface rounded-xl overflow-hidden shadow-2xl border border-brand/20">
            {/* Toolbar */}
            <div className="flex items-center justify-between p-4 bg-brand-bg/90 border-b border-brand-surface backdrop-blur">
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => changePage(-1)}
                        disabled={pageNumber <= 1}
                        className="p-2 rounded-lg hover:bg-brand/20 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="text-white font-mono text-sm">
                        Page {pageNumber} of {numPages || '--'}
                    </span>
                    <button
                        onClick={() => changePage(1)}
                        disabled={pageNumber >= numPages}
                        className="p-2 rounded-lg hover:bg-brand/20 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex items-center gap-2">
                    <button onClick={() => zoom(-0.1)} className="p-2 rounded-lg hover:bg-brand/20 text-white transition-colors">
                        <ZoomOut className="w-5 h-5" />
                    </button>
                    <span className="text-white text-xs w-12 text-center">
                        {Math.round(scale * 100)}%
                    </span>
                    <button onClick={() => zoom(0.1)} className="p-2 rounded-lg hover:bg-brand/20 text-white transition-colors">
                        <ZoomIn className="w-5 h-5" />
                    </button>
                    <div className="w-px h-6 bg-brand-surface mx-2" />
                    <button onClick={() => setRotation((r) => r + 90)} className="p-2 rounded-lg hover:bg-brand/20 text-white transition-colors">
                        <RotateCw className="w-5 h-5" />
                    </button>
                    <a href={url} download className="p-2 rounded-lg hover:bg-brand/20 text-white transition-colors" target="_blank" rel="noreferrer">
                        <Download className="w-5 h-5" />
                    </a>
                </div>
            </div>

            {/* PDF Container */}
            <div className="flex-1 overflow-auto bg-brand-bg relative flex justify-center p-8">
                <Document
                    file={url}
                    onLoadSuccess={onDocumentLoadSuccess}
                    loading={
                        <div className="flex items-center justify-center h-full text-brand animate-pulse">
                            Loading PDF...
                        </div>
                    }
                    error={
                        <div className="flex flex-col items-center justify-center h-full text-red-400 gap-2">
                            <p>Failed to load PDF.</p>
                            <p className="text-xs text-gray-500">Please check the URL or your internet connection.</p>
                        </div>
                    }
                    className="shadow-2xl"
                >
                    <Page
                        pageNumber={pageNumber}
                        scale={scale}
                        rotate={rotation}
                        className="shadow-lg"
                        renderTextLayer={false}
                        renderAnnotationLayer={false} // Simplify for performance/styling for now
                    />
                </Document>
            </div>
        </div>
    );
};

export default PdfViewer;
