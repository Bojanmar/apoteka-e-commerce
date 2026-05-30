"use client";

import { useEffect, useRef } from "react";
import { useCart } from "@/lib/cart";

export function ClearCartOnMount() {
  const { clearCart } = useCart();
  const didClear = useRef(false);

  useEffect(() => {
    if (didClear.current) return;
    didClear.current = true;
    clearCart();
  }, [clearCart]);

  return null;
}
