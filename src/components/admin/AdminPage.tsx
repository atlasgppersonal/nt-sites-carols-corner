"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BlogPostGenerator } from "./BlogPostGenerator";
import { PlaceholderContentGenerator } from "./PlaceholderContentGenerator";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";


async function handleLogout() {
    'use server';
    cookies().delete('linguahub-admin-auth');
    redirect('/admin/login');
}

export default function AdminPage() {
    return (
        <div className="min-h-screen bg-muted/40">
            <header className="bg-background border-b">
                <div className="container flex h-16 items-center justify-between">
                    <h1 className="font-headline text-2xl">Admin Dashboard</h1>
                     <div className="flex items-center gap-4">
                        <Button variant="outline" asChild>
                            <Link href="https://calendly.com/app/dashboard" target="_blank">Manage Bookings</Link>
                        </Button>
                        <form action={handleLogout}>
                            <Button type="submit" variant="destructive">Logout</Button>
                        </form>
                     </div>
                </div>
            </header>
            <main className="container py-8">
                <Tabs defaultValue="blog-generator">
                    <TabsList className="grid w-full grid-cols-2 max-w-lg">
                        <TabsTrigger value="blog-generator">Blog Post Generator</TabsTrigger>
                        <TabsTrigger value="placeholder-generator">Placeholder Content</TabsTrigger>
                    </TabsList>
                    <TabsContent value="blog-generator">
                       <BlogPostGenerator />
                    </TabsContent>
                    <TabsContent value="placeholder-generator">
                        <PlaceholderContentGenerator />
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    )
}
