"use client";
import type { FC } from "react";
import { useIsClient } from "@/hooks/useIsClient";

interface Props {
  buildYear: number;
}

export const CurrentYear: FC<Props> = ({ buildYear }) => {
  const isClient = useIsClient();

  return <>{isClient ? new Date().getFullYear() : buildYear}</>;
};
