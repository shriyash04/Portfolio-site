import React, { useState, useEffect } from 'react';
import { adminApi } from '../../services/adminApi';
import { ConfirmModal } from '../components/ConfirmModal';
import { Plus, Trash2, Copy, Check, ExternalLink, Image as ImageIcon, X } from 'lucide-react';

interface MediaTabProps {
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export const MediaTab: React.FC<MediaTabProps> = ({ onNotify }) => {
  const [media, setMedia] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newCategory, setNewCategory] = useState('Projects');
  const [newDimensions, setNewDimensions] = useState('1920x1080');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchMedia = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getMedia();
      setMedia(res.media);
    } catch (err: any) {
      onNotify('error', err.message || 'Failed to load media');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleCopyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    onNotify('success', 'Image URL copied to clipboard');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newUrl.trim()) {
      onNotify('error', 'Title and URL are required');
      return;
    }

    try {
      await adminApi.createMedia({
        title: newTitle.trim(),
        url: newUrl.trim(),
        category: newCategory,
        dimensions: newDimensions,
      });
      onNotify('success', 'Media asset added');
      setIsAddModalOpen(false);
      setNewTitle('');
      setNewUrl('');
      fetchMedia();
    } catch (err: any) {
      onNotify('error', err.message || 'Failed to register media asset');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deleteMedia(deleteId);
      onNotify('success', 'Media asset removed');
      setDeleteId(null);
      fetchMedia();
    } catch (err: any) {
      onNotify('error', err.message || 'Failed to delete media asset');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <h1 className="font-display text-2xl font-bold text-white tracking-tight">
            Media & Asset Management
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Manage high-resolution photography, project banners, and tactile fabric textures.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 bg-white text-black font-semibold text-xs rounded-md hover:bg-neutral-200 transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Media Asset</span>
        </button>
      </div>

      {/* Media Grid */}
      {loading ? (
        <div className="py-12 text-center text-xs text-neutral-400">Loading media library...</div>
      ) : media.length === 0 ? (
        <div className="p-12 text-center bg-[#12141A] rounded-xl border border-white/10 text-xs text-neutral-400">
          No media assets registered yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {media.map((asset) => (
            <div
              key={asset.id}
              className="bg-[#12141A] border border-white/10 hover:border-white/20 rounded-xl overflow-hidden transition-all flex flex-col justify-between group"
            >
              <div className="aspect-[16/9] w-full bg-black/40 overflow-hidden relative">
                <img
                  src={asset.url}
                  alt={asset.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-2 left-2 text-[10px] font-mono px-2 py-0.5 rounded bg-black/70 text-neutral-300 backdrop-blur-md">
                  {asset.category}
                </span>
              </div>

              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-semibold text-white text-sm tracking-tight">{asset.title}</h4>
                  <div className="flex items-center gap-2 text-[10px] text-neutral-500 font-mono mt-1">
                    <span>{asset.dimensions || '1920x1080'}</span>
                    <span>·</span>
                    <span>{new Date(asset.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/[0.05] flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleCopyUrl(asset.id, asset.url)}
                    className="px-2.5 py-1 bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white rounded text-[11px] font-mono transition-colors flex items-center gap-1.5"
                  >
                    {copiedId === asset.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setDeleteId(asset.id)}
                    className="p-1.5 text-neutral-500 hover:text-red-400 transition-colors"
                    title="Delete media"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Media Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="bg-[#14171E] border border-white/10 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-display text-base font-bold text-white tracking-tight">
                Add Media Asset
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddMedia} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-neutral-300 font-medium">Asset Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Atelier Living Room Blueprints"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2 bg-[#181B22] border border-white/10 rounded text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-neutral-300 font-medium">Image URL or Local Asset Path *</label>
                <input
                  type="text"
                  required
                  placeholder="/src/assets/images/... or https://..."
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full p-2 bg-[#181B22] border border-white/10 rounded text-white font-mono text-[11px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-neutral-300 font-medium">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full p-2 bg-[#181B22] border border-white/10 rounded text-white"
                  >
                    <option value="Projects">Projects</option>
                    <option value="Studio">Studio</option>
                    <option value="Textures">Textures</option>
                    <option value="Branding">Branding</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-neutral-300 font-medium">Dimensions</label>
                  <input
                    type="text"
                    value={newDimensions}
                    onChange={(e) => setNewDimensions(e.target.value)}
                    className="w-full p-2 bg-[#181B22] border border-white/10 rounded text-white font-mono"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-neutral-300 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-white text-black font-semibold rounded hover:bg-neutral-200"
                >
                  Save Asset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      <ConfirmModal
        isOpen={Boolean(deleteId)}
        title="Delete Media Asset"
        message="Are you sure you want to remove this media reference? Any projects currently using this URL will need an updated image."
        confirmLabel="Delete Asset"
        isDestructive
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};
