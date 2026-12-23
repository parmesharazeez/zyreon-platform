import { z } from "zod";
import { reserve } from "@/lib/platform/book";
import {
  transaction,
  system,
  hash,
  guard,
  throttle,
  fail,
} from "@/lib/platform/server";
import { check } from "@/lib/platform/model";
export async function POST(req: Request) {
  try {
    guard(req, 8, 1000);
    const input = z
      .object({ token: z.string().regex(/^[a-f0-9]{64}$/), id: z.uuid() })
      .safeParse(await req.json());
    check(input.success);
    const due = await transaction(system, async (sql) => {
      await throttle(sql, req, 8);
      return reserve(sql, hash(input.data.token), input.data.id);
    });
    return Response.json({ due });
  } catch (e) {
    return fail(e);
  }
}
