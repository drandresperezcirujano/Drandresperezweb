import type { ReactNode } from 'react';
import SensitiveContentGate from '@/components/SensitiveContentGate';

export default function ProcedimientosCorporalesLayout({ children }: { children: ReactNode }) {
  return <SensitiveContentGate>{children}</SensitiveContentGate>;
}
