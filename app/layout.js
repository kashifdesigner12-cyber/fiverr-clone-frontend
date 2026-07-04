import "./globals.css";

export const metadata = {
  title: "Fiverr Clone",
  description: "Modern Freelance Marketplace",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}