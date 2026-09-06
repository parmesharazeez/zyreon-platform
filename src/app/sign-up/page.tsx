import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zyreon-black text-white p-6">
      <SignUp
        appearance={{
          elements: {
            form: "bg-zyreon-dark text-white border border-zyreon-glass-border rounded-premium",
            card: "bg-transparent shadow-none",
            headerTitle: "text-white",
            headerSubtitle: "text-white/60",
            socials: "bg-transparent",
            formButtonPrimary: "bg-zyreon-accent text-black hover:bg-zyreon-accent-muted transition-colors",
            footerActionLink: "text-zyreon-accent hover:text-zyreon-accent-muted"
          }
        }}
      />
    </div>
  );
}
