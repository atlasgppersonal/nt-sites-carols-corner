import { BookOpen, MessageSquare } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-2">
       <div className="flex items-center justify-center bg-primary text-primary-foreground rounded-md p-2">
            <MessageSquare className="h-5 w-5" />
       </div>
      <span className="font-headline text-2xl font-bold tracking-tight">
        Caro&apos;s Conversation Corner
      </span>
    </div>
  );
}
