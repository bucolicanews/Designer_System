import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

type FilePayload = { path: string; content: string };

type Body = {
  token: string;
  repo: string; // "owner/name"
  branch?: string;
  basePath?: string;
  commitMessage?: string;
  files: FilePayload[];
};

const GH = "https://api.github.com";

async function gh(token: string, path: string, init: RequestInit = {}) {
  const res = await fetch(`${GH}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      "User-Agent": "Tokenforge",
      ...(init.headers || {}),
    },
  });
  return res;
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = (await req.json()) as Body;

    if (!body?.token || !body?.repo || !Array.isArray(body?.files) || body.files.length === 0) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: token, repo, files" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const repoMatch = body.repo.match(/^([^/]+)\/([^/]+)$/);
    if (!repoMatch) {
      return new Response(
        JSON.stringify({ error: "Invalid repo format. Expected 'owner/name'." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    const [, owner, repoName] = repoMatch;
    const branch = body.branch || "main";
    const base = (body.basePath || "").replace(/^\/+|\/+$/g, "");
    const commitMessage = body.commitMessage || "chore(design-system): update tokens via Tokenforge";

    // Verify repo + token
    const repoRes = await gh(body.token, `/repos/${owner}/${repoName}`);
    if (!repoRes.ok) {
      const text = await repoRes.text();
      return new Response(
        JSON.stringify({ error: `Cannot access repo (${repoRes.status}): ${text}` }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Upload each file via Contents API (create or update)
    const results: { path: string; status: "created" | "updated" | "error"; message?: string }[] = [];

    for (const f of body.files) {
      const fullPath = base ? `${base}/${f.path}` : f.path;
      const encodedPath = fullPath.split("/").map(encodeURIComponent).join("/");

      // Check if file exists to get sha
      const existing = await gh(
        body.token,
        `/repos/${owner}/${repoName}/contents/${encodedPath}?ref=${encodeURIComponent(branch)}`
      );
      let sha: string | undefined;
      if (existing.ok) {
        const data = await existing.json();
        sha = data?.sha;
      }

      const putRes = await gh(body.token, `/repos/${owner}/${repoName}/contents/${encodedPath}`, {
        method: "PUT",
        body: JSON.stringify({
          message: commitMessage,
          content: btoa(unescape(encodeURIComponent(f.content))),
          branch,
          ...(sha ? { sha } : {}),
        }),
      });

      if (putRes.ok) {
        results.push({ path: fullPath, status: sha ? "updated" : "created" });
      } else {
        const errText = await putRes.text();
        results.push({ path: fullPath, status: "error", message: errText });
      }
    }

    const errors = results.filter((r) => r.status === "error");
    return new Response(
      JSON.stringify({
        success: errors.length === 0,
        repoUrl: `https://github.com/${owner}/${repoName}/tree/${branch}${base ? "/" + base : ""}`,
        results,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
