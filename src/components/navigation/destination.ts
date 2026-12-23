export const workspaceLink =
  process.env.NEXT_PUBLIC_SHOWCASE === "1"
    ? { label: "Client demo", href: "/demo" }
    : { label: "Client login", href: "/login" };
