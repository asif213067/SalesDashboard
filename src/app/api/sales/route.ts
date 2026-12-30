import { NextResponse } from "next/server";
import { salesByYear } from "@/data/sales";
import type { SalesData } from "@/types/sales";

export async function GET() {
  try {
    const data: SalesData = salesByYear;

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { message: "Unable to load sales data." },
      { status: 500 },
    );
  }
}
