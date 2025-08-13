import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kapcsolat | Everland Fesztivál 2025',
  description: 'Lépj kapcsolatba velünk! Küldj üzenetet a csapatunknak, vagy kövess minket közösségi felületeinken.',
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
