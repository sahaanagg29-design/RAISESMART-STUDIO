import { Inter, Outfit } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";

const fontInter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const fontOutfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
})

export const metadata = {
  title: 'Raise Smart Studio | Find It, Own It',
  description: 'A consulting and growth platform for businesses and professionals ready to find smart opportunities, own their growth, and turn strategy into measurable results.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased dark", fontInter.variable, fontOutfit.variable)}
    >
      <body className="font-inter bg-background text-foreground overflow-x-hidden">
        <ThemeProvider defaultTheme="dark" attribute="class">{children}</ThemeProvider>
      </body>
    </html>
  )
}
