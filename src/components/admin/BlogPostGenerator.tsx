"use client";

import { useState } from "react";
import { useFormState } from "react-dom";
import { generateBlogPost, GenerateBlogPostOutput } from "@/ai/flows/generate-blog-post";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

type FormState = {
  data: GenerateBlogPostOutput | null;
  error: string | null;
};

const initialState: FormState = {
  data: null,
  error: null,
};

export function BlogPostGenerator() {
  const { toast } = useToast();
  const [isPending, setIsPending] = useState(false);
  const [state, formAction] = useFormState(async (prevState: FormState, formData: FormData): Promise<FormState> => {
    setIsPending(true);
    try {
      const keywords = formData.get("keywords") as string;
      const result = await generateBlogPost({ keywords });
      toast({
        title: "Success!",
        description: "Blog post draft generated.",
      });
      return { data: result, error: null };
    } catch (e: any) {
      toast({
        title: "Error",
        description: "Failed to generate blog post.",
        variant: "destructive",
      });
      return { data: null, error: e.message || "An unknown error occurred." };
    } finally {
      setIsPending(false);
    }
  }, initialState);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate Blog Post</CardTitle>
        <CardDescription>
          Enter keywords to automatically generate an SEO-optimized blog post draft.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div>
            <Label htmlFor="keywords">Keywords</Label>
            <Input
              id="keywords"
              name="keywords"
              placeholder="e.g., Medellín, Spanish immersion, travel Colombia"
              required
            />
          </div>
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate Post
          </Button>
        </form>

        {state.error && <p className="mt-4 text-sm font-medium text-destructive">{state.error}</p>}

        {state.data && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>{state.data.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div
                className="prose prose-stone dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: state.data.content.replace(/\n/g, '<br />') }}
              />
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
