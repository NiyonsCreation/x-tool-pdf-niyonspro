// Deploy with: supabase functions deploy assistant
// Set secret: supabase secrets set OPENAI_API_KEY=... OPENAI_MODEL=gpt-4o-mini
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors() });
  try {
    const { message } = await req.json();
    if (typeof message !== "string" || message.length < 1 || message.length > 4000) throw new Error("Invalid message");
    const key = Deno.env.get("OPENAI_API_KEY");
    if (!key) return Response.json({ error: "AI service is not configured" }, { status: 503, headers: cors() });
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: Deno.env.get("OPENAI_MODEL") || "gpt-4o-mini", messages: [
        { role: "system", content: "You are the Bengali-first help assistant for X Tool PDF By NiyonsPro. Explain how to use available PDF and image tools. Never claim to execute a file operation. Answer in Bengali unless the user writes in English." },
        { role: "user", content: message }
      ], max_tokens: 700 })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || "AI provider error");
    return Response.json({ answer: data.choices?.[0]?.message?.content || "" }, { headers: cors() });
  } catch (e) { return Response.json({ error: e.message || "Request failed" }, { status: 400, headers: cors() }); }
});
function cors(){ return { "Access-Control-Allow-Origin": Deno.env.get("SITE_URL") || "http://localhost:5173", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" }; }
