'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Presentation } from '@/types';
import PresentationViewer from '@/components/presentation/PresentationViewer';

export default function SharePage() {
  const params = useParams();
  const [presentation, setPresentation] = useState<Presentation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    loadPresentation();
  }, [params.shareId]);

  const loadPresentation = async () => {
    try {
      const response = await fetch(`/api/share/${params.shareId}`);
      const data = await response.json();

      if (data.success) {
        setPresentation(data.data);
      } else {
        setError(true);
      }
    } catch (error) {
      console.error('Failed to load presentation:', error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-white text-xl">Loading presentation...</div>
      </div>
    );
  }

  if (error || !presentation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 to-purple-900">
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Presentation Not Found</h1>
          <p className="text-xl opacity-80 mb-8">
            This presentation may be private or doesn't exist.
          </p>
          <a
            href="/"
            className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="absolute top-4 left-4 z-50 text-white bg-black/30 backdrop-blur-sm px-4 py-2 rounded-lg no-print">
        <h2 className="font-semibold">{presentation.title}</h2>
      </div>
      <PresentationViewer cards={presentation.cards} isFullscreen />
    </div>
  );
}
