"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Sections became pages on 2026-12-23. Old links such as /about/#education go to the new page. */
export default function OldAnchors({ map }: { map: Record<string, string> }) {
  const router = useRouter();
  useEffect(() => {
    const to = map[location.hash.slice(1)];
    if (to) router.replace(to);
  }, [map, router]);
  return null;
}
