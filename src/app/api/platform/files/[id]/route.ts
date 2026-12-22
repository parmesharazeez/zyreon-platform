import { validLink } from "@/lib/platform/files";
import { identity, transaction, fail } from "@/lib/platform/server";
import { check } from "@/lib/platform/model";
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params,
      actor = await identity();
    check(
      actor &&
        validLink(
          new URL(req.url),
          id,
          actor.uid,
          process.env.FILE_SIGNING_SECRET || "",
        ),
      "File link expired. Refresh the workspace.",
    );
    const [doc] = await transaction(
      actor,
      (sql) =>
        sql`select title,data->>'file' as file from zyreon.records where kind='documents' and id=${id}`,
    );
    check(doc, "File unavailable.");
    const bytes = Buffer.from(doc.file.split(",")[1], "base64");
    const filename =
      doc.title.replace(/[^a-zA-Z0-9_. -]/g, "_").replace(/\.[^.]+$/, "") +
      (doc.file.startsWith("data:image/png")
        ? ".png"
        : doc.file.startsWith("data:image/jpeg")
          ? ".jpg"
          : ".pdf");
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": 'attachment; filename="' + filename + '"',
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (e) {
    return fail(e);
  }
}
