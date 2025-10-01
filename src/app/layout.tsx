import "./globals.css"
import Navbar from "@/components/Navbar"

export const metadata = {
  title: "Intazar Khan | Portfolio",
  description: "Professional Portfolio Website of Intazar Khan",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        {/* Navbar imported here */}
        <Navbar />

        <main className="max-w-7xl mx-auto p-6">{children}</main>
      </body>
    </html>
  )
}
