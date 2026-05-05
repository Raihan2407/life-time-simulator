import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Download, Image as ImageIcon, FileText } from 'lucide-react';
import React from 'react';

interface ExportMenuProps {
  elementId: string;
  filename: string;
}

export const ExportMenu: React.FC<ExportMenuProps> = ({ elementId = 'timeline-export-target', filename = 'export' }) => {
  const [isExporting, setIsExporting] = React.useState(false);

  const exportAsImage = async () => {
    const element = document.getElementById(elementId);
    if (!element) return;

    setIsExporting(true);
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      });
      const link = document.createElement('a');
      link.download = `${filename}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Export error:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const exportAsPDF = async () => {
    const element = document.getElementById(elementId);
    if (!element) return;

    setIsExporting(true);
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: canvas.width > canvas.height ? 'l' : 'p',
        unit: 'px',
        format: [canvas.width, canvas.height],
      });
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`${filename}.pdf`);
    } catch (err) {
      console.error('PDF export error:', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={exportAsImage}
        disabled={isExporting}
        className="flex items-center gap-2 px-5 py-3 text-xs font-black uppercase tracking-widest text-gray-700 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 active:scale-95 transition-all disabled:opacity-50 shadow-sm"
      >
        <ImageIcon size={14} />
        {isExporting ? 'Exporting...' : 'Save Image'}
      </button>
      <button
        onClick={exportAsPDF}
        disabled={isExporting}
        className="flex items-center gap-2 px-5 py-3 text-xs font-black uppercase tracking-widest text-gray-700 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 active:scale-95 transition-all disabled:opacity-50 shadow-sm"
      >
        <FileText size={14} />
        {isExporting ? 'Exporting...' : 'Save PDF'}
      </button>
    </div>
  );
};
