import React, { useState, useEffect } from 'react';
import { adminApi } from '../../services/adminApi';
import { ConfirmModal } from '../components/ConfirmModal';
import {
  Plus,
  Edit2,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Star,
  Search,
  Check,
  ExternalLink,
  Github,
  X,
  Layers,
} from 'lucide-react';

interface ProjectsTabProps {
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export const ProjectsTab: React.FC<ProjectsTabProps> = ({ onNotify }) => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterPublished, setFilterPublished] = useState<'all' | 'published' | 'draft'>('all');

  // Modal edit state
  const [editingProject, setEditingProject] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isNewProject, setIsNewProject] = useState(false);

  // Delete modal state
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getProjects();
      setProjects(res.projects);
    } catch (err: any) {
      onNotify('error', err.message || 'Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleOpenAdd = () => {
    setIsNewProject(true);
    setEditingProject({
      title: '',
      subtitle: '',
      slug: '',
      badgeLabel: 'Self-initiated concept / Portfolio project',
      category: 'B2B & Business Platform',
      year: String(new Date().getFullYear()),
      heroImage: '/src/assets/images/studio_workspace_hero_1791226167801.jpg',
      secondaryImage: '',
      overview: '',
      problemOpportunity: '',
      approach: '',
      technologies: ['React', 'TypeScript', 'Tailwind CSS'],
      liveDemoUrl: '#',
      githubUrl: 'https://github.com/shriyashkhot',
      published: true,
      featured: false,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (proj: any) => {
    setIsNewProject(false);
    setEditingProject({ ...proj });
    setIsModalOpen(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject.title || !editingProject.subtitle || !editingProject.overview) {
      onNotify('error', 'Title, subtitle, and overview are required');
      return;
    }

    try {
      if (isNewProject) {
        await adminApi.createProject(editingProject);
        onNotify('success', 'Project created successfully');
      } else {
        await adminApi.updateProject(editingProject.id, editingProject);
        onNotify('success', 'Project updated successfully');
      }
      setIsModalOpen(false);
      fetchProjects();
    } catch (err: any) {
      onNotify('error', err.message || 'Failed to save project');
    }
  };

  const handleTogglePublish = async (id: string, current: boolean) => {
    try {
      await adminApi.updateProject(id, { published: !current });
      setProjects((prev) =>
        prev.map((p) => (p.id === id ? { ...p, published: !current } : p))
      );
      onNotify('success', `Project ${!current ? 'published' : 'moved to draft'}`);
    } catch (err: any) {
      onNotify('error', 'Failed to update publish state');
    }
  };

  const handleToggleFeatured = async (id: string, current: boolean) => {
    try {
      await adminApi.updateProject(id, { featured: !current });
      setProjects((prev) =>
        prev.map((p) => (p.id === id ? { ...p, featured: !current } : p))
      );
      onNotify('success', `Project ${!current ? 'marked as featured' : 'unmarked'}`);
    } catch (err: any) {
      onNotify('error', 'Failed to update featured flag');
    }
  };

  const handleMoveOrder = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return;

    const copy = [...projects];
    const temp = copy[index];
    copy[index] = copy[targetIndex];
    copy[targetIndex] = temp;

    setProjects(copy);

    try {
      const orderedIds = copy.map((p) => p.id);
      await adminApi.reorderProjects(orderedIds);
      onNotify('success', 'Project order updated');
    } catch (err: any) {
      onNotify('error', 'Failed to save new order');
      fetchProjects();
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deleteProject(deleteId);
      onNotify('success', 'Project deleted');
      setDeleteId(null);
      fetchProjects();
    } catch (err: any) {
      onNotify('error', err.message || 'Failed to delete project');
    }
  };

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    if (filterPublished === 'published') return matchesSearch && p.published;
    if (filterPublished === 'draft') return matchesSearch && !p.published;
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <h1 className="font-display text-2xl font-bold text-white tracking-tight">
            Project Management
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Create, edit, reorder, and publish portfolio projects without editing code.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 bg-white text-black font-semibold text-xs rounded-md hover:bg-neutral-200 transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="relative">
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-[#12141A] border border-white/10 rounded-md text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white"
            />
            <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-2.5 top-2.5" />
          </div>

          <div className="flex items-center bg-[#12141A] border border-white/10 rounded-md p-0.5 text-xs">
            {(['all', 'published', 'draft'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterPublished(status)}
                className={`px-3 py-1 rounded capitalize transition-colors ${
                  filterPublished === status
                    ? 'bg-white/10 text-white font-medium'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <span className="text-xs text-neutral-500 font-mono">
          Showing {filteredProjects.length} of {projects.length} projects
        </span>
      </div>

      {/* Projects Table / List */}
      {loading ? (
        <div className="py-12 text-center text-xs text-neutral-400">Loading projects...</div>
      ) : filteredProjects.length === 0 ? (
        <div className="p-12 text-center bg-[#12141A] rounded-xl border border-white/10 text-xs text-neutral-400">
          No projects match your filter. Click "Add New Project" to create one.
        </div>
      ) : (
        <div className="bg-[#12141A] border border-white/10 rounded-xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#161820] border-b border-white/10 text-neutral-400 font-mono uppercase text-[10px]">
                <tr>
                  <th className="py-3 px-4 w-12 text-center">Order</th>
                  <th className="py-3 px-4">Project</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Views</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Featured</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05] text-neutral-300">
                {filteredProjects.map((p, idx) => (
                  <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                    {/* Order up/down buttons */}
                    <td className="py-3 px-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <button
                          onClick={() => handleMoveOrder(idx, 'up')}
                          disabled={idx === 0}
                          className="p-1 hover:text-white disabled:opacity-20 cursor-pointer"
                          title="Move up"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleMoveOrder(idx, 'down')}
                          disabled={idx === filteredProjects.length - 1}
                          className="p-1 hover:text-white disabled:opacity-20 cursor-pointer"
                          title="Move down"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                      </div>
                    </td>

                    {/* Project info */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.heroImage}
                          alt={p.title}
                          className="w-12 h-8 rounded object-cover border border-white/10 shrink-0 bg-neutral-900"
                        />
                        <div>
                          <div className="font-semibold text-white tracking-tight text-sm">
                            {p.title}
                          </div>
                          <div className="text-[11px] text-neutral-400 truncate max-w-xs">
                            {p.subtitle}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3 px-4 font-mono text-[11px] text-neutral-400">
                      {p.category}
                    </td>

                    {/* Views */}
                    <td className="py-3 px-4 font-mono text-neutral-300">
                      {p.viewCount || 0}
                    </td>

                    {/* Published toggle */}
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleTogglePublish(p.id, p.published)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                          p.published
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-white/5 text-neutral-400 border border-white/10'
                        }`}
                      >
                        {p.published ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        <span>{p.published ? 'Live' : 'Draft'}</span>
                      </button>
                    </td>

                    {/* Featured toggle */}
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggleFeatured(p.id, p.featured)}
                        className={`p-1.5 rounded transition-colors cursor-pointer ${
                          p.featured ? 'text-amber-400' : 'text-neutral-600 hover:text-neutral-400'
                        }`}
                        title={p.featured ? 'Featured project' : 'Not featured'}
                      >
                        <Star className="w-4 h-4 fill-current" />
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEdit(p)}
                          className="p-1.5 bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white rounded transition-colors"
                          title="Edit project"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteId(p.id)}
                          className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded transition-colors"
                          title="Delete project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit / Add Modal */}
      {isModalOpen && editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#14171E] border border-white/10 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl my-8">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <h3 className="font-display text-lg font-bold text-white tracking-tight">
                {isNewProject ? 'Create New Project' : `Edit: ${editingProject.title}`}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-neutral-300 font-medium">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.title}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-neutral-300 font-medium">Subtitle / Tagline *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.subtitle}
                    onChange={(e) => setEditingProject({ ...editingProject, subtitle: e.target.value })}
                    className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-neutral-300 font-medium">Category</label>
                  <input
                    type="text"
                    value={editingProject.category}
                    onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                    className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-neutral-300 font-medium">Year</label>
                  <input
                    type="text"
                    value={editingProject.year}
                    onChange={(e) => setEditingProject({ ...editingProject, year: e.target.value })}
                    className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-neutral-300 font-medium">Badge Label</label>
                  <input
                    type="text"
                    value={editingProject.badgeLabel}
                    onChange={(e) => setEditingProject({ ...editingProject, badgeLabel: e.target.value })}
                    className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                  />
                </div>
              </div>

              {/* Images */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-neutral-300 font-medium">Hero Image URL</label>
                  <input
                    type="text"
                    value={editingProject.heroImage}
                    onChange={(e) => setEditingProject({ ...editingProject, heroImage: e.target.value })}
                    className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white font-mono text-[11px]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-neutral-300 font-medium">Secondary Image URL</label>
                  <input
                    type="text"
                    value={editingProject.secondaryImage || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, secondaryImage: e.target.value })}
                    className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white font-mono text-[11px]"
                  />
                </div>
              </div>

              {/* Overview & Approach */}
              <div className="space-y-1">
                <label className="text-neutral-300 font-medium">Overview Description *</label>
                <textarea
                  rows={3}
                  required
                  value={editingProject.overview}
                  onChange={(e) => setEditingProject({ ...editingProject, overview: e.target.value })}
                  className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-neutral-300 font-medium">Problem / Opportunity</label>
                  <textarea
                    rows={3}
                    value={editingProject.problemOpportunity || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, problemOpportunity: e.target.value })}
                    className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-neutral-300 font-medium">Approach & Execution</label>
                  <textarea
                    rows={3}
                    value={editingProject.approach || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, approach: e.target.value })}
                    className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                  />
                </div>
              </div>

              {/* Technologies */}
              <div className="space-y-1">
                <label className="text-neutral-300 font-medium">Technologies (comma separated)</label>
                <input
                  type="text"
                  value={Array.isArray(editingProject.technologies) ? editingProject.technologies.join(', ') : ''}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      technologies: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                />
              </div>

              {/* URLs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-neutral-300 font-medium">Live Website / Sandbox URL</label>
                  <input
                    type="text"
                    value={editingProject.liveDemoUrl || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, liveDemoUrl: e.target.value })}
                    className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-neutral-300 font-medium">GitHub Repository URL</label>
                  <input
                    type="text"
                    value={editingProject.githubUrl || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                    className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                  />
                </div>
              </div>

              {/* Publish & Featured Flags */}
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProject.published}
                    onChange={(e) => setEditingProject({ ...editingProject, published: e.target.checked })}
                    className="rounded bg-black/40 border-white/20"
                  />
                  <span className="text-neutral-300">Published to Live Portfolio</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProject.featured}
                    onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
                    className="rounded bg-black/40 border-white/20"
                  />
                  <span className="text-neutral-300">Featured Marquee Project</span>
                </label>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 text-neutral-300 rounded text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-white text-black font-semibold rounded text-xs hover:bg-neutral-200 transition-colors"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(deleteId)}
        title="Delete Project"
        message="Are you sure you want to permanently delete this project from your portfolio? This action cannot be undone."
        confirmLabel="Delete Permanently"
        isDestructive
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};
