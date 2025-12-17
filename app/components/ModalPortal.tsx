"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";


export function ModalPortal({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [portalElement, setPortalElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
    setPortalElement(document.body);
  }, []);
  
  if (!mounted || !portalElement) return null;

  return createPortal(children, portalElement);
}
