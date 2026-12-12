import { dbClients } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { action } = body;

    if (action === "getClient") {
      const client = await dbClients.getClientById(
        body.id || userId,
        body.email,
        body.organization_id,
      );

      return NextResponse.json({ data: client });
    }

    if (action === "getOrganization") {
      const organization = await dbClients.getOrganizationById(
        body.organization_id,
        body.organization_name,
      );

      return NextResponse.json({ data: organization });
    }

    if (action === "updateOrganization") {
      const organization = await dbClients.updateOrganization(body.payload, body.id);

      return NextResponse.json({ data: organization });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("API /api/db/clients error:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
