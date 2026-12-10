"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!password.trim()) {
      setError("Please enter the administrator password.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        setError(result.message || "Invalid admin password. Please try again.");
        setIsLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("An unexpected error occurred. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand/80 transition-colors hover:text-brand"
      >
        <span aria-hidden="true">&larr;</span>
        Back to Home
      </Link>

      <div className="mt-4">
        <h1 className="text-3xl font-bold tracking-tight text-brand sm:text-4xl">
          Admin Portal Login
        </h1>
        <p className="mt-3 text-base leading-relaxed text-brand/85 sm:text-lg">
          Authenticate with the administrator password to manage blood requests and donor directory.
        </p>
      </div>

      <div className="mt-8">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-cream-border bg-cream-soft p-6 sm:p-10 shadow-sm"
        >
          <h2 className="text-xl font-bold text-brand sm:text-2xl">
            Administrator Authentication
          </h2>

          <p className="mt-2 text-sm text-brand/75">
            This area is restricted to authorized BloodLink administrators.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-2xl border border-urgent/30 bg-cream px-4 py-3 text-sm font-medium text-urgent"
            >
              {error}
            </div>
          )}

          <div className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-brand sm:text-base"
              >
                Password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter admin password"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "admin-password-error" : undefined}
                className="mt-2 block w-full rounded-2xl border border-cream-border bg-cream px-4 py-3.5 text-base text-brand placeholder:text-brand/45 focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
              {error && (
                <p
                  id="admin-password-error"
                  className="mt-1.5 text-sm font-medium text-urgent"
                >
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading || !password}
              className="inline-flex w-full items-center justify-center rounded-2xl bg-brand px-6 py-3.5 text-base font-semibold text-cream transition-colors hover:bg-brand-hover focus:outline-none focus:ring-2 focus:ring-brand/30 disabled:opacity-70 cursor-pointer"
            >
              {isLoading ? "Signing in..." : "Sign in to Admin"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
