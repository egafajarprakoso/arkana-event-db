import "./globals.css";
export const metadata = { title: "ARKANA EVENT ERP", description: "Enterprise Event Management" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
