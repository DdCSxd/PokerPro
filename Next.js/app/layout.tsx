// Root layout (Next.js App Router)
// Aqui serão montados os Providers: ThemeProvider, Zustand, Framer Motion, etc.

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {/* Providers serão adicionados na implementação */}
        {children}
      </body>
    </html>
  );
}
