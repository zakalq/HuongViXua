import api from "../../../lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const GET = (req) => api.handle(req, "GET");
export const POST = (req) => api.handle(req, "POST");
