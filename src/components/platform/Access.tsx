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
    <section className="wrap band">
      <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] items-center">
        <div>
          <p className="label">Zyreon / Workspace</p>
          <h1>
            {denied ? (
              "Access restricted."
            ) : invite ? (
              <>
                Join your <span className="serif-em">team.</span>
              </>
            ) : (
              <>
                Your growth work,
                <br />
                <span className="serif-em">in one place.</span>
              </>
            )}
          </h1>
          <p className="lead mt-6">
            {denied
              ? "This area is reserved for the founder. Open your assigned client workspace below."
              : "Review the next draft, follow your project and see what changed this month."}
          </p>
        </div>
        <div className="surface-stone p-7 sm:p-10">
          <p className="label">
            {invite ? "Private invitation" : "Client & founder access"}
          </p>
          {!configured ? (
            <p>Sign-in is unavailable in this environment.</p>
          ) : signed ? (
            <>
              <h2 className="mb-5 text-3xl">You’re signed in.</h2>
              {invite ? (
                <button className="btn btn--accent" onClick={redeem}>
                  Accept invitation
                </button>
              ) : (
                <Link className="btn btn--accent" href="/app">
                  Open workspace <ArrowUpRight size={16} />
                </Link>
              )}
              <div className="mt-4 small">
                <Exit />
              </div>
            </>
          ) : (
            <>
              <h2 className="mb-4 text-3xl">Welcome back.</h2>
              <p className="small muted">
                Use the email on your invitation or founder account. First time
                here? Create an account and verify that address.
              </p>
              <SignInButton
                mode="modal"
                forceRedirectUrl={next}
                signUpForceRedirectUrl={next}
              >
                <button className="btn btn--accent w-full">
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
        </div>
      </div>
      <div className="rule" style={{ marginBlock: "48px 24px" }} />
      <Link href="/demo" className="link-arrow">
        Explore a fictional workspace <ArrowUpRight size={15} />
      </Link>
    </section>
  );
}
