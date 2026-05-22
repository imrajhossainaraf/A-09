import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Pet Adoption Platform",
  description: "Find and adopt your perfect pet today.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body className="antialiased min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(251,207,232,0.35),_transparent_20%),_radial-gradient(circle_at_bottom_right,_rgba(96,165,250,0.24),_transparent_22%),_linear-gradient(135deg,_#fff0f6,_#eff6ff_45%,_#fffbeb)] text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-500">
        <AuthProvider>
          <Toaster position="bottom-right" />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
