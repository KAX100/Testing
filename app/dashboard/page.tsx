'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserButton } from '@clerk/nextjs';
import { Presentation } from '@/types';
import { templates } from '@/lib/templates';
import { Sparkles, Plus, Trash2, Eye, Share2, Download } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const router = useRouter();
  const [presentations, setPresentations] = useState<Presentation[]>([]);
  const [credits, setCredits] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showNewModal, setShowNewModal] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [presResponse, creditsResponse] = await Promise.all([
        fetch('/api/presentations'),
        fetch('/api/credits'),
      ]);

      const presData = await presResponse.json();
      const creditsData = await creditsResponse.json();

      if (presData.success) {
        setPresentations(presData.data || []);
      }

      if (creditsData.success) {
        setCredits(creditsData.data?.credits || 0);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this presentation?')) return;

    try {
      const response = await fetch(`/api/presentations/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Presentation deleted');
        setPresentations(presentations.filter((p) => p.id !== id));
      } else {
        toast.error(data.error || 'Failed to delete');
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Failed to delete presentation');
    }
  };

  const handleShare = async (presentation: Presentation) => {
    if (!presentation.isPublic) {
      try {
        const response = await fetch(`/api/presentations/${presentation.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ is_public: true }),
        });

        const data = await response.json();

        if (data.success) {
          const shareUrl = `${window.location.origin}/share/${presentation.shareId}`;
          await navigator.clipboard.writeText(shareUrl);
          toast.success('Share link copied to clipboard!');
          loadData();
        } else {
          toast.error('Failed to enable sharing');
        }
      } catch (error) {
        toast.error('Failed to share presentation');
      }
    } else {
      const shareUrl = `${window.location.origin}/share/${presentation.shareId}`;
      await navigator.clipboard.writeText(shareUrl);
      toast.success('Share link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-12 h-12 text-indigo-600 animate-pulse mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Sparkles className="w-8 h-8 text-indigo-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-sm text-gray-600">{credits} credits remaining</p>
              </div>
            </div>
            <UserButton afterSignOutUrl="/" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Create New Button */}
        <div className="mb-8">
          <button
            onClick={() => setShowNewModal(true)}
            className="inline-flex items-center space-x-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            <Plus className="w-5 h-5" />
            <span>Create New Presentation</span>
          </button>
        </div>

        {/* Presentations Grid */}
        {presentations.length === 0 ? (
          <div className="text-center py-16">
            <Sparkles className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No presentations yet</h3>
            <p className="text-gray-600 mb-6">Create your first AI-powered presentation</p>
            <button
              onClick={() => setShowNewModal(true)}
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
            >
              Get Started
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {presentations.map((presentation) => (
              <div
                key={presentation.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 overflow-hidden presentation-card"
              >
                {/* Preview */}
                <div
                  className="h-40 flex items-center justify-center text-white p-4"
                  style={{
                    backgroundColor: presentation.cards[0]?.backgroundColor || '#6366f1',
                  }}
                >
                  <h3 className="text-2xl font-bold text-center line-clamp-2">
                    {presentation.title}
                  </h3>
                </div>

                {/* Info */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-gray-500">{formatDate(presentation.createdAt)}</span>
                    <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded">
                      {presentation.cards.length} slides
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => router.push(`/presentation/${presentation.id}`)}
                      className="flex-1 flex items-center justify-center space-x-1 bg-indigo-600 text-white px-3 py-2 rounded-lg hover:bg-indigo-700 transition text-sm"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View</span>
                    </button>
                    <button
                      onClick={() => handleShare(presentation)}
                      className="flex items-center justify-center bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 transition"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(presentation.id)}
                      className="flex items-center justify-center bg-red-100 text-red-700 px-3 py-2 rounded-lg hover:bg-red-200 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* New Presentation Modal */}
      {showNewModal && (
        <NewPresentationModal
          credits={credits}
          onClose={() => setShowNewModal(false)}
          onSuccess={() => {
            setShowNewModal(false);
            loadData();
          }}
        />
      )}
    </div>
  );
}

function NewPresentationModal({
  credits,
  onClose,
  onSuccess,
}: {
  credits: number;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const router = useRouter();
  const [topic, setTopic] = useState('');
  const [template, setTemplate] = useState('business-pitch');
  const [aiProvider, setAiProvider] = useState<'claude' | 'gpt4'>('claude');
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast.error('Please enter a topic');
      return;
    }

    if (credits <= 0) {
      toast.error('No credits remaining');
      return;
    }

    setGenerating(true);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, template, aiProvider }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Presentation generated!');
        router.push(`/presentation/${data.data.presentationId}`);
        onSuccess();
      } else {
        toast.error(data.error || 'Generation failed');
      }
    } catch (error) {
      console.error('Generation error:', error);
      toast.error('Failed to generate presentation');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-8">
        <h2 className="text-3xl font-bold mb-6">Create New Presentation</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              What's your topic?
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Revolutionary AI Product Launch"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Template</label>
            <select
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              {templates.map((t) => (
                <option key={t.id} value={t.type}>
                  {t.name} - {t.description}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">AI Provider</label>
            <div className="flex space-x-4">
              <button
                onClick={() => setAiProvider('claude')}
                className={`flex-1 py-3 px-4 rounded-lg border-2 transition ${
                  aiProvider === 'claude'
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                Claude (Anthropic)
              </button>
              <button
                onClick={() => setAiProvider('gpt4')}
                className={`flex-1 py-3 px-4 rounded-lg border-2 transition ${
                  aiProvider === 'gpt4'
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                GPT-4 (OpenAI)
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t">
            <p className="text-sm text-gray-600">
              {credits} credits remaining • 1 credit per generation
            </p>
            <div className="flex space-x-3">
              <button
                onClick={onClose}
                disabled={generating}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleGenerate}
                disabled={generating || credits <= 0}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 flex items-center space-x-2"
              >
                {generating ? (
                  <>
                    <Sparkles className="w-5 h-5 animate-pulse" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Generate</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
