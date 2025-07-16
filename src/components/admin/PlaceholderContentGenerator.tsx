"use client";

import { useState } from "react";
import { useFormState } from "react-dom";
import { generatePlaceholderContent, GeneratePlaceholderContentOutput } from "@/ai/flows/generate-placeholder-content";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2 } from "lucide-react";

type FormState = {
  data: GeneratePlaceholderContentOutput | null;
  error: string | null;
};

const initialState: FormState = {
  data: null,
  error: null,
};

export function PlaceholderContentGenerator() {
  const { toast } = useToast();
  const [isPending, setIsPending] = useState(false);
  const [state, formAction] = useFormState(async (prevState: FormState, formData: FormData): Promise<FormState> => {
    setIsPending(true);
    try {
      const result = await generatePlaceholderContent({
        topic: formData.get("topic") as string,
        type: formData.get("type") as "blog_article" | "text",
        length: formData.get("length") as "short" | "medium" | "long",
        backdate: formData.get("backdate") === "on",
      });
      toast({
        title: "Success!",
        description: "Placeholder content generated.",
      });
      return { data: result, error: null };
    } catch (e: any) {
      toast({
        title: "Error",
        description: "Failed to generate placeholder content.",
        variant: "destructive",
      });
      return { data: null, error: e.message || "An unknown error occurred." };
    } finally {
        setIsPending(false);
    }
  }, initialState);
  
  const [type, setType] = useState<string>('text');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate Placeholder Content</CardTitle>
        <CardDescription>
          Quickly generate placeholder text or backdated blog articles to populate the website.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="topic">Topic</Label>
            <Input id="topic" name="topic" placeholder="e.g., The best coffee in Medellín" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Content Type</Label>
              <Select name="type" required defaultValue="text" onValueChange={setType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="text">Simple Text</SelectItem>
                  <SelectItem value="blog_article">Blog Article</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Length</Label>
              <Select name="length" required defaultValue="medium">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="short">Short</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="long">Long</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {type === 'blog_article' && (
              <div className="flex items-center space-x-2">
                <Checkbox id="backdate" name="backdate" />
                <Label htmlFor="backdate">Generate a past date for the article</Label>
              </div>
            )}
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate Content
          </Button>
        </form>

        {state.error && <p className="mt-4 text-sm font-medium text-destructive">{state.error}</p>}

        {state.data && (
          <Card className="mt-6">
            <CardHeader>
                {state.data.date && <CardDescription>Generated Date: {state.data.date}</CardDescription>}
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
