"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getClientSession } from "../lib/session";

export default function ProtectedShell({
  title,
  description,
  allowedRoles,
  children
}) {
  const [session, setSession] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    getClientSession().then((currentSession) => {
      setSession(currentSession);
      setLoaded(true);
    });
  }, []);

  const roleAllowed = useMemo(() => {
    if (!session) return false;
    if (!allowedRoles?.length) return true;
    return allowedRoles.includes(session.role);
  }, [allowedRoles, session]);

  if (!loaded) {
    return (
      <section className="brand-page-shell brand-page-flow">
        <h2 className="section-title">Loading...</h2>
      </section>
    );
  }

  if (!session) {
    return (
      <section className="brand-page-shell brand-page-flow">
        <div className="access-card">
          <h2>{title || "Sign in to continue"}</h2>
          {description ? <p>{description}</p> : null}
          <p>Sign in to continue.</p>
          <div className="hero-actions">
            <Link href="/account" className="btn">Go to Account</Link>
            <Link href="/" className="btn btn-outline">Back to Home</Link>
          </div>
        </div>
      </section>
    );
  }

  if (!roleAllowed) {
    return (
      <section className="brand-page-shell brand-page-flow">
        <div className="access-card">
          <h2>This area is for approved accounts</h2>
          <p>Your current account does not have access to this area.</p>
          <div className="hero-actions">
            <Link href="/account" className="btn">Switch Account</Link>
            <Link href="/" className="btn btn-outline">Back to Home</Link>
          </div>
        </div>
      </section>
    );
  }

  return <>{children}</>;
}
