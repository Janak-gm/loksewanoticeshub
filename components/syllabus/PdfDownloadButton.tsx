interface PdfDownloadButtonProps {
  url: string
  filename: string
  fileSize?: number
}

export function PdfDownloadButton({ url, filename, fileSize }: PdfDownloadButtonProps) {
  return (
    <a
      href={url}
      className="btn btn-primary btn-sm"
      style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
      download={filename}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: 14, height: 14 }}
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
      Download PDF{fileSize ? ` (${Math.round(fileSize / 1024)} KB)` : ''}
    </a>
  )
}
