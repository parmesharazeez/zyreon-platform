"use client";
import { SignInButton, SignUpButton, SignOutButton } from "@clerk/nextjs";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function Exit() {
  return (
    <SignOutButton redirectUrl="/login">
      <button className="underline cursor-pointer">Sign out</button>
    </SignOutButton>
  );
}
export function Access({
  signed = false,
  invite,
  denied = false,
  configured = true,
}: {
  signed?: boolean;
  invite?: string;
  denied?: boolean;
  configured?: boolean;
}) {
  const router = useRouter();
  const next = invite ? "/invite/" + invite : "/app";
  const [status, setStatus] = useState("");
  async function redeem() {
    setStatus("Checking your invitation…");
    try {
      const res = await fetch("/api/platform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ op: "redeem", token: invite }),
      });
      if (res.ok) router.replace("/app");
      else setStatus((await res.json()).error);
    } catch {
      setStatus("Unable to verify. Please try again.");
    }
  }
  return (
    <section className="signpage">
      <div className="signbox">
        <Link className="eyeline" href="/">
          Zyreon
        </Link>
        <h1>
          {denied
            ? "Access restricted"
            : invite
              ? "Join your team"
              : signed
                ? "You’re signed in"
                : "Welcome back"}
        </h1>
        <p>
          {denied
            ? "Only the founder can access this page. Open your own workspace below."
            : invite
              ? "Use the email address on your invitation."
              : signed
                ? "Continue to your workspace to review the latest updates."
                : "Sign in to review work, share feedback and track your project."}
        </p>
        {!configured ? (
          <p>Sign-in is unavailable in this environment.</p>
        ) : signed ? (
          <>
            {invite ? (
              <button className="btn w-full" onClick={redeem}>
                Accept invitation
              </button>
            ) : (
              <Link className="btn w-full" href="/app">
                Open workspace <ArrowUpRight size={16} />
              </Link>
            )}
            <div className="mt-4 small">
              <Exit />
            </div>
          </>
        ) : (
          <>
            <SignInButton
              mode="modal"
              forceRedirectUrl={next}
              signUpForceRedirectUrl={next}
            >
              <button className="btn w-full">
                Sign in <ArrowUpRight size={16} />
              </button>
            </SignInButton>
            <SignUpButton
              mode="modal"
              forceRedirectUrl={next}
              signInForceRedirectUrl={next}
            >
              <button className="btn btn--ghost mt-3 w-full">
                Create an account
              </button>
            </SignUpButton>
          </>
        )}
        <p role="status" className="small mt-3">
          {status}
        </p>
        {!signed && (
          <p className="signhelp">
            First visit? Create an account with the email on your invitation or
            your founder email.
          </p>
        )}
        <Link href="/demo?view=client" className="textlink">
          Explore a fictional workspace <ArrowUpRight size={15} />
        </Link>
      </div>
    </section>
  );
}
