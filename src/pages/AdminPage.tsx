import { useEffect, useState, type FormEvent } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertCircle,
  Database,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  addCollectionDoc,
  adminSignIn,
  adminSignOut,
  deleteCollectionDoc,
  fetchCollectionDocs,
  isFirebaseConfigured,
  subscribeAuthState,
} from '../lib/firebase';
import { BrandName } from '../components/ui/BrandLogo';

type AdminTab = 'inquiries' | 'careerApplications' | 'projects' | 'products' | 'news' | 'team';

const TABS: { key: AdminTab; label: string }[] = [
  { key: 'inquiries', label: 'Inquiries' },
  { key: 'careerApplications', label: 'Career Apps' },
  { key: 'projects', label: 'Projects' },
  { key: 'products', label: 'Products' },
  { key: 'news', label: 'News' },
  { key: 'team', label: 'Team' },
];

export function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('inquiries');
  const [records, setRecords] = useState<(Record<string, unknown> & { id: string })[]>([]);
  const [loadingDocs, setLoadingDocs] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [actionMessage, setActionMessage] = useState('');

  useEffect(() => {
    const unsub = subscribeAuthState((u) => setUser(u));
    return () => unsub();
  }, []);

  const loadTabData = async (tab: AdminTab) => {
    setLoadingDocs(true);
    setActionMessage('');
    try {
      const docs = await fetchCollectionDocs(tab);
      setRecords(docs);
    } catch (err) {
      setActionMessage(
        err instanceof Error
          ? err.message
          : 'Unable to fetch records. Verify your account has admin privileges in Firestore Security Rules.'
      );
      setRecords([]);
    } finally {
      setLoadingDocs(false);
    }
  };

  useEffect(() => {
    if (user) {
      void loadTabData(activeTab);
    }
  }, [user, activeTab]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoggingIn(true);
    try {
      await adminSignIn(email.trim(), password);
      setPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleAddRecord = async (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    try {
      await addCollectionDoc(activeTab, {
        title: newTitle.trim(),
        summary: newSummary.trim(),
      });
      setNewTitle('');
      setNewSummary('');
      setActionMessage(`Added record to ${activeTab}.`);
      await loadTabData(activeTab);
    } catch (err) {
      setActionMessage(err instanceof Error ? err.message : 'Write failed.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteCollectionDoc(activeTab, id);
      setRecords((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      setActionMessage(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
              <ShieldCheck className="h-4 w-4" /> Role-Based Firebase Administration
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
              <BrandName /> Admin Console
            </h1>
          </div>
          {user && (
            <button
              type="button"
              onClick={() => void adminSignOut()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:border-rose-400/50 cursor-pointer"
            >
              <LogOut className="h-4 w-4" /> Sign Out ({user.email})
            </button>
          )}
        </div>

        {!isFirebaseConfigured && (
          <div className="glass-panel rounded-2xl p-6 border border-amber-400/30 bg-amber-500/5 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" />
            <div className="text-sm text-slate-300 space-y-1">
              <p className="font-semibold text-amber-200">Firebase Environment Variables Not Yet Attached</p>
              <p className="text-xs leading-relaxed">
                Configure your Firebase Web SDK keys in <code className="text-cyan-300">.env</code> (see{' '}
                <code className="text-cyan-300">.env.example</code>) and deploy <code className="text-cyan-300">firestore.rules</code>{' '}
                to enable live Firebase Authentication, Firestore inquiry management, and Cloud Storage resume uploads.
              </p>
            </div>
          </div>
        )}

        {!user ? (
          <div className="max-w-md mx-auto glass-panel hologram-border rounded-3xl p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-white">Authorized Sign In</h2>
                <p className="text-xs text-slate-400">Enforced via Firebase Auth &amp; Security Rules</p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Admin Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@techworldquantumai.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
              {authError && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-400/30 text-xs text-rose-200">
                  {authError}
                </div>
              )}
              <button
                type="submit"
                disabled={loggingIn || !isFirebaseConfigured}
                className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 disabled:opacity-50 transition-all cursor-pointer"
              >
                {loggingIn ? 'Authenticating...' : 'Sign In to Admin Dashboard'}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {TABS.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setActiveTab(t.key)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      activeTab === t.key
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                        : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:border-cyan-400/40'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => void loadTabData(activeTab)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs text-slate-300 bg-slate-900 border border-slate-700 cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingDocs ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>

            {actionMessage && (
              <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-xs text-cyan-200">
                {actionMessage}
              </div>
            )}

            {/* Quick Add Form for Content Collections */}
            {activeTab !== 'inquiries' && activeTab !== 'careerApplications' && (
              <form onSubmit={handleAddRecord} className="glass-panel rounded-2xl p-5 grid sm:grid-cols-12 gap-3">
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={`New ${activeTab} title`}
                  className="sm:col-span-4 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
                />
                <input
                  type="text"
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Summary or description"
                  className="sm:col-span-6 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add
                </button>
              </form>
            )}

            <div className="glass-panel rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-cyan-300">
                <Database className="h-4 w-4" /> Collection: {activeTab} ({records.length})
              </div>
              {records.length === 0 ? (
                <p className="text-sm text-slate-400 py-8 text-center">
                  {loadingDocs ? 'Loading Firestore records...' : 'No documents found in this collection.'}
                </p>
              ) : (
                <div className="space-y-3">
                  {records.map((rec) => (
                    <div
                      key={rec.id}
                      className="p-4 rounded-2xl bg-slate-900/75 border border-slate-800 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1 text-xs text-slate-300 min-w-0">
                        <div className="font-semibold text-white text-sm">
                          {String(rec.title || rec.name || rec.fullName || rec.id)}
                        </div>
                        {Boolean(rec.email) && <div className="text-cyan-300">{String(rec.email)}</div>}
                        {Boolean(rec.inquiryType || rec.domain) && (
                          <div className="font-mono text-[11px] text-violet-300">
                            {String(rec.inquiryType || rec.domain)}
                          </div>
                        )}
                        {Boolean(rec.message || rec.summary || rec.experienceSummary) && (
                          <p className="text-slate-400 break-words">
                            {String(rec.message || rec.summary || rec.experienceSummary)}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDelete(rec.id)}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 shrink-0 cursor-pointer"
                        aria-label="Delete document"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
