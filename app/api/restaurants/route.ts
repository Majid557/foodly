import { NextResponse } from "next/server";
import { restaurants } from "@/app/data/restaurants";

// CONCEPT: Route Handlers (API routes in the App Router)
// Any route.ts file exports HTTP-method functions (GET, POST, etc.) and
// becomes a real API endpoint. Try it: visit /api/restaurants in the
// browser, or fetch it from a Client Component.
export async function GET() {
  return NextResponse.json(restaurants);
}
