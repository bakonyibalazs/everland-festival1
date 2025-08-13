import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Jegyek | Everland Fesztivál 2025',
  description: 'Vásárold meg jegyedet most az Everland Fesztiválra, és éld át a nyár legnagyobb zenei élményét!',
};

export default function TicketsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
