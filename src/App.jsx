import { useState, useRef, useEffect } from "react";
import {
  LayoutDashboard, BarChart3, Sparkles, FileText, Settings, Search, Bell, Menu, X,
  Users, DollarSign, Cpu, Activity, TrendingUp, TrendingDown, Send, Bot, User,
  Download, Check, Layers,
} from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

/* ---------------- Sample data ---------------- */

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "assistant", label: "AI Assistant", icon: Sparkles },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "settings", label: "Settings", icon: Settings },
];

const stats = [
  { title: "Total Users", value: "48,290", change: 12.4, previous: "42,960 last month", icon: Users },
  { title: "Total Revenue", value: "$126,430", change: 8.1, previous: "$116,950 last month", icon: DollarSign },
  { title: "AI Requests", value: "2.4M", change: 23.7, previous: "1.94M last month", icon: Cpu },
  { title: "System Performance", value: "99.2%", change: -0.3, previous: "99.5% last month", icon: Activity },
];

const requestsData = {
  "7 days": [
    { label: "Mon", requests: 310, users: 190 },
    { label: "Tue", requests: 420, users: 240 },
    { label: "Wed", requests: 380, users: 220 },
    { label: "Thu", requests: 510, users: 300 },
    { label: "Fri", requests: 590, users: 340 },
    { label: "Sat", requests: 340, users: 180 },
    { label: "Sun", requests: 290, users: 160 },
  ],
  "30 days": [
    { label: "Week 1", requests: 2100, users: 1200 },
    { label: "Week 2", requests: 2650, users: 1480 },
    { label: "Week 3", requests: 2400, users: 1390 },
    { label: "Week 4", requests: 3100, users: 1720 },
  ],
};

const revenueData = [
  { month: "Jul", revenue: 14200 },
  { month: "Aug", revenue: 16800 },
  { month: "Sep", revenue: 15900 },
  { month: "Oct", revenue: 19400 },
  { month: "Nov", revenue: 22100 },
  { month: "Dec", revenue: 24300 },
];

const usageData = [
  { name: "Chat", value: 45 },
  { name: "Summaries", value: 25 },
  { name: "Code help", value: 18 },
  { name: "Translation", value: 12 },
];
const pieColors = ["#0f766e", "#4f46e5", "#f59e0b", "#94a3b8"];

const startingActivities = [
  { id: 1, name: "Model fine-tuning job", user: "Sarah Johnson", date: "Dec 18, 2026", status: "Completed" },
  { id: 2, name: "Quarterly report export", user: "Michael Chen", date: "Dec 18, 2026", status: "Pending" },
  { id: 3, name: "API key rotation", user: "Priya Patel", date: "Dec 17, 2026", status: "Failed" },
  { id: 4, name: "New workspace created", user: "Daniel Brooks", date: "Dec 17, 2026", status: "Completed" },
  { id: 5, name: "Data import from CRM", user: "Emma Wilson", date: "Dec 16, 2026", status: "Pending" },
  { id: 6, name: "Team permissions update", user: "Omar Siddiqui", date: "Dec 15, 2026", status: "Completed" },
];

const startingNotifications = [
  { id: 1, text: "Fine-tuning job finished successfully", time: "5 min ago", read: false },
  { id: 2, text: "API key rotation failed. Review and retry.", time: "1 hour ago", read: false },
  { id: 3, text: "Monthly report is ready to download", time: "Yesterday", read: false },
];

const reportList = [
  { id: 1, title: "Monthly Revenue Summary", detail: "December 2026 · PDF" },
  { id: 2, title: "AI Usage Breakdown", detail: "Last 30 days · CSV" },
  { id: 3, title: "User Growth Report", detail: "Q4 2026 · PDF" },
  { id: 4, title: "System Uptime Audit", detail: "Last 90 days · PDF" },
];

const suggestedPrompts = [
  "Summarize this month's revenue",
  "Which feature is used the most?",
  "How is system performance?",
  "Give me a growth tip",
];

const firstMessage = {
  id: 1,
  sender: "ai",
  text: "Hi! I'm Nova, your dashboard assistant. Ask me about revenue, users, AI usage or system health. This is a demo, so my answers are predefined.",
};

/* Predefined replies chosen by keyword */
function getAiReply(question) {
  const text = question.toLowerCase();
  if (text.includes("revenue") || text.includes("money") || text.includes("sales")) {
    return "Revenue reached $126,430 this month, up 8.1% from last month. December was the strongest of the last six months.";
  }
  if (text.includes("user") || text.includes("growth") || text.includes("customer")) {
    return "You now have 48,290 users, 12.4% more than last month. Most new sign-ups came from the Chat feature.";
  }
  if (text.includes("feature") || text.includes("used") || text.includes("usage") || text.includes("request")) {
    return "Chat is the most used feature at 45% of all AI requests, followed by Summaries at 25%. Total requests are 2.4M this month.";
  }
  if (text.includes("performance") || text.includes("system") || text.includes("uptime")) {
    return "System performance is 99.2%, slightly below last month's 99.5%. The dip is linked to the failed API key rotation on Dec 17.";
  }
  if (text.includes("tip") || text.includes("improve")) {
    return "Tip: Summaries are growing fast. Highlighting them on your onboarding screen could lift adoption among new users.";
  }
  return "I can help with revenue, users, AI usage and system performance. Try one of the suggested prompts below.";
}

/* ---------------- Reusable components ---------------- */

function StatCard({ stat }) {
  const Icon = stat.icon;
  const isUp = stat.change >= 0;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-slate-500">{stat.title}</p>
        <div className="rounded-xl bg-teal-50 p-2.5 text-teal-700">
          <Icon size={20} />
        </div>
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">{stat.value}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium ${
            isUp ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"
          }`}
        >
          {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {isUp ? "+" : ""}
          {stat.change}%
        </span>
        <span className="text-slate-500">vs {stat.previous}</span>
      </div>
    </div>
  );
}

function ChartCard({ title, subtitle, action, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">{title}</h3>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Completed: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Failed: "bg-red-50 text-red-600",
  };
  return (
    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}

function Toggle({ label, description, enabled, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="font-medium text-slate-900">{label}</p>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
      <button
        onClick={onChange}
        role="switch"
        aria-checked={enabled}
        aria-label={label}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${enabled ? "bg-teal-700" : "bg-slate-300"}`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
            enabled ? "left-5" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

function Sidebar({ activePage, onNavigate, isOpen, onClose, userName }) {
  return (
    <>
      {/* Dark overlay on mobile */}
      {isOpen && (
        <div className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white">
              <Layers size={20} />
            </div>
            <span className="text-lg font-semibold tracking-tight text-slate-900">Nimbus AI</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-teal-50 text-teal-800"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon size={19} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-900">{userName}</p>
              <p className="truncate text-xs text-slate-500">Admin · Pro plan</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function TopBar({
  userName, searchText, onSearchChange, onMenuClick,
  notifications, showNotifications, onToggleNotifications, onMarkAllRead,
}) {
  const unreadCount = notifications.filter((n) => !n.read).length;
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
        <button
          onClick={onMenuClick}
          aria-label="Open menu"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className="mr-auto">
          <h1 className="text-lg font-semibold text-slate-900">Welcome back, {userName.split(" ")[0]}</h1>
          <p className="text-sm text-slate-500">{today}</p>
        </div>

        <div className="order-last flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-teal-600 focus-within:bg-white md:order-none md:w-72">
          <Search size={18} className="text-slate-400" />
          <input
            value={searchText}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search activity..."
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
          />
          {searchText && (
            <button onClick={() => onSearchChange("")} aria-label="Clear search" className="text-slate-400 hover:text-slate-600">
              <X size={16} />
            </button>
          )}
        </div>

        <div className="relative">
          <button
            onClick={onToggleNotifications}
            aria-label="Notifications"
            className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-100"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-semibold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white shadow-lg">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <p className="font-semibold text-slate-900">Notifications</p>
                <button
                  onClick={onMarkAllRead}
                  disabled={unreadCount === 0}
                  className="text-sm font-medium text-teal-700 hover:underline disabled:text-slate-400 disabled:no-underline"
                >
                  Mark all as read
                </button>
              </div>
              <ul className="max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <li key={n.id} className="flex gap-3 border-b border-slate-50 px-4 py-3 last:border-0">
                    <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read ? "bg-slate-200" : "bg-teal-600"}`} />
                    <div>
                      <p className={`text-sm ${n.read ? "text-slate-500" : "text-slate-900"}`}>{n.text}</p>
                      <p className="text-xs text-slate-400">{n.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
          {userName.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}

function ChatPanel({ messages, onSend, isTyping, tall }) {
  const [draft, setDraft] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, isTyping]);

  function submit() {
    if (draft.trim() === "" || isTyping) return;
    onSend(draft);
    setDraft("");
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-900 px-5 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300">
          <Sparkles size={20} />
        </div>
        <div>
          <p className="font-semibold text-white">Nova, AI Assistant</p>
          <p className="text-xs text-slate-400">Demo mode · predefined responses</p>
        </div>
      </div>

      <div className={`space-y-4 overflow-y-auto bg-slate-50 p-5 ${tall ? "h-96" : "h-72"}`}>
        {messages.map((m) => (
          <div key={m.id} className={`flex gap-3 ${m.sender === "user" ? "flex-row-reverse" : ""}`}>
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                m.sender === "user" ? "bg-indigo-100 text-indigo-700" : "bg-teal-700 text-white"
              }`}
            >
              {m.sender === "user" ? <User size={16} /> : <Bot size={16} />}
            </div>
            <p
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.sender === "user"
                  ? "rounded-tr-sm bg-indigo-600 text-white"
                  : "rounded-tl-sm border border-slate-200 bg-white text-slate-700"
              }`}
            >
              {m.text}
            </p>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-700 text-white">
              <Bot size={16} />
            </div>
            <p className="rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-400">
              Nova is typing...
            </p>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-slate-100 p-4">
        <div className="mb-3 flex flex-wrap gap-2">
          {suggestedPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => onSend(prompt)}
              disabled={isTyping}
              className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-teal-600 hover:bg-teal-50 hover:text-teal-800 disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Ask about your dashboard..."
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-teal-600"
          />
          <button
            onClick={submit}
            aria-label="Send message"
            disabled={draft.trim() === "" || isTyping}
            className="rounded-xl bg-teal-700 p-3 text-white transition hover:bg-teal-800 disabled:bg-slate-300"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

function ActivityTable({ activities, onAction, searchText }) {
  function actionLabel(status) {
    if (status === "Failed") return "Retry";
    if (status === "Pending") return "Approve";
    return "Done";
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="px-5 pt-5">
        <h3 className="font-semibold text-slate-900">Recent activity</h3>
        <p className="text-sm text-slate-500">
          {searchText ? `Showing results for "${searchText}"` : "Retry failed jobs or approve pending ones."}
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="mt-3 w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-slate-500">
              <th className="px-5 py-3 font-medium">Activity</th>
              <th className="px-5 py-3 font-medium">User</th>
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((a) => (
              <tr key={a.id} className="border-b border-slate-50 transition last:border-0 hover:bg-slate-50">
                <td className="px-5 py-3.5 font-medium text-slate-900">{a.name}</td>
                <td className="px-5 py-3.5 text-slate-600">{a.user}</td>
                <td className="px-5 py-3.5 text-slate-600">{a.date}</td>
                <td className="px-5 py-3.5"><StatusBadge status={a.status} /></td>
                <td className="px-5 py-3.5">
                  <button
                    onClick={() => onAction(a.id)}
                    disabled={a.status === "Completed"}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-teal-600 hover:text-teal-800 disabled:border-transparent disabled:text-emerald-600"
                  >
                    {actionLabel(a.status)}
                  </button>
                </td>
              </tr>
            ))}
            {activities.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-slate-500">
                  No activity matches your search. Try a different name, user or status.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------- Charts ---------------- */

function RequestsChart({ period, onPeriodChange }) {
  return (
    <ChartCard
      title="AI requests and active users"
      subtitle="Requests handled by the assistant over time"
      action={
        <div className="flex rounded-xl bg-slate-100 p-1">
          {Object.keys(requestsData).map((p) => (
            <button
              key={p}
              onClick={() => onPeriodChange(p)}
              className={`rounded-lg px-3 py-1 text-sm font-medium transition ${
                period === p ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      }
    >
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={requestsData[period]}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="label" tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="requests" name="Requests" stroke="#0f766e" strokeWidth={2.5} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="users" name="Active users" stroke="#4f46e5" strokeWidth={2.5} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

function RevenueChart() {
  return (
    <ChartCard title="Monthly revenue" subtitle="Revenue in USD, last 6 months">
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" tickFormatter={(v) => `$${v / 1000}k`} />
            <Tooltip formatter={(v) => [`$${v.toLocaleString()}`, "Revenue"]} />
            <Bar dataKey="revenue" name="Revenue" fill="#0f766e" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

function UsageChart() {
  return (
    <ChartCard title="AI usage by feature" subtitle="Share of requests this month">
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={usageData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={3}>
              {usageData.map((entry, index) => (
                <Cell key={entry.name} fill={pieColors[index]} />
              ))}
            </Pie>
            <Tooltip formatter={(v) => `${v}%`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

/* ---------------- Pages ---------------- */

function OverviewPage({ period, onPeriodChange, activities, onAction, searchText, messages, onSend, isTyping }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.title} stat={s} />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <RequestsChart period={period} onPeriodChange={onPeriodChange} />
        </div>
        <div className="xl:col-span-2">
          <ChatPanel messages={messages} onSend={onSend} isTyping={isTyping} />
        </div>
      </div>
      <ActivityTable activities={activities} onAction={onAction} searchText={searchText} />
    </div>
  );
}

function AnalyticsPage({ period, onPeriodChange }) {
  return (
    <div className="space-y-6">
      <RequestsChart period={period} onPeriodChange={onPeriodChange} />
      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart />
        <UsageChart />
      </div>
    </div>
  );
}

function AssistantPage({ messages, onSend, isTyping }) {
  return (
    <div className="mx-auto max-w-3xl">
      <ChatPanel messages={messages} onSend={onSend} isTyping={isTyping} tall />
    </div>
  );
}

function ReportsPage() {
  const [generated, setGenerated] = useState([]);

  function generateReport(id) {
    if (!generated.includes(id)) setGenerated([...generated, id]);
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {reportList.map((report) => {
        const isReady = generated.includes(report.id);
        return (
          <div key={report.id} className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <FileText size={22} />
              </div>
              <div>
                <p className="font-semibold text-slate-900">{report.title}</p>
                <p className="text-sm text-slate-500">{isReady ? "Ready to download" : report.detail}</p>
              </div>
            </div>
            <button
              onClick={() => generateReport(report.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                isReady ? "bg-emerald-50 text-emerald-700" : "bg-teal-700 text-white hover:bg-teal-800"
              }`}
            >
              {isReady ? <Check size={16} /> : <Download size={16} />}
              {isReady ? "Generated" : "Generate"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

function SettingsPage({ userName, onSaveName }) {
  const [nameInput, setNameInput] = useState(userName);
  const [saved, setSaved] = useState(false);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState(true);

  function save() {
    if (nameInput.trim() === "") return;
    onSaveName(nameInput.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="font-semibold text-slate-900">Profile</h3>
        <p className="mb-4 text-sm text-slate-500">This name appears in the sidebar and welcome message.</p>
        <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="display-name">Display name</label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="display-name"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-teal-600"
          />
          <button onClick={save} className="rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800">
            {saved ? "Saved" : "Save changes"}
          </button>
        </div>
      </div>

      <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white px-6 py-2 shadow-sm">
        <Toggle label="Email alerts" description="Get notified when a job fails." enabled={emailAlerts} onChange={() => setEmailAlerts(!emailAlerts)} />
        <Toggle label="Weekly digest" description="A summary of your metrics every Monday." enabled={weeklyDigest} onChange={() => setWeeklyDigest(!weeklyDigest)} />
        <Toggle label="AI suggestions" description="Let Nova recommend improvements." enabled={aiSuggestions} onChange={() => setAiSuggestions(!aiSuggestions)} />
      </div>
    </div>
  );
}

/* ---------------- Main App ---------------- */

export default function App() {
  const [activePage, setActivePage] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userName, setUserName] = useState("Muhammad_Mahad");
  const [searchText, setSearchText] = useState("");
  const [period, setPeriod] = useState("7 days");
  const [activities, setActivities] = useState(startingActivities);
  const [notifications, setNotifications] = useState(startingNotifications);
  const [showNotifications, setShowNotifications] = useState(false);
  const [messages, setMessages] = useState([firstMessage]);
  const [isTyping, setIsTyping] = useState(false);

  const pageTitles = {
    overview: "Overview", analytics: "Analytics", assistant: "AI Assistant",
    reports: "Reports", settings: "Settings",
  };

  const visibleActivities = activities.filter((a) => {
    const query = searchText.toLowerCase();
    return (
      a.name.toLowerCase().includes(query) ||
      a.user.toLowerCase().includes(query) ||
      a.status.toLowerCase().includes(query)
    );
  });

  function goToPage(pageId) {
    setActivePage(pageId);
    setSidebarOpen(false);
    setShowNotifications(false);
  }

  function handleSearchChange(value) {
    setSearchText(value);
    if (value && activePage !== "overview") setActivePage("overview");
  }

  function handleActivityAction(id) {
    setActivities(
      activities.map((a) => {
        if (a.id !== id) return a;
        if (a.status === "Failed" || a.status === "Pending") return { ...a, status: "Completed" };
        return a;
      })
    );
  }

  function markAllRead() {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  }

  function sendMessage(text) {
    const userMessage = { id: Date.now(), sender: "user", text: text };
    setMessages((current) => [...current, userMessage]);
    setIsTyping(true);
    setTimeout(() => {
      const reply = { id: Date.now() + 1, sender: "ai", text: getAiReply(text) };
      setMessages((current) => [...current, reply]);
      setIsTyping(false);
    }, 900);
  }

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900">
      <Sidebar
        activePage={activePage}
        onNavigate={goToPage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        userName={userName}
      />

      <div className="lg:pl-64">
        <TopBar
          userName={userName}
          searchText={searchText}
          onSearchChange={handleSearchChange}
          onMenuClick={() => setSidebarOpen(true)}
          notifications={notifications}
          showNotifications={showNotifications}
          onToggleNotifications={() => setShowNotifications(!showNotifications)}
          onMarkAllRead={markAllRead}
        />

        <main className="p-4 sm:p-6">
          <h2 className="mb-5 text-2xl font-semibold tracking-tight text-slate-900">{pageTitles[activePage]}</h2>

          {activePage === "overview" && (
            <OverviewPage
              period={period}
              onPeriodChange={setPeriod}
              activities={visibleActivities}
              onAction={handleActivityAction}
              searchText={searchText}
              messages={messages}
              onSend={sendMessage}
              isTyping={isTyping}
            />
          )}
          {activePage === "analytics" && <AnalyticsPage period={period} onPeriodChange={setPeriod} />}
          {activePage === "assistant" && <AssistantPage messages={messages} onSend={sendMessage} isTyping={isTyping} />}
          {activePage === "reports" && <ReportsPage />}
          {activePage === "settings" && <SettingsPage userName={userName} onSaveName={setUserName} />}
        </main>
      </div>
    </div>
  );
}
