type AppLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
