
import "./globals.css";
import Link from "next/link";
import Providers from "@/components/Providers";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink text-white">
        <Providers>
          <header className="sticky top-0 z-20 border-b border-white/10 bg-ink/80 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
              <Link href="/" className="flex items-center gap-2">
                <div className="grid h-8 w-8 place-content-center rounded-lg bg-white text-black font-black">TS</div>
                <span className="text-sm font-semibold tracking-wide opacity-90">{process.env.NEXT_PUBLIC_STORE_NAME}</span>
              </Link>
              <nav className="flex items-center gap-4 text-sm opacity-80">
                <Link href="/">Shop</Link>
                <Link href="/cart">Cart</Link>
                <Link href="/admin">Admin</Link>
              </nav>
            </div>
          </header>
          <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
          <footer className="border-t border-white/10 py-8 text-center text-xs opacity-60">© {new Date().getFullYear()} Thrift Shop</footer>
        </Providers>
      </body>
    </html>
  );
}