import "./globals.css";
import Sidebar from "../components/Sidebar";

export const metadata = {
  title: "Next-Gen AI Chat (Canvas)",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="text-gray-900">
        <div className="min-h-screen flex">
          <Sidebar />
          <main className="flex-1 min-h-screen p-6 overflow-auto bg-gray-50">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
