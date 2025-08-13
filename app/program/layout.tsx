import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Program | Everland Fesztivál 2025',
  description: 'Nézd meg a teljes programot és ne hagyd ki a kedvenc elődóidat az Everland Fesztiválon!',
};

export default function ProgramLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
