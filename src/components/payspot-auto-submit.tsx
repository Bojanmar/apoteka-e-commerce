"use client";

import { useEffect, useRef } from "react";

export function PayspotAutoSubmit({ formId }: { formId: string }) {
  const submitted = useRef(false);

  useEffect(() => {
    if (submitted.current) return;
    submitted.current = true;
    document.getElementById(formId)?.closest("form")?.requestSubmit();
  }, [formId]);

  return null;
}
