"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { getClientSession } from "../lib/session";

const roleDescriptions = {
  customer: "Shop products and keep your order history in one place.",
  farmer: "Review your records, invoices, and farm orders."
};

const publicRoles = ["customer", "farmer"];

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

function getSafeNextPath(nextPath) {
  if (!nextPath) return "";
  if (!nextPath.startsWith("/")) return "";
  if (nextPath.startsWith("//")) return "";
  return nextPath;
}

function getInitialMode(modeParam, hasNextPath) {
  if (modeParam === "signin") return "signin";
  if (modeParam === "create") return "create";
  return hasNextPath ? "signin" : "create";
}

function getApiError(payload, fallback) {
  if (!payload) return fallback;
  if (typeof payload.error === "string") return payload.error;

  if (payload.error?.formErrors?.length) {
    return payload.error.formErrors.join("; ");
  }

  if (payload.error?.fieldErrors) {
    const parts = Object.values(payload.error.fieldErrors)
      .flat()
      .filter(Boolean);

    if (parts.length) {
      return parts.join("; ");
    }
  }

  return fallback;
}

export default function AccountClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [session, setSession] = useState(null);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const nextPath = getSafeNextPath(searchParams.get("next"));
  const modeParam = searchParams.get("mode");
  const [authMode, setAuthMode] = useState(getInitialMode(modeParam, Boolean(nextPath)));
  const displayNameInputRef = useRef(null);
  const emailInputRef = useRef(null);

  useEffect(() => {
    setAuthMode(getInitialMode(modeParam, Boolean(nextPath)));
  }, [modeParam, nextPath]);

  useEffect(() => {
    getClientSession().then(setSession);
  }, []);

  useEffect(() => {
    if (authMode === "signin") {
      emailInputRef.current?.focus();
      return;
    }

    displayNameInputRef.current?.focus();
  }, [authMode]);

  async function handleCreateAccount(event) {
    event.preventDefault();

    const cleanName = displayName.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanName || !cleanEmail || password.length < 8) return;

    try {
      setIsSubmitting(true);
      setMessage("");

      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
          fullName: cleanName,
          email: cleanEmail,
          password,
          role
        })
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(getApiError(payload, "Unable to create account."));
      }

      setSession(payload);
      setMessage("Account created and signed in successfully.");

      if (nextPath) {
        router.push(nextPath);
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to create account right now.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSignIn(event) {
    event.preventDefault();

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) return;

    try {
      setIsSubmitting(true);
      setMessage("");

      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
          email: cleanEmail,
          password
        })
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(getApiError(payload, "Unable to sign in."));
      }

      setSession(payload);
      setMessage("Signed in successfully.");

      if (nextPath) {
        router.push(nextPath);
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to sign in right now.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSignOut() {
    await fetch(`${API_BASE_URL}/api/auth/logout`, {
      method: "POST",
      credentials: "include"
    });

    setSession(null);
  }

  return (
    <section className="brand-page-shell brand-page-flow">
      <div className="page-hero compact-hero">
        <div className="page-hero__content">
          <p className="eyebrow">Account</p>
          <h2>Create account or sign in</h2>
          <p>Your details stay linked to your account, and your cart stays saved while you continue.</p>
        </div>
      </div>

      <div className="split-panel">
        <article className="access-card">
          <h3>Create account or sign in</h3>
          {nextPath ? (
            <p className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              Sign in to continue checkout.
            </p>
          ) : null}
          <div className="mb-4 flex gap-2">
            <button
              type="button"
              className={authMode === "create" ? "btn" : "btn btn-outline"}
              onClick={() => setAuthMode("create")}
              disabled={isSubmitting}
            >
              Create Account
            </button>
            <button
              type="button"
              className={authMode === "signin" ? "btn" : "btn btn-outline"}
              onClick={() => setAuthMode("signin")}
              disabled={isSubmitting}
            >
              Sign In
            </button>
          </div>

          <form className="space-y-4" onSubmit={authMode === "signin" ? handleSignIn : handleCreateAccount}>
            <div>
              <label className="block text-sm font-semibold text-slate-700" htmlFor="display-name">
                Name
              </label>
              <input
                id="display-name"
                ref={displayNameInputRef}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                type="text"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="Enter your name"
                disabled={authMode === "signin"}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                ref={emailInputRef}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Use at least 8 characters"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700" htmlFor="role">
                Account type
              </label>
              <select
                id="role"
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                value={role}
                onChange={(event) => setRole(event.target.value)}
                disabled={authMode === "signin"}
              >
                {publicRoles.map((roleOption) => (
                  <option key={roleOption} value={roleOption}>
                    {roleOption}
                  </option>
                ))}
              </select>
              {authMode === "create" ? (
                <p className="mt-2 text-sm text-slate-600">{roleDescriptions[role]}</p>
              ) : (
                <p className="mt-2 text-sm text-slate-600">Choose the account type that fits how you buy from us.</p>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <button className="btn" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Working..." : authMode === "signin" ? "Sign In" : "Create Account"}
              </button>
            </div>
          </form>

          {message ? <p className="mt-4 text-sm text-slate-600">{message}</p> : null}
        </article>

        <article className="access-card">
          <h3>Current session</h3>
          {session ? (
            <div className="space-y-3 text-sm text-slate-700">
              <p><strong>Name:</strong> {session.displayName}</p>
              <p><strong>Email:</strong> {session.email}</p>
              <p><strong>Account type:</strong> {session.role}</p>
              <p><strong>Account reference:</strong> {session.userId}</p>
              <div className="hero-actions">
                <button className="btn btn-outline" type="button" onClick={handleSignOut}>Sign Out</button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-600">No active session yet.</p>
          )}

          {session ? (
            <div className="hero-actions">
              <Link href="/portal" className="btn btn-outline">Continue</Link>
              <Link href="/dashboard" className="btn btn-outline">Open Account Summary</Link>
            </div>
          ) : null}
        </article>
      </div>
    </section>
  );
}
