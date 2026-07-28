import { metadata } from "@/composition/metadata/rootMetadata";
import { AppLayout } from "@/shared/presentation/layouts/AppLayout";
import "@/shared/presentation/styles/global.css";

export { metadata };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppLayout>{children}</AppLayout>;
}
