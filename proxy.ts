import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  const response = NextResponse.next();
  response.headers.set("x-full-url", req.nextUrl.href);
  return response;
}