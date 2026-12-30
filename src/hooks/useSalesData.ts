"use client";

import { useCallback, useEffect, useState } from "react";
import type { SalesData } from "@/types/sales";

export type SalesDataStatus = "loading" | "success" | "error";

export interface UseSalesDataResult {
  data: SalesData | null;
  status: SalesDataStatus;
  refetch: () => void;
}

export function useSalesData(): UseSalesDataResult {
  const [data, setData] = useState<SalesData | null>(null);
  const [status, setStatus] = useState<SalesDataStatus>("loading");
  const [requestVersion, setRequestVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchSalesData = async () => {
      try {
        const response = await fetch("/api/sales", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to load sales data");
        }

        const payload = (await response.json()) as SalesData;

        if (!controller.signal.aborted) {
          setData(payload);
          setStatus("success");
        }
      } catch {
        if (!controller.signal.aborted) {
          setStatus("error");
        }
      }
    };

    void fetchSalesData();

    return () => {
      controller.abort();
    };
  }, [requestVersion]);

  const refetch = useCallback(() => {
    setStatus("loading");
    setRequestVersion((version) => version + 1);
  }, []);

  return { data, status, refetch };
}
