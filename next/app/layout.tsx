import './globals.css';

export const metadata = { title: 'Dashboard Financeiro' };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-slate-950 text-white">{children}</body>
    </html>
  );
}
