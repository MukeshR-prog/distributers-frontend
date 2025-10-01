import "./globals.css";

export const metadata = {
  title: "MERN Distribution System",
  description: "Admin portal for managing agents and distributing tasks",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
