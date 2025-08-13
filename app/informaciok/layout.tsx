import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Információk | Everland Fesztivál 2025',
  description: 'Minden információ, amire szükséged lehet az Everland Fesztiválon való részvételhez - helyszín, szállás, GYIK',
};

export default function InfoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
