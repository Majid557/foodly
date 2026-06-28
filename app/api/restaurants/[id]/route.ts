import { NextResponse } from "next/server";
import { getRestaurantById } from "@/app/data/restaurants";

// CONCEPT: Dynamic API routes
// Same [id] folder convention as pages, but for an API endpoint.
// Visit /api/restaurants/spice-route to see this in action.
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const restaurant = getRestaurantById(id);

  if (!restaurant) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(restaurant);
}
