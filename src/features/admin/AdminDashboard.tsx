"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Award,
  BookOpen,
  Briefcase,
  FolderKanban,
  Inbox,
  Layers,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  ShieldCheck,
  Trash2,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/fields";

type TabId =
  | "projects"
  | "articles"
  | "inquiries"
  | "profile"
  | "experience"
  | "certifications"
  | "capabilities"
  | "audit";

interface AdminDashboardProps {
  adminEmail: string;
  adminName: string;
}

interface ProjectRow {
  id: string;
  slug: string;
  name: string;
  shortTitle: string;
  tagline: string;
  status: "Production" | "Infrastructure Proof";
  category: "Multi-Tenant SaaS & AI" | "Cloud-Native & DevOps" | "AWS Infrastructure & IaC";
  timeframe: string;
  audience: string;
  featured: boolean;
  liveUrl?: string | null;
  liveLabel?: string | null;
  repoUrl?: string | null;
  summaryPlain: string;
  problem: string;
  architectureSummary: string;
  stack: string[];
  coverImage: { src: string; alt: string; caption: string; kind: "architecture" | "screenshot" };
  reflection: { challenge: string; lesson: string; nextStep: string };
  sortOrder: number;
}

interface ArticleRow {
  id: string;
  slug: string;
  title: string;
  platform: string;
  url: string;
  publishedDate: string;
  readTime?: string | null;
  summary?: string | null;
  tags: string[];
  published: boolean;
  sortOrder: number;
}

interface InquiryRow {
  id: string;
  name: string;
  email: string;
  organization?: string | null;
  intent: string;
  message: string;
  status: "NEW" | "READ" | "REPLIED" | "ARCHIVED";
  notes?: string | null;
  createdAt: string;
}

interface ExperienceRow {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
  sortOrder: number;
}

interface CertificationRow {
  id: string;
  name: string;
  issuer: string;
  year: string;
  badgeSrc?: string | null;
  focus: string;
  sortOrder: number;
}

interface CapabilityRow {
  id: string;
  slug: string;
  title: string;
  summary: string;
  businessValue: string;
  technologies: string[];
  sortOrder: number;
}

interface AuditRow {
  id: string;
  actorEmail: string;
  action: string;
  entityType: string;
  entityId: string;
  ipAddress?: string | null;
  createdAt: string;
}

export function AdminDashboard({ adminEmail, adminName }: AdminDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = React.useState<TabId>("inquiries");
  const [loading, setLoading] = React.useState(false);
  const [notice, setNotice] = React.useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [projects, setProjects] = React.useState<ProjectRow[]>([]);
  const [articles, setArticles] = React.useState<ArticleRow[]>([]);
  const [inquiries, setInquiries] = React.useState<InquiryRow[]>([]);
  const [experience, setExperience] = React.useState<ExperienceRow[]>([]);
  const [certifications, setCertifications] = React.useState<CertificationRow[]>([]);
  const [capabilities, setCapabilities] = React.useState<CapabilityRow[]>([]);
  const [auditLogs, setAuditLogs] = React.useState<AuditRow[]>([]);

  // Profile state
  const [profileForm, setProfileForm] = React.useState({
    name: "",
    fullName: "",
    headline: "",
    subheadline: "",
    location: "",
    availability: "",
    email: "",
    githubUrl: "",
    linkedinUrl: "",
    cvPath: "",
    targetRolesText: "",
    bioParagraphsText: "",
  });

  // Quick-create / edit states
  const [editingArticleId, setEditingArticleId] = React.useState<string | null>(null);
  const [articleForm, setArticleForm] = React.useState({
    slug: "",
    title: "",
    platform: "Engineering Note",
    url: "",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary: "",
    tagsText: "",
    published: true,
    sortOrder: 0,
  });

  const [editingProjectId, setEditingProjectId] = React.useState<string | null>(null);
  const [projectForm, setProjectForm] = React.useState({
    slug: "",
    name: "",
    shortTitle: "",
    tagline: "",
    status: "Production" as "Production" | "Infrastructure Proof",
    category: "Cloud-Native & DevOps" as ProjectRow["category"],
    timeframe: "2026 – Present",
    audience: "",
    featured: true,
    liveUrl: "",
    liveLabel: "",
    summaryPlain: "",
    problem: "",
    architectureSummary: "",
    stackText: "",
    coverImageSrc: "/images/projects/ruirutitans-architecture.jpg",
    sortOrder: 0,
  });

  const [expForm, setExpForm] = React.useState({
    id: null as string | null,
    role: "",
    organization: "",
    period: "",
    summary: "",
    highlightsText: "",
    sortOrder: 0,
  });

  const [certForm, setCertForm] = React.useState({
    id: null as string | null,
    name: "",
    issuer: "",
    year: "2026",
    badgeSrc: "",
    focus: "",
    sortOrder: 0,
  });

  const [capForm, setCapForm] = React.useState({
    id: null as string | null,
    slug: "",
    title: "",
    summary: "",
    businessValue: "",
    technologiesText: "",
    sortOrder: 0,
  });

  const flash = (type: "ok" | "err", text: string) => {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 4000);
  };

  const loadAll = React.useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, aRes, iRes, prRes, eRes, cRes, capRes, logRes] = await Promise.all([
        fetch("/api/projects"),
        fetch("/api/articles"),
        fetch("/api/inquiries"),
        fetch("/api/profile"),
        fetch("/api/experience"),
        fetch("/api/certifications"),
        fetch("/api/capabilities"),
        fetch("/api/audit-logs"),
      ]);
      if (pRes.ok) setProjects(((await pRes.json()) as { projects: ProjectRow[] }).projects);
      if (aRes.ok) setArticles(((await aRes.json()) as { articles: ArticleRow[] }).articles);
      if (iRes.ok) setInquiries(((await iRes.json()) as { inquiries: InquiryRow[] }).inquiries);
      if (eRes.ok) setExperience(((await eRes.json()) as { experience: ExperienceRow[] }).experience);
      if (cRes.ok) {
        setCertifications(((await cRes.json()) as { certifications: CertificationRow[] }).certifications);
      }
      if (capRes.ok) {
        setCapabilities(((await capRes.json()) as { capabilities: CapabilityRow[] }).capabilities);
      }
      if (logRes.ok) setAuditLogs(((await logRes.json()) as { logs: AuditRow[] }).logs);
      if (prRes.ok) {
        const { profile } = (await prRes.json()) as {
          profile: {
            name: string;
            fullName: string;
            headline: string;
            subheadline: string;
            location: string;
            availability: string;
            email: string;
            githubUrl: string;
            linkedinUrl: string;
            cvPath: string;
            targetRoles: string[];
            bioParagraphs: string[];
          };
        };
        setProfileForm({
          name: profile.name,
          fullName: profile.fullName,
          headline: profile.headline,
          subheadline: profile.subheadline,
          location: profile.location,
          availability: profile.availability,
          email: profile.email,
          githubUrl: profile.githubUrl,
          linkedinUrl: profile.linkedinUrl,
          cvPath: profile.cvPath,
          targetRolesText: (profile.targetRoles || []).join("\n"),
          bioParagraphsText: (profile.bioParagraphs || []).join("\n\n"),
        });
      }
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void loadAll();
  }, [loadAll]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function saveArticle(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      slug: articleForm.slug.trim(),
      title: articleForm.title.trim(),
      platform: articleForm.platform,
      url: articleForm.url.trim() || `/articles/${articleForm.slug.trim()}`,
      publishedDate: articleForm.publishedDate.trim(),
      readTime: articleForm.readTime.trim() || null,
      summary: articleForm.summary.trim() || null,
      tags: articleForm.tagsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      published: articleForm.published,
      sortOrder: Number(articleForm.sortOrder) || 0,
    };

    const res = await fetch(
      editingArticleId ? `/api/articles/${editingArticleId}` : "/api/articles",
      {
        method: editingArticleId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      flash("err", err.error || "Failed to save article.");
      return;
    }
    setEditingArticleId(null);
    setArticleForm({
      slug: "",
      title: "",
      platform: "Engineering Note",
      url: "",
      publishedDate: "Dec 2026",
      readTime: "4 min read",
      summary: "",
      tagsText: "",
      published: true,
      sortOrder: 0,
    });
    flash("ok", "Article saved.");
    void loadAll();
  }

  async function saveProject(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      slug: projectForm.slug.trim(),
      name: projectForm.name.trim(),
      shortTitle: projectForm.shortTitle.trim(),
      tagline: projectForm.tagline.trim(),
      status: projectForm.status,
      category: projectForm.category,
      timeframe: projectForm.timeframe.trim(),
      audience: projectForm.audience.trim() || "Engineering & business stakeholders",
      featured: projectForm.featured,
      liveUrl: projectForm.liveUrl.trim() || null,
      liveLabel: projectForm.liveLabel.trim() || null,
      summaryPlain: projectForm.summaryPlain.trim(),
      problem: projectForm.problem.trim(),
      architectureSummary: projectForm.architectureSummary.trim(),
      stack: projectForm.stackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      coverImage: {
        src: projectForm.coverImageSrc.trim() || "/images/projects/ruirutitans-architecture.jpg",
        alt: `${projectForm.name.trim()} architecture diagram`,
        caption: `${projectForm.name.trim()} production architecture`,
        kind: "architecture" as const,
      },
      reflection: {
        challenge: "Production reliability and operational clarity.",
        lesson: "Declarative infrastructure and automated verification pay off immediately.",
        nextStep: "Expand observability and automated regression coverage.",
      },
      sortOrder: Number(projectForm.sortOrder) || 0,
    };

    const res = await fetch(
      editingProjectId ? `/api/projects/${editingProjectId}` : "/api/projects",
      {
        method: editingProjectId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      flash("err", err.error || "Failed to save project.");
      return;
    }
    setEditingProjectId(null);
    setProjectForm({
      slug: "",
      name: "",
      shortTitle: "",
      tagline: "",
      status: "Production",
      category: "Cloud-Native & DevOps",
      timeframe: "2026 – Present",
      audience: "",
      featured: true,
      liveUrl: "",
      liveLabel: "",
      summaryPlain: "",
      problem: "",
      architectureSummary: "",
      stackText: "",
      coverImageSrc: "/images/projects/ruirutitans-architecture.jpg",
      sortOrder: 0,
    });
    flash("ok", "Project saved.");
    void loadAll();
  }

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: profileForm.name,
        fullName: profileForm.fullName,
        headline: profileForm.headline,
        subheadline: profileForm.subheadline,
        location: profileForm.location,
        availability: profileForm.availability,
        email: profileForm.email,
        githubUrl: profileForm.githubUrl,
        linkedinUrl: profileForm.linkedinUrl,
        cvPath: profileForm.cvPath,
        targetRoles: profileForm.targetRolesText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        bioParagraphs: profileForm.bioParagraphsText
          .split("\n\n")
          .map((s) => s.trim())
          .filter(Boolean),
        workingPrinciples: [
          {
            title: "Operational reality first",
            detail: "Design around real workflows, accounting rules, and failure modes.",
          },
        ],
      }),
    });
    if (!res.ok) {
      flash("err", "Failed to update profile.");
      return;
    }
    flash("ok", "Profile updated.");
    void loadAll();
  }

  async function saveExperience(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(
      expForm.id ? `/api/experience/${expForm.id}` : "/api/experience",
      {
        method: expForm.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: expForm.role,
          organization: expForm.organization,
          period: expForm.period,
          summary: expForm.summary,
          highlights: expForm.highlightsText
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
          sortOrder: Number(expForm.sortOrder) || 0,
        }),
      }
    );
    if (!res.ok) {
      flash("err", "Failed to save experience.");
      return;
    }
    setExpForm({ id: null, role: "", organization: "", period: "", summary: "", highlightsText: "", sortOrder: 0 });
    flash("ok", "Experience saved.");
    void loadAll();
  }

  async function saveCertification(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(
      certForm.id ? `/api/certifications/${certForm.id}` : "/api/certifications",
      {
        method: certForm.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: certForm.name,
          issuer: certForm.issuer,
          year: certForm.year,
          badgeSrc: certForm.badgeSrc || null,
          focus: certForm.focus,
          sortOrder: Number(certForm.sortOrder) || 0,
        }),
      }
    );
    if (!res.ok) {
      flash("err", "Failed to save certification.");
      return;
    }
    setCertForm({ id: null, name: "", issuer: "", year: "2026", badgeSrc: "", focus: "", sortOrder: 0 });
    flash("ok", "Certification saved.");
    void loadAll();
  }

  async function saveCapability(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(
      capForm.id ? `/api/capabilities/${capForm.id}` : "/api/capabilities",
      {
        method: capForm.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: capForm.slug,
          title: capForm.title,
          summary: capForm.summary,
          businessValue: capForm.businessValue,
          evidenceProjects: [],
          technologies: capForm.technologiesText
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          sortOrder: Number(capForm.sortOrder) || 0,
        }),
      }
    );
    if (!res.ok) {
      flash("err", "Failed to save capability.");
      return;
    }
    setCapForm({ id: null, slug: "", title: "", summary: "", businessValue: "", technologiesText: "", sortOrder: 0 });
    flash("ok", "Capability saved.");
    void loadAll();
  }

  async function deleteEntity(endpoint: string, label: string) {
    const res = await fetch(endpoint, { method: "DELETE" });
    if (!res.ok) {
      flash("err", `Failed to delete ${label}.`);
      return;
    }
    flash("ok", `${label} deleted.`);
    void loadAll();
  }

  async function updateInquiryStatus(id: string, status: InquiryRow["status"]) {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      flash("ok", `Inquiry marked ${status}.`);
      void loadAll();
    }
  }

  const tabs: { id: TabId; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: "inquiries", label: "Inbox", icon: <Inbox className="h-4 w-4" />, count: inquiries.filter((i) => i.status === "NEW").length },
    { id: "projects", label: "Projects", icon: <FolderKanban className="h-4 w-4" />, count: projects.length },
    { id: "articles", label: "Articles", icon: <BookOpen className="h-4 w-4" />, count: articles.length },
    { id: "profile", label: "Profile", icon: <User className="h-4 w-4" /> },
    { id: "experience", label: "Experience", icon: <Briefcase className="h-4 w-4" />, count: experience.length },
    { id: "certifications", label: "Certs", icon: <Award className="h-4 w-4" />, count: certifications.length },
    { id: "capabilities", label: "Capabilities", icon: <Layers className="h-4 w-4" />, count: capabilities.length },
    { id: "audit", label: "Audit Log", icon: <ShieldCheck className="h-4 w-4" />, count: auditLogs.length },
  ];

  return (
    <div className="min-h-screen bg-background py-10">
      <div className="container space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-6 shadow-devfolio">
          <div>
            <h1 className="font-display text-2xl font-bold text-heading">
              Portfolio Full-Stack CMS
            </h1>
            <p className="text-sm text-muted-foreground">
              Signed in as <strong>{adminName}</strong> ({adminEmail})
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => void loadAll()} disabled={loading}>
              <RefreshCw className="mr-1.5 h-4 w-4" />
              Refresh
            </Button>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="mr-1.5 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>

        {notice && (
          <div
            role="status"
            className={`rounded-lg border px-4 py-3 text-sm font-medium ${
              notice.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {notice.text}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                tab === t.id
                  ? "bg-[#0078ff] text-white"
                  : "bg-white text-heading hover:bg-slate-100"
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
              {typeof t.count === "number" && (
                <span className="rounded-full bg-black/10 px-2 py-0.5 text-xs">
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {tab === "inquiries" && (
          <Card className="bg-white shadow-devfolio">
            <CardHeader>
              <CardTitle>Contact Inquiries Inbox</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {inquiries.length === 0 ? (
                <p className="text-sm text-muted-foreground">No contact inquiries yet.</p>
              ) : (
                inquiries.map((inq) => (
                  <div key={inq.id} className="rounded-lg border border-border p-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-semibold text-heading">{inq.name}</span>{" "}
                        <span className="text-sm text-muted-foreground">({inq.email})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{inq.intent}</Badge>
                        <Badge>{inq.status}</Badge>
                      </div>
                    </div>
                    <p className="text-sm text-foreground whitespace-pre-wrap">{inq.message}</p>
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      {(["NEW", "READ", "REPLIED", "ARCHIVED"] as const).map((s) => (
                        <Button
                          key={s}
                          size="sm"
                          variant={inq.status === s ? "default" : "outline"}
                          onClick={() => void updateInquiryStatus(inq.id, s)}
                        >
                          {s}
                        </Button>
                      ))}
                      <Button
                        size="sm"
                        variant="outline"
                        className="ml-auto text-red-600"
                        onClick={() => void deleteEntity(`/api/inquiries/${inq.id}`, "Inquiry")}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        )}

        {tab === "articles" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="bg-white shadow-devfolio">
              <CardHeader>
                <CardTitle>{editingArticleId ? "Edit Article" : "New Article"}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={saveArticle} className="space-y-3">
                  <Input placeholder="Slug (e.g. my-k8s-note)" value={articleForm.slug} onChange={(e) => setArticleForm({ ...articleForm, slug: e.target.value })} required />
                  <Input placeholder="Title" value={articleForm.title} onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })} required />
                  <div className="grid grid-cols-2 gap-2">
                    <Input placeholder="Platform" value={articleForm.platform} onChange={(e) => setArticleForm({ ...articleForm, platform: e.target.value })} />
                    <Input placeholder="Published Date (e.g. Dec 2026)" value={articleForm.publishedDate} onChange={(e) => setArticleForm({ ...articleForm, publishedDate: e.target.value })} required />
                  </div>
                  <Input placeholder="URL (blank = /articles/<slug>)" value={articleForm.url} onChange={(e) => setArticleForm({ ...articleForm, url: e.target.value })} />
                  <Input placeholder="Tags (comma-separated)" value={articleForm.tagsText} onChange={(e) => setArticleForm({ ...articleForm, tagsText: e.target.value })} />
                  <Textarea placeholder="Summary" rows={3} value={articleForm.summary} onChange={(e) => setArticleForm({ ...articleForm, summary: e.target.value })} />
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={articleForm.published} onChange={(e) => setArticleForm({ ...articleForm, published: e.target.checked })} />
                    Published
                  </label>
                  <Button type="submit" className="gap-2 bg-[#0078ff] text-white">
                    <Save className="h-4 w-4" /> Save Article
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-devfolio">
              <CardHeader><CardTitle>Existing Articles ({articles.length})</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {articles.map((a) => (
                  <div key={a.id} className="flex items-start justify-between gap-3 rounded-lg border p-3">
                    <div>
                      <p className="font-semibold text-heading">{a.title}</p>
                      <p className="text-xs text-muted-foreground">{a.platform} · {a.publishedDate} · {a.published ? "Published" : "Draft"}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <Button size="sm" variant="outline" onClick={() => {
                        setEditingArticleId(a.id);
                        setArticleForm({
                          slug: a.slug,
                          title: a.title,
                          platform: a.platform,
                          url: a.url,
                          publishedDate: a.publishedDate,
                          readTime: a.readTime || "",
                          summary: a.summary || "",
                          tagsText: (a.tags || []).join(", "),
                          published: a.published,
                          sortOrder: a.sortOrder,
                        });
                      }}>Edit</Button>
                      <Button size="sm" variant="outline" className="text-red-600" onClick={() => void deleteEntity(`/api/articles/${a.id}`, "Article")}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {tab === "projects" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="bg-white shadow-devfolio">
              <CardHeader><CardTitle>{editingProjectId ? "Edit Project" : "New Project"}</CardTitle></CardHeader>
              <CardContent>
                <form onSubmit={saveProject} className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <Input placeholder="Slug" value={projectForm.slug} onChange={(e) => setProjectForm({ ...projectForm, slug: e.target.value })} required />
                    <Input placeholder="Name" value={projectForm.name} onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })} required />
                  </div>
                  <Input placeholder="Short Title" value={projectForm.shortTitle} onChange={(e) => setProjectForm({ ...projectForm, shortTitle: e.target.value })} required />
                  <Input placeholder="Tagline" value={projectForm.tagline} onChange={(e) => setProjectForm({ ...projectForm, tagline: e.target.value })} required />
                  <div className="grid grid-cols-2 gap-2">
                    <Input placeholder="Live URL" value={projectForm.liveUrl} onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })} />
                    <Input placeholder="Timeframe" value={projectForm.timeframe} onChange={(e) => setProjectForm({ ...projectForm, timeframe: e.target.value })} />
                  </div>
                  <Textarea placeholder="Plain summary" rows={2} value={projectForm.summaryPlain} onChange={(e) => setProjectForm({ ...projectForm, summaryPlain: e.target.value })} required />
                  <Textarea placeholder="Problem statement" rows={2} value={projectForm.problem} onChange={(e) => setProjectForm({ ...projectForm, problem: e.target.value })} required />
                  <Textarea placeholder="Architecture summary" rows={2} value={projectForm.architectureSummary} onChange={(e) => setProjectForm({ ...projectForm, architectureSummary: e.target.value })} required />
                  <Input placeholder="Stack (comma-separated)" value={projectForm.stackText} onChange={(e) => setProjectForm({ ...projectForm, stackText: e.target.value })} />
                  <Button type="submit" className="gap-2 bg-[#0078ff] text-white">
                    <Plus className="h-4 w-4" /> Save Project
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-devfolio">
              <CardHeader><CardTitle>Existing Projects ({projects.length})</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {projects.map((p) => (
                  <div key={p.id} className="flex items-start justify-between gap-3 rounded-lg border p-3">
                    <div>
                      <p className="font-semibold text-heading">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.category} · {p.status} · /{p.slug}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <Button size="sm" variant="outline" onClick={() => {
                        setEditingProjectId(p.id);
                        setProjectForm({
                          slug: p.slug,
                          name: p.name,
                          shortTitle: p.shortTitle,
                          tagline: p.tagline,
                          status: p.status,
                          category: p.category,
                          timeframe: p.timeframe,
                          audience: p.audience,
                          featured: p.featured,
                          liveUrl: p.liveUrl || "",
                          liveLabel: p.liveLabel || "",
                          summaryPlain: p.summaryPlain,
                          problem: p.problem,
                          architectureSummary: p.architectureSummary,
                          stackText: (p.stack || []).join(", "),
                          coverImageSrc: p.coverImage?.src || "/images/projects/ruirutitans-architecture.jpg",
                          sortOrder: p.sortOrder,
                        });
                      }}>Edit</Button>
                      <Button size="sm" variant="outline" className="text-red-600" onClick={() => void deleteEntity(`/api/projects/${p.id}`, "Project")}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {tab === "profile" && (
          <Card className="bg-white shadow-devfolio">
            <CardHeader><CardTitle>Profile Settings</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={saveProfile} className="space-y-3 max-w-2xl">
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="Display Name" value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} required />
                  <Input placeholder="Full Name" value={profileForm.fullName} onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })} required />
                </div>
                <Input placeholder="Headline" value={profileForm.headline} onChange={(e) => setProfileForm({ ...profileForm, headline: e.target.value })} required />
                <Textarea placeholder="Subheadline" rows={2} value={profileForm.subheadline} onChange={(e) => setProfileForm({ ...profileForm, subheadline: e.target.value })} required />
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="Location" value={profileForm.location} onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })} required />
                  <Input placeholder="Email" value={profileForm.email} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} required />
                </div>
                <Input placeholder="Availability" value={profileForm.availability} onChange={(e) => setProfileForm({ ...profileForm, availability: e.target.value })} required />
                <Textarea placeholder="Target Roles (one per line)" rows={3} value={profileForm.targetRolesText} onChange={(e) => setProfileForm({ ...profileForm, targetRolesText: e.target.value })} />
                <Textarea placeholder="Bio Paragraphs (separate with blank line)" rows={4} value={profileForm.bioParagraphsText} onChange={(e) => setProfileForm({ ...profileForm, bioParagraphsText: e.target.value })} />
                <Button type="submit" className="gap-2 bg-[#0078ff] text-white"><Save className="h-4 w-4" /> Save Profile</Button>
              </form>
            </CardContent>
          </Card>
        )}

        {tab === "experience" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="bg-white shadow-devfolio">
              <CardHeader><CardTitle>{expForm.id ? "Edit Experience" : "Add Experience"}</CardTitle></CardHeader>
              <CardContent>
                <form onSubmit={saveExperience} className="space-y-3">
                  <Input placeholder="Role" value={expForm.role} onChange={(e) => setExpForm({ ...expForm, role: e.target.value })} required />
                  <div className="grid grid-cols-2 gap-2">
                    <Input placeholder="Organization" value={expForm.organization} onChange={(e) => setExpForm({ ...expForm, organization: e.target.value })} required />
                    <Input placeholder="Period" value={expForm.period} onChange={(e) => setExpForm({ ...expForm, period: e.target.value })} required />
                  </div>
                  <Textarea placeholder="Summary" rows={2} value={expForm.summary} onChange={(e) => setExpForm({ ...expForm, summary: e.target.value })} required />
                  <Textarea placeholder="Highlights (one per line)" rows={3} value={expForm.highlightsText} onChange={(e) => setExpForm({ ...expForm, highlightsText: e.target.value })} />
                  <Button type="submit" className="bg-[#0078ff] text-white">Save Experience</Button>
                </form>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-devfolio">
              <CardHeader><CardTitle>Experience ({experience.length})</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {experience.map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-2 rounded-lg border p-3">
                    <div>
                      <p className="font-semibold text-heading">{item.role}</p>
                      <p className="text-xs text-muted-foreground">{item.organization} · {item.period}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <Button size="sm" variant="outline" onClick={() => setExpForm({ id: item.id, role: item.role, organization: item.organization, period: item.period, summary: item.summary, highlightsText: (item.highlights || []).join("\n"), sortOrder: item.sortOrder })}>Edit</Button>
                      <Button size="sm" variant="outline" className="text-red-600" onClick={() => void deleteEntity(`/api/experience/${item.id}`, "Experience")}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {tab === "certifications" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="bg-white shadow-devfolio">
              <CardHeader><CardTitle>{certForm.id ? "Edit Certification" : "Add Certification"}</CardTitle></CardHeader>
              <CardContent>
                <form onSubmit={saveCertification} className="space-y-3">
                  <Input placeholder="Name" value={certForm.name} onChange={(e) => setCertForm({ ...certForm, name: e.target.value })} required />
                  <div className="grid grid-cols-2 gap-2">
                    <Input placeholder="Issuer" value={certForm.issuer} onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })} required />
                    <Input placeholder="Year" value={certForm.year} onChange={(e) => setCertForm({ ...certForm, year: e.target.value })} required />
                  </div>
                  <Input placeholder="Badge Image Path (optional)" value={certForm.badgeSrc} onChange={(e) => setCertForm({ ...certForm, badgeSrc: e.target.value })} />
                  <Textarea placeholder="Focus" rows={2} value={certForm.focus} onChange={(e) => setCertForm({ ...certForm, focus: e.target.value })} required />
                  <Button type="submit" className="bg-[#0078ff] text-white">Save Certification</Button>
                </form>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-devfolio">
              <CardHeader><CardTitle>Certifications ({certifications.length})</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {certifications.map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-2 rounded-lg border p-3">
                    <div>
                      <p className="font-semibold text-heading">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.issuer} · {item.year}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <Button size="sm" variant="outline" onClick={() => setCertForm({ id: item.id, name: item.name, issuer: item.issuer, year: item.year, badgeSrc: item.badgeSrc || "", focus: item.focus, sortOrder: item.sortOrder })}>Edit</Button>
                      <Button size="sm" variant="outline" className="text-red-600" onClick={() => void deleteEntity(`/api/certifications/${item.id}`, "Certification")}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {tab === "capabilities" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="bg-white shadow-devfolio">
              <CardHeader><CardTitle>{capForm.id ? "Edit Capability" : "Add Capability"}</CardTitle></CardHeader>
              <CardContent>
                <form onSubmit={saveCapability} className="space-y-3">
                  <Input placeholder="Slug" value={capForm.slug} onChange={(e) => setCapForm({ ...capForm, slug: e.target.value })} required />
                  <Input placeholder="Title" value={capForm.title} onChange={(e) => setCapForm({ ...capForm, title: e.target.value })} required />
                  <Textarea placeholder="Summary" rows={2} value={capForm.summary} onChange={(e) => setCapForm({ ...capForm, summary: e.target.value })} required />
                  <Textarea placeholder="Business Value" rows={2} value={capForm.businessValue} onChange={(e) => setCapForm({ ...capForm, businessValue: e.target.value })} required />
                  <Input placeholder="Technologies (comma-separated)" value={capForm.technologiesText} onChange={(e) => setCapForm({ ...capForm, technologiesText: e.target.value })} />
                  <Button type="submit" className="bg-[#0078ff] text-white">Save Capability</Button>
                </form>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-devfolio">
              <CardHeader><CardTitle>Capabilities ({capabilities.length})</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {capabilities.map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-2 rounded-lg border p-3">
                    <div>
                      <p className="font-semibold text-heading">{item.title}</p>
                      <p className="text-xs text-muted-foreground">/{item.slug}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <Button size="sm" variant="outline" onClick={() => setCapForm({ id: item.id, slug: item.slug, title: item.title, summary: item.summary, businessValue: item.businessValue, technologiesText: (item.technologies || []).join(", "), sortOrder: item.sortOrder })}>Edit</Button>
                      <Button size="sm" variant="outline" className="text-red-600" onClick={() => void deleteEntity(`/api/capabilities/${item.id}`, "Capability")}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {tab === "audit" && (
          <Card className="bg-white shadow-devfolio">
            <CardHeader><CardTitle>Security & Mutation Audit Log (Latest 50)</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {auditLogs.length === 0 ? (
                <p className="text-sm text-muted-foreground">No audit entries yet.</p>
              ) : (
                auditLogs.map((log) => (
                  <div key={log.id} className="flex flex-wrap items-center justify-between gap-2 rounded border px-3 py-2 text-xs">
                    <span>
                      <strong>{log.action}</strong> {log.entityType} ({log.entityId}) by{" "}
                      <code>{log.actorEmail}</code>
                    </span>
                    <span className="font-mono text-muted-foreground">
                      {log.ipAddress || "local"} · {new Date(log.createdAt).toLocaleString()}
                    </span>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
