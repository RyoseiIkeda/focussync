import type { PropsWithChildren } from "react";

export function MainLayout({ children }: PropsWithChildren) {
  return (
    <main className="mx-auto max-w-4xl p-4 sm:p-6">
      <div className="grid gap-6 md:grid-cols-2">{children}</div>
    </main>
  );
}
