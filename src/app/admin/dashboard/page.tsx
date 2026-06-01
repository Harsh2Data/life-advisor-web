"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, Users, UserCheck, Phone, Calendar, LogOut, Search,
  ChevronLeft, ChevronRight, TrendingUp, Clock, X,
  Trash2, ExternalLink, RefreshCw,
} from "lucide-react";

type Status = "New" | "Contacted" | "Interested" | "Scheduled" | "Joined";

interface Application {
  _id: string;
  fullName: string;
  mobile: string;
  email?: string;
  address: string;
  qualification: string;
  reason: string;
  testScore: number;
  status: Status;
  notes?: string;
  scheduledAt?: string;
  meetingLink?: string;
  createdAt: string;
}

interface Stats {
  total: number;
  today: number;
  new: number;
  contacted: number;
  interested: number;
  scheduled: number;
  joined: number;
}

const STATUS_COLORS: Record<Status, string> = {
  New: "bg-sky-100 text-sky-700",
  Contacted: "bg-amber-100 text-amber-700",
  Interested: "bg-violet-100 text-violet-700",
  Scheduled: "bg-emerald-100 text-emerald-700",
  Joined: "bg-green-100 text-green-700",
};

const ALL_STATUSES: Status[] = ["New", "Contacted", "Interested", "Scheduled", "Joined"];
const ALL_QUALS = ["10th Pass", "12th Pass", "Diploma", "Graduate", "Post Graduate", "Professional Degree"];

export default function DashboardPage() {
  const router = useRouter();
  const [applications, setApplications] = useState<Application[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterQual, setFilterQual] = useState("");
  const [selected, setSelected] = useState<Application | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ page: page.toString() });
    if (search) params.set("search", search);
    if (filterStatus) params.set("status", filterStatus);
    if (filterQual) params.set("qualification", filterQual);

    const [appsRes, statsRes] = await Promise.all([
      fetch(`/api/applications?${params}`),
      fetch("/api/applications/stats"),
    ]);

    if (appsRes.status === 401 || statsRes.status === 401) {
      router.push("/admin/login");
      return;
    }

    const appsData = await appsRes.json();
    const statsData = await statsRes.json();
    setApplications(appsData.applications || []);
    setTotal(appsData.total || 0);
    setStats(statsData);
    setLoading(false);
  }, [page, search, filterStatus, filterQual, router]);

  useEffect(() => { fetchData(); }, [fetchData]);

  async function updateStatus(id: string, status: Status) {
    setUpdatingId(id);
    await fetch(`/api/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setUpdatingId(null);
    fetchData();
    if (selected?._id === id) setSelected({ ...selected, status });
  }

  async function updateNotes(id: string, notes: string, meetingLink?: string, scheduledAt?: string) {
    await fetch(`/api/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notes, meetingLink, scheduledAt: scheduledAt || undefined }),
    });
    fetchData();
  }

  async function deleteApplication(id: string) {
    if (!confirm("Delete this lead? This cannot be undone.")) return;
    await fetch(`/api/applications/${id}`, { method: "DELETE" });
    setSelected(null);
    fetchData();
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  const pages = Math.ceil(total / 20);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900 text-white p-6 fixed inset-y-0 left-0">
        <div className="flex items-center gap-2 font-bold text-lg mb-8">
          <Shield className="w-6 h-6 text-sky-400" />
          Admin Portal
        </div>
        <nav className="flex-1 space-y-1">
          <div className="flex items-center gap-3 bg-sky-600 text-white px-4 py-3 rounded-xl text-sm font-semibold">
            <Users className="w-5 h-5" /> All Leads
          </div>
        </nav>
        <button
          onClick={logout}
          className="flex items-center gap-2 text-slate-400 hover:text-white text-sm mt-4 transition-colors"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </aside>

      {/* Main */}
      <div className="flex-1 lg:ml-64">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800">Lead Dashboard</h1>
            <p className="text-sm text-slate-500">Manage all career enquiries</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchData}
              className="p-2 text-slate-500 hover:text-sky-600 transition-colors"
              title="Refresh"
            >
              <RefreshCw className={`w-5 h-5 ${loading ? "animate-spin" : ""}`} />
            </button>
            <button
              onClick={logout}
              className="lg:hidden flex items-center gap-2 text-slate-500 hover:text-rose-600 text-sm"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        <div className="p-6">
          {/* Stats */}
          {stats && (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
              {[
                { label: "Total", value: stats.total, icon: Users, color: "text-sky-600 bg-sky-50" },
                { label: "Today", value: stats.today, icon: TrendingUp, color: "text-violet-600 bg-violet-50" },
                { label: "New", value: stats.new || 0, icon: Clock, color: "text-amber-600 bg-amber-50" },
                { label: "Contacted", value: stats.contacted || 0, icon: Phone, color: "text-blue-600 bg-blue-50" },
                { label: "Scheduled", value: stats.scheduled || 0, icon: Calendar, color: "text-emerald-600 bg-emerald-50" },
                { label: "Joined", value: stats.joined || 0, icon: UserCheck, color: "text-green-600 bg-green-50" },
              ].map(({ label, value, icon: Icon, color }) => (
                <div key={label} className="bg-white rounded-2xl border border-slate-100 p-4">
                  <div className={`w-9 h-9 ${color} rounded-xl flex items-center justify-center mb-3`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-2xl font-bold text-slate-800">{value}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Filters */}
          <div className="bg-white rounded-2xl border border-slate-100 p-4 mb-4 flex flex-wrap gap-3 items-center">
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                placeholder="Search name, mobile, city..."
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-sky-500"
              />
            </div>

            <select
              value={filterStatus}
              onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }}
              className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-sky-500 bg-white text-slate-700"
            >
              <option value="">All Statuses</option>
              {ALL_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>

            <select
              value={filterQual}
              onChange={(e) => { setFilterQual(e.target.value); setPage(1); }}
              className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-sky-500 bg-white text-slate-700"
            >
              <option value="">All Qualifications</option>
              {ALL_QUALS.map((q) => <option key={q} value={q}>{q}</option>)}
            </select>

            {(filterStatus || filterQual || search) && (
              <button
                onClick={() => { setFilterStatus(""); setFilterQual(""); setSearch(""); setPage(1); }}
                className="text-slate-500 hover:text-rose-600 text-sm flex items-center gap-1"
              >
                <X className="w-4 h-4" /> Clear
              </button>
            )}
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center py-20 text-slate-400">
                <RefreshCw className="w-6 h-6 animate-spin mr-2" /> Loading...
              </div>
            ) : applications.length === 0 ? (
              <div className="text-center py-20 text-slate-400">
                <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>No leads found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-slate-600 text-left">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Name</th>
                      <th className="px-4 py-3 font-semibold">Mobile</th>
                      <th className="px-4 py-3 font-semibold hidden md:table-cell">Qualification</th>
                      <th className="px-4 py-3 font-semibold hidden sm:table-cell">Score</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold hidden lg:table-cell">Date</th>
                      <th className="px-4 py-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {applications.map((app) => (
                      <tr key={app._id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3">
                          <button
                            onClick={() => setSelected(app)}
                            className="font-semibold text-slate-800 hover:text-sky-600 text-left"
                          >
                            {app.fullName}
                          </button>
                          {app.address && (
                            <div className="text-xs text-slate-400">{app.address}</div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-slate-600 font-mono">{app.mobile}</td>
                        <td className="px-4 py-3 text-slate-500 hidden md:table-cell">{app.qualification}</td>
                        <td className="px-4 py-3 hidden sm:table-cell">
                          <span className="bg-sky-50 text-sky-700 text-xs font-bold px-2 py-0.5 rounded-lg">
                            {app.testScore}/21
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={app.status}
                            disabled={updatingId === app._id}
                            onChange={(e) => updateStatus(app._id, e.target.value as Status)}
                            className={`text-xs font-semibold px-2 py-1 rounded-lg border-0 focus:ring-2 focus:ring-sky-500 cursor-pointer ${STATUS_COLORS[app.status]}`}
                          >
                            {ALL_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </td>
                        <td className="px-4 py-3 text-slate-400 text-xs hidden lg:table-cell">
                          {new Date(app.createdAt).toLocaleDateString("en-IN")}
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => setSelected(app)}
                            className="text-sky-600 hover:text-sky-800 transition-colors"
                            title="View details"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Pagination */}
            {pages > 1 && (
              <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100">
                <span className="text-sm text-slate-500">
                  Showing {(page - 1) * 20 + 1}–{Math.min(page * 20, total)} of {total}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPage(Math.max(1, page - 1))}
                    disabled={page === 1}
                    className="p-2 rounded-lg text-slate-500 hover:text-slate-800 disabled:opacity-30"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-medium text-slate-700">{page} / {pages}</span>
                  <button
                    onClick={() => setPage(Math.min(pages, page + 1))}
                    disabled={page === pages}
                    className="p-2 rounded-lg text-slate-500 hover:text-slate-800 disabled:opacity-30"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lead Detail Drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50 flex justify-end"
            onClick={(e) => e.target === e.currentTarget && setSelected(null)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30 }}
              className="w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl"
            >
              <LeadDetail
                app={selected}
                onClose={() => setSelected(null)}
                onStatusChange={(s) => updateStatus(selected._id, s)}
                onSaveNotes={(notes, link, date) => updateNotes(selected._id, notes, link, date)}
                onDelete={() => deleteApplication(selected._id)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LeadDetail({
  app,
  onClose,
  onStatusChange,
  onSaveNotes,
  onDelete,
}: {
  app: Application;
  onClose: () => void;
  onStatusChange: (s: Status) => void;
  onSaveNotes: (notes: string, link?: string, date?: string) => void;
  onDelete: () => void;
}) {
  const [notes, setNotes] = useState(app.notes || "");
  const [meetingLink, setMeetingLink] = useState(app.meetingLink || "");
  const [scheduledAt, setScheduledAt] = useState(
    app.scheduledAt ? new Date(app.scheduledAt).toISOString().slice(0, 16) : ""
  );
  const [saved, setSaved] = useState(false);

  function handleSave() {
    onSaveNotes(notes, meetingLink, scheduledAt);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-6 border-b border-slate-100">
        <div>
          <h2 className="font-bold text-slate-800 text-lg">{app.fullName}</h2>
          <p className="text-slate-500 text-sm">{app.mobile}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onDelete}
            className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
            title="Delete"
          >
            <Trash2 className="w-5 h-5" />
          </button>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 p-6 space-y-6 overflow-y-auto">
        {/* Status */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Lead Status
          </label>
          <div className="flex flex-wrap gap-2">
            {ALL_STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => onStatusChange(s as Status)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  app.status === s
                    ? STATUS_COLORS[s as Status] + " ring-2 ring-offset-1 ring-current"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="bg-slate-50 rounded-2xl p-4 space-y-3">
          {[
            { label: "Email", value: app.email || "—" },
            { label: "Address", value: app.address },
            { label: "Qualification", value: app.qualification },
            { label: "Test Score", value: `${app.testScore}/21` },
            { label: "Applied On", value: new Date(app.createdAt).toLocaleString("en-IN") },
          ].map(({ label, value }) => (
            <div key={label} className="flex gap-2 text-sm">
              <span className="text-slate-400 w-28 flex-shrink-0">{label}</span>
              <span className="text-slate-700 font-medium">{value}</span>
            </div>
          ))}
        </div>

        {/* Reason */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Reason for Applying
          </label>
          <p className="text-slate-700 text-sm bg-sky-50 rounded-xl p-4 leading-relaxed">{app.reason}</p>
        </div>

        {/* Zoom Scheduling */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Schedule Meeting
          </label>
          <div className="space-y-3">
            <input
              type="datetime-local"
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
            />
            <input
              value={meetingLink}
              onChange={(e) => setMeetingLink(e.target.value)}
              placeholder="Zoom / Google Meet link"
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
            />
            {meetingLink && (
              <a
                href={meetingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-600 text-sm hover:underline flex items-center gap-1"
              >
                <ExternalLink className="w-4 h-4" /> Open Meeting Link
              </a>
            )}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Notes
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            placeholder="Add notes about this prospect..."
            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-sky-500 resize-none"
          />
        </div>
      </div>

      <div className="p-6 border-t border-slate-100">
        <button
          onClick={handleSave}
          className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
            saved ? "bg-emerald-500 text-white" : "bg-sky-600 text-white hover:bg-sky-700"
          }`}
        >
          {saved ? "✓ Saved!" : "Save Changes"}
        </button>
      </div>
    </div>
  );
}

