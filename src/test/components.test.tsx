import React from "react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ContactForm } from "@/features/contact/ContactForm";
import { AdminLoginForm } from "@/features/admin/AdminLoginForm";
import { SmartImage } from "@/components/common/SmartImage";
import { HeroSection } from "@/features/home/HeroSection";
import { FaqSection } from "@/features/home/FaqSection";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
import { AboutProfileSection } from "@/features/home/AboutProfileSection";
import { PortfolioSection } from "@/features/home/PortfolioSection";
import { ProtectedEmailLink } from "@/components/common/ProtectedEmail";

const pushMock = vi.fn();
const refreshMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock, refresh: refreshMock }),
}));

describe("Component Tests: ContactForm", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("shows validation errors when submitted empty", async () => {
    render(<ContactForm />);
    fireEvent.click(screen.getByRole("button", { name: /send/i }));

    expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/at least 15 characters/i)).toBeInTheDocument();
  });

  it("submits valid inquiry to /api/contact and displays success message", async () => {
    const fetchSpy = vi.spyOn(global, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ inquiry: { id: "inq-1", status: "NEW" } }), {
        status: 201,
        headers: { "Content-Type": "application/json" },
      })
    );

    render(<ContactForm />);
    fireEvent.change(screen.getByLabelText(/your name/i), {
      target: { value: "Grace Wanjiku" },
    });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: "grace@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "Interested in collaborating on a multi-tenant Kubernetes platform." },
    });

    fireEvent.click(screen.getByRole("button", { name: /send/i }));

    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledWith(
        "/api/contact",
        expect.objectContaining({ method: "POST" })
      );
    });
    expect(await screen.findByText(/your enquiry has been saved/i)).toBeInTheDocument();
  });

  it("displays rate-limit error feedback when server returns 429", async () => {
    vi.spyOn(global, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({ error: "Too many messages submitted. Please wait a few minutes." }),
        { status: 429, headers: { "Content-Type": "application/json" } }
      )
    );

    render(<ContactForm />);
    fireEvent.change(screen.getByLabelText(/your name/i), {
      target: { value: "Grace Wanjiku" },
    });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: "grace@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "Testing rate-limit handling on the public contact form." },
    });
    fireEvent.click(screen.getByRole("button", { name: /send/i }));

    expect(await screen.findByText(/too many messages submitted/i)).toBeInTheDocument();
  });
});

describe("Component Tests: AdminLoginForm", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    pushMock.mockReset();
    refreshMock.mockReset();
  });

  it("validates minimum password length client-side", async () => {
    render(<AdminLoginForm />);
    fireEvent.change(screen.getByLabelText(/admin email/i), {
      target: { value: "admin@muiruri.top" },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: "short" },
    });
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/at least 8 characters/i);
  });

  it("displays 401 server error on invalid credentials", async () => {
    vi.spyOn(global, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ error: "Invalid email or password." }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      })
    );

    render(<AdminLoginForm />);
    fireEvent.change(screen.getByLabelText(/admin email/i), {
      target: { value: "admin@muiruri.top" },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: "WrongPassword123!" },
    });
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/invalid email or password/i);
  });
});

describe("Component Tests: SmartImage & Hero LCP Optimization", () => {
  it("renders WebP <picture> source and intrinsic width/height for manifest images", () => {
    const { container } = render(
      <SmartImage
        src="/images/projects/rentflow-mcp-architecture.png"
        alt="RentFlow MCP Architecture"
      />
    );

    const source = container.querySelector('source[type="image/webp"]');
    expect(source).not.toBeNull();
    expect(source).toHaveAttribute(
      "srcset",
      "/images/projects/rentflow-mcp-architecture.webp"
    );

    const img = screen.getByRole("img", { name: "RentFlow MCP Architecture" });
    expect(img).toHaveAttribute("width", "1536");
    expect(img).toHaveAttribute("height", "1024");
    expect(img).toHaveAttribute("loading", "lazy");
    expect(img).toHaveAttribute("decoding", "async");
  });

  it("sets eager loading and high fetchPriority when priority is true", () => {
    render(
      <SmartImage
        src="/images/projects/rentflow-architecture.jpg"
        alt="Priority Architecture"
        priority
      />
    );

    const img = screen.getByRole("img", { name: "Priority Architecture" });
    expect(img).toHaveAttribute("loading", "eager");
    expect(img).toHaveAttribute("fetchpriority", "high");
  });

  it("renders HeroSection server heading without eager background image requests", () => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: true,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    });

    const { container } = render(<HeroSection />);
    expect(
      screen.getByRole("heading", { level: 1, name: /i am joseph muiruri/i })
    ).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
  });

  it("removes hidden ScrollToTopButton from keyboard Tab order when at top of page", () => {
    Object.defineProperty(window, "scrollY", { writable: true, value: 0 });
    const { container } = render(<ScrollToTopButton />);
    const btn = container.querySelector("button");
    expect(btn).toHaveAttribute("tabindex", "-1");
    expect(btn).toHaveAttribute("aria-hidden", "true");
  });

  it("wires WAI-ARIA aria-controls and role='region' on FaqSection disclosures", () => {
    render(<FaqSection />);
    const firstTrigger = screen.getByRole("button", {
      name: /what roles and engagement models/i,
    });
    expect(firstTrigger).toHaveAttribute("aria-expanded", "true");
    expect(firstTrigger).toHaveAttribute("aria-controls", "faq-panel-0");
    expect(screen.getByRole("region")).toHaveAttribute("id", "faq-panel-0");
  });

  it("ensures every <dl> direct child in AboutProfileSection contains strictly <dt> and <dd>", () => {
    const { container } = render(<AboutProfileSection />);
    const dls = container.querySelectorAll("dl");
    expect(dls.length).toBeGreaterThan(0);

    for (const dl of Array.from(dls)) {
      for (const child of Array.from(dl.children)) {
        expect(child.tagName).toBe("DIV");
        const tags = Array.from(child.children).map((c) => c.tagName);
        expect(tags).toEqual(["DT", "DD"]);
      }
    }
  });

  it("filters server-rendered PortfolioSection cards via data-portfolio-filter", () => {
    const { container } = render(<PortfolioSection />);
    const wrapper = container.querySelector("[data-portfolio-filter]");
    expect(wrapper).toHaveAttribute("data-portfolio-filter", "all");

    fireEvent.click(screen.getByRole("button", { name: /^production$/i }));
    expect(wrapper).toHaveAttribute("data-portfolio-filter", "Production");
  });

  it("upgrades ProtectedEmailLink href to mailto: after client mount while rendering full email visually", async () => {
    const { container } = render(
      <ProtectedEmailLink user="joseph.m.muiruri094" domain="gmail.com" />
    );
    expect(container.textContent).toBe("joseph.m.muiruri094@gmail.com");
    const link = container.querySelector("a");
    await waitFor(() => {
      expect(link).toHaveAttribute("href", "mailto:joseph.m.muiruri094@gmail.com");
    });
  });
});
