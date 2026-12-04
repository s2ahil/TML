
"use client";

import { useEffect, useRef, useState } from "react";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

export default function PdfViewer() {
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1);
  const [containerWidth, setContainerWidth] = useState(0);
  const [error, setError] = useState("");

  const [PdfDocument, setPdfDocument] = useState(null);
  const [PdfPage, setPdfPage] = useState(null);

  const containerRef = useRef(null);

  // PDF location
  const pdfUrl = "/resources/timetable.pdf";

  // Download API
  const downloadUrl = "/api/timetable/download";

  // Load PDF.js only in the browser
  useEffect(() => {
    let mounted = true;

    async function loadPdfLibrary() {
      try {
        const { Document, Page, pdfjs } = await import("react-pdf");

        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url
        ).toString();

        if (mounted) {
          setPdfDocument(() => Document);
          setPdfPage(() => Page);
        }
      } catch (err) {
        if (mounted) {
          setError("Failed to initialize PDF viewer: " + err.message);
        }
      }
    }

    loadPdfLibrary();

    return () => {
      mounted = false;
    };
  }, []);

  // Responsive container width
  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new ResizeObserver((entries) => {
      setContainerWidth(entries[0].contentRect.width);
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // PDF loaded successfully
  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setPageNumber(1);
    setError("");
  }

  // Responsive PDF width
  const pageWidth = Math.min(
    Math.max(containerWidth - 16, 280) * scale,
    1100
  );

  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b p-3 sm:p-4">

        <div>
          <h2 className="font-semibold text-gray-800">
            M.Tech Complete Timetable
          </h2>

          <p className="text-xs text-gray-500">
            PDF Document · {numPages || "..."} pages
          </p>
        </div>

        {/* Download PDF */}
        <a
          href={downloadUrl}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 3v12m0 0l4-4m-4 4l-4-4M4 17v3h16v-3"
            />
          </svg>

          Download PDF
        </a>
      </div>

      {/* PDF Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-gray-50 px-3 py-3">

        {/* Page Navigation */}
        <div className="flex items-center gap-2">

          <button
            disabled={pageNumber <= 1}
            onClick={() => setPageNumber((p) => p - 1)}
            className="rounded-md border bg-green-600 px-3 py-2 text-sm text-white disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-sm text-gray-600">
            {pageNumber} / {numPages || "--"}
          </span>

          <button
            disabled={!numPages || pageNumber >= numPages}
            onClick={() => setPageNumber((p) => p + 1)}
            className="rounded-md border bg-green-700 px-3 py-2 text-sm text-white disabled:opacity-40"
          >
            Next
          </button>

        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-2">

          <button
            onClick={() => setScale((s) => Math.max(0.7, s - 0.1))}
            disabled={scale <= 0.7}
            className="h-9 w-9 rounded-md border bg-white text-lg disabled:opacity-40"
            aria-label="Zoom out"
          >
            −
          </button>

          <span className="min-w-12 text-center text-sm text-gray-600">
            {Math.round(scale * 100)}%
          </span>

          <button
            onClick={() => setScale((s) => Math.min(1.5, s + 0.1))}
            disabled={scale >= 1.5}
            className="h-9 w-9 rounded-md border bg-white text-lg disabled:opacity-40"
            aria-label="Zoom in"
          >
            +
          </button>

        </div>
      </div>

      {/* PDF Preview */}
      <div
        ref={containerRef}
        className="flex min-h-[450px] justify-center overflow-auto bg-gray-100 p-2 sm:p-5"
      >

        {error ? (

          <div className="m-auto text-center">
            <p className="mb-3 text-red-600">
              Unable to load PDF: {error}
            </p>

            <a
              href={pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline"
            >
              Open original PDF
            </a>
          </div>

        ) : PdfDocument && PdfPage ? (

          <PdfDocument
            file={pdfUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={(err) => setError(err.message)}
            loading={
              <p className="p-10 text-gray-500">
                Loading timetable...
              </p>
            }
            error={
              <p className="p-10 text-red-500">
                Unable to load PDF.
              </p>
            }
          >

            {containerWidth > 0 && (
              <PdfPage
                pageNumber={pageNumber}
                width={pageWidth}
                renderTextLayer={true}
                renderAnnotationLayer={true}
                className="shadow-lg"
              />
            )}

          </PdfDocument>

        ) : (

          <p className="p-10 text-gray-500">
            Initializing PDF viewer...
          </p>

        )}

      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t p-3">

        <span className="text-xs text-gray-500">
          TML · Academic Resources
        </span>

        <a
          href={pdfUrl}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          Open original PDF ↗
        </a>

      </div>

    </div>
  );
}
