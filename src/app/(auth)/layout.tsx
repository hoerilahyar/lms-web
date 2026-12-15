export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto grid min-h-screen max-w-sm content-center gap-6 px-4 py-10">{children}</main>;
}
