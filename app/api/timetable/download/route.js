
import { readFile } from "node:fs/promises";
import path from "node:path";


export async function GET() {
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "resources",
      "timetable.pdf"
    );

    const file = await readFile(filePath);

    return new Response(file, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          'attachment; filename="MTech-Timetable.pdf"',
        "Content-Length": String(file.length),
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return Response.json(
      { error: "Timetable PDF not found" },
      { status: 404 }
    );
  }
}
