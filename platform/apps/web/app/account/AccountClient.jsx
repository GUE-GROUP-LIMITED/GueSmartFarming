"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { getClientSession } from "../lib/session";
import { IconArrow } from "../components/GueIcons";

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
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [isChangingPassword, setIsChangingPassword] = useState(false);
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
      } else if (payload.role === "admin") {
        router.push("/admin");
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
      } else if (payload.role === "admin") {
        router.push("/admin");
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

  async function handlePasswordChange(event) {
    event.preventDefault();
    setIsChangingPassword(true);
    setPasswordMessage("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/password`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(getApiError(payload, "Unable to update password."));
      setCurrentPassword("");
      setNewPassword("");
      setPasswordMessage("Password updated successfully.");
    } catch (error) {
      setPasswordMessage(error instanceof Error ? error.message : "Unable to update password.");
    } finally {
      setIsChangingPassword(false);
    }
  }

  return (
    <section className="brand-page-shell">
      <div className="sec" style={{ paddingTop: 0, marginBottom: "2rem" }}>
        <span className="tag">Account</span>
        <h1>Create account or sign in</h1>
        <p className="brand-page-copy" style={{ margin: "14px auto 0", maxWidth: "44rem" }}>
          Your details stay linked to your account, and your cart stays saved while you continue.
        </p>
      </div>

      <div className="contact" style={{ marginTop: 0, gridTemplateColumns: "1fr 1.5fr" }}>
        <div className="gt">
          <Link className="logo" href="/">
            <Image src="/logo-optimized.png" alt="Gue Smart Farming logo" width={38} height={48} />
            GUE <em>Smart Farming</em>
          </Link>
          <h2>Your farm account</h2>
          <p>
            Track orders, manage your farmer profile, view invoices, and reorder feed and
            fertilizer — all in one place.
          </p>
          {session ? (
            <span className="session-chip">
              <i /> Signed in as {session.displayName}
            </span>
          ) : (
            <span className="session-chip" style={{ color: "var(--muted)" }}>
              <i style={{ background: "var(--muted)" }} /> Not signed in
            </span>
          )}
        </div>

        <article className="access-card" style={{ padding: "1.9rem" }}>
          <div className="auth-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={authMode === "create"}
              className={`auth-tab${authMode === "create" ? " on" : ""}`}
              onClick={() => setAuthMode("create")}
              disabled={isSubmitting}
            >
              Create Account
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={authMode === "signin"}
              className={`auth-tab${authMode === "signin" ? " on" : ""}`}
              onClick={() => setAuthMode("signin")}
              disabled={isSubmitting}
            >
              Sign In
            </button>
          </div>

          {nextPath ? (
            <p className="auth-note">Sign in to continue checkout.</p>
          ) : null}

          <form onSubmit={authMode === "signin" ? handleSignIn : handleCreateAccount}>
            <div style={{ display: "grid", gap: "1rem" }}>
              <div className="auth-field">
                <label htmlFor="display-name">Name</label>
                <input
                  id="display-name"
                  ref={displayNameInputRef}
                  type="text"
                  value={displayName}
                  onChange={(event) => setDisplayName(event.target.value)}
                  placeholder="Enter your name"
                  disabled={authMode === "signin"}
                />
              </div>

              <div className="auth-field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  ref={emailInputRef}
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email"
                />
              </div>

              <div className="auth-field">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Use at least 8 characters"
                />
              </div>

              <div className="auth-field">
                <label htmlFor="role">Account type</label>
                <div className="role-chips" role="radiogroup" aria-label="Account type">
                  {publicRoles.map((roleOption) => (
                    <button
                      key={roleOption}
                      type="button"
                      role="radio"
                      aria-checked={role === roleOption}
                      className={`role-chip${role === roleOption ? " on" : ""}`}
                      onClick={() => setRole(roleOption)}
                      disabled={authMode === "signin"}
                    >
                      {roleOption === "customer" ? "Customer" : "Farmer"}
                    </button>
                  ))}
                </div>
                {authMode === "create" ? (
                  <p style={{ margin: 0, fontSize: "12.5px", color: "var(--muted)" }}>
                    {roleDescriptions[role]}
                  </p>
                ) : (
                  <p style={{ margin: 0, fontSize: "12.5px", color: "var(--muted)" }}>
                    Choose the account type that fits how you buy from us.
                  </p>
                )}
              </div>

              <button
                className="btn l"
                type="submit"
                disabled={isSubmitting}
                style={{ width: "100%", height: 46, fontSize: 14 }}
              >
                {isSubmitting
                  ? "Working..."
                  : authMode === "signin"
                    ? "Sign In"
                    : "Create Account"}
              </button>
            </div>
          </form>

          {message ? (
            <p className={message.toLowerCase().includes("success") || message.toLowerCase().includes("signed in") ? "auth-success" : "auth-error"}>
              {message}
            </p>
          ) : null}
        </article>
      </div>

      {session ? (
        <div className="contact" style={{ marginTop: "1.5rem", gridTemplateColumns: "1fr 1.5fr" }}>
          <div className="gt">
            <h2>Signed in</h2>
            <p>
              <strong>{session.displayName}</strong> · {session.email} · {session.role}
            </p>
            <button className="btn btn-outline" type="button" onClick={handleSignOut}>
              Sign Out
            </button>
          </div>
          <div className="cols" style={{ alignItems: "center" }}>
            <div>
              <h4>Account reference</h4>
              <p style={{ fontSize: "12.5px", color: "var(--muted)" }}>{session.userId}</p>
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {session.role === "admin" ? <Link className="btn l" href="/admin">Open Admin Dashboard <b><IconArrow /></b></Link> : null}
              <Link className="btn l" href="/portal">Open Farmer Portal <b><IconArrow /></b></Link>
              <Link className="btn d" href="/dashboard">Account Summary</Link>
            </div>
          </div>
        </div>
      ) : null}

      {session ? (
        <section className="access-card" style={{ maxWidth: "38rem", margin: "1.5rem auto 0" }}>
          <h2 className="section-title">Change password</h2>
          <p className="section-copy">Use your current password to set a new password for this account.</p>
          <form onSubmit={handlePasswordChange} style={{ display: "grid", gap: "1rem", marginTop: "1rem" }}>
            <div className="auth-field">
              <label htmlFor="current-password">Current password</label>
              <input id="current-password" type="password" autoComplete="current-password" minLength={1} maxLength={200} required value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} />
            </div>
            <div className="auth-field">
              <label htmlFor="new-password">New password</label>
              <input id="new-password" type="password" autoComplete="new-password" minLength={8} maxLength={200} required value={newPassword} onChange={(event) => setNewPassword(event.target.value)} />
            </div>
            <button className="btn l" type="submit" disabled={isChangingPassword}>{isChangingPassword ? "Updating…" : "Update password"}</button>
          </form>
          {passwordMessage ? <p className={passwordMessage.includes("successfully") ? "auth-success" : "auth-error"} role="status">{passwordMessage}</p> : null}
        </section>
      ) : null}
    </section>
  );
}
