import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/context/auth-context";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "QuickGick Super Admin",
  description: "Super admin panel for QuickGick hospitality platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            richColors
            closeButton
            toastOptions={{ duration: 3000 }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
