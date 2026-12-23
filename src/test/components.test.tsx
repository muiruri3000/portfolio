import React from "react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ContactForm } from "@/features/contact/ContactForm";
import { AdminLoginForm } from "@/features/admin/AdminLoginForm";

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
