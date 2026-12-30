export const metadata = {
  title: 'ZOT-Commercial',
  description: 'Place de marché multi-vendeurs sophistiquée',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme="light">
      <head></head>
      <body>{children}</body>
    </html>
  );
}
