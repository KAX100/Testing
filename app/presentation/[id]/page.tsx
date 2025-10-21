'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Presentation } from '@/types';
import PresentationViewer from '@/components/presentation/PresentationViewer';
import { Download, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function PresentationPage() {
  const params = useParams();
  const router = useRouter();
  const [presentation, setPresentation] = useState<Presentation | null>(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    loadPresentation();
  }, [params.id]);

  const loadPresentation = async () => {
    try {
      const response = await fetch(`/api/presentations/${params.id}`);
      const data = await response.json();

      if (data.success) {
        setPresentation(data.data);
      } else {
        toast.error('Presentation not found');
        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Failed to load presentation:', error);
      toast.error('Failed to load presentation');
      router.push('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const exportToPDF = async () => {
    if (!presentation) return;

    setExporting(true);
    toast.loading('Generating PDF...');

    try {
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [1920, 1080],
      });

      // This is a simplified version - in production, you'd render each card
      // and capture them individually
      const slides = presentation.cards;

      for (let i = 0; i < slides.length; i++) {
        if (i > 0) {
          pdf.addPage();
        }

        // Add slide content to PDF
        const card = slides[i];
        pdf.setFillColor(card.backgroundColor || '#6366f1');
        pdf.rect(0, 0, 1920, 1080, 'F');

        pdf.setTextColor(card.textColor || '#ffffff');
        pdf.setFontSize(48);

        // Simple text rendering - in production you'd render the actual card component
        const title = card.content.title || 'Slide ' + (i + 1);
        pdf.text(title, 960, 540, { align: 'center' });
      }

      pdf.save(`${presentation.title}.pdf`);
      toast.dismiss();
      toast.success('PDF downloaded!');
    } catch (error) {
      console.error('PDF export error:', error);
      toast.dismiss();
      toast.error('Failed to export PDF');
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-white text-xl">Loading presentation...</div>
      </div>
    );
  }

  if (!presentation) {
    return null;
  }

  return (
    <div className="relative">
      {/* Controls */}
      <div className="absolute top-4 left-4 right-4 z-50 flex justify-between items-center no-print">
        <button
          onClick={() => router.push('/dashboard')}
          className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg backdrop-blur-sm transition"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Dashboard</span>
        </button>

        <button
          onClick={exportToPDF}
          disabled={exporting}
          className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg backdrop-blur-sm transition disabled:opacity-50"
        >
          <Download className="w-5 h-5" />
          <span>{exporting ? 'Exporting...' : 'Export PDF'}</span>
        </button>
      </div>

      {/* Viewer */}
      <PresentationViewer cards={presentation.cards} />
    </div>
  );
}
