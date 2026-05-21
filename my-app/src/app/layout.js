import "./globals.css";
import StoreProvider from "@/components/redux/store/storeprovider";

export const metadata = {
  title: "Sub-Inspector Imam Hossain | Professional Portfolio",
  description:
    "Official professional portfolio of Sub-Inspector Imam Hossain, Detective Branch, featuring service history, achievements, and secure contact.",
};

import { Toaster } from "react-hot-toast";

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body className="antialiased">
        <Toaster
          position="bottom-right"
          toastOptions={{ style: { background: "#0f172a", color: "#f8fafc" } }}
        />
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
