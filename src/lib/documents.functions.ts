import { z } from "zod";
import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { runDocumentFacts, runDocumentQa, type DocumentFact } from "./ai/documents.server";

export type ClaimDocumentFacts = {
  documentId: string;
  fileName: string;
  facts: DocumentFact[];
};

/**
 * Extracts the comparable fact sheet for every document of a claim.
 * Results are cached on `documents.facts`; pass `force` to re-run.
 */
export const extractClaimFacts = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ claimId: z.string().uuid(), force: z.boolean().optional() }).parse(input))
  .handler(async ({ data, context }): Promise<ClaimDocumentFacts[]> => {
    const { data: claim, error: claimError } = await context.supabase.from("claims")
      .select("id").eq("id", data.claimId).eq("user_id", context.userId).maybeSingle();
    if (claimError || !claim) throw new Error("Claim unavailable.");
    const { data: documents, error } = await context.supabase
      .from("documents")
      .select("id, file_name, extracted_text, facts")
      .eq("claim_id", data.claimId)
      .eq("user_id", context.userId)
      .order("created_at", { ascending: true });
    if (error) throw new Error("Documents could not be loaded.");

    const rows = documents ?? [];
    const results: ClaimDocumentFacts[] = [];

    for (const row of rows) {
      const cached = Array.isArray(row.facts) ? (row.facts as unknown as DocumentFact[]) : [];
      if (!data.force && cached.length > 0) {
        results.push({ documentId: row.id, fileName: row.file_name, facts: cached });
        continue;
      }
      const facts = await runDocumentFacts({
        fileName: row.file_name,
        text: row.extracted_text ?? "",
      });
      const { error: saveError } = await context.supabase
        .from("documents")
        .update({ facts: facts as unknown as never })
        .eq("id", row.id)
        .eq("user_id", context.userId);
      if (saveError) throw new Error("SAVE_FAILED");
      results.push({ documentId: row.id, fileName: row.file_name, facts });
    }

    return results;
  });

/** Answers a question using only the documents attached to the given claim. */
export const askMyDocument = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({
    claimId: z.string().uuid(), question: z.string().trim().min(1).max(2000),
    language: z.enum(["ar", "en", ""]).optional(),
    // Legacy client field accepted, but never used for model instructions.
    notFoundMessage: z.string().max(2000).optional(),
  }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: claim, error: claimError } = await context.supabase.from("claims")
      .select("id").eq("id", data.claimId).eq("user_id", context.userId).maybeSingle();
    if (claimError || !claim) throw new Error("Claim unavailable.");
    const { data: documents, error } = await context.supabase
      .from("documents")
      .select("file_name, extracted_text")
      .eq("claim_id", data.claimId)
      .eq("user_id", context.userId);
    if (error) throw new Error("Documents could not be loaded.");

    const result = await runDocumentQa({
      question: data.question,
      language: data.language ?? "",
      notFoundMessage: data.language === "ar" ? "لم أجد هذه المعلومة في المستندات المرفوعة." : "I could not find this information in the uploaded documents.",
      documents: (documents ?? []).map((row) => ({
        fileName: row.file_name,
        text: row.extracted_text ?? "",
      })),
    });

    const { data: saved, error: saveError } = await context.supabase
      .from("document_questions")
      .insert({
        user_id: context.userId,
        claim_id: data.claimId,
        question: data.question,
        answer: result.answer,
        sources: result.sources as unknown as never,
      })
      .select("id, created_at")
      .single();

    if (saveError || !saved) throw new Error("SAVE_FAILED");
    return { ...result, id: saved.id, createdAt: saved.created_at };
  });
