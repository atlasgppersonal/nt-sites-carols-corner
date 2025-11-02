import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export function AdminPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-12">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Blog Post Generator Card */}
        <Card>
          <CardHeader>
            <CardTitle>Generate Blog Posts</CardTitle>
            <CardDescription>Create engaging blog content using AI.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/blog-post-generator" passHref>
              <Button className="w-full">Go to Generator</Button>
            </Link>
          </CardContent>
        </Card>

        {/* Placeholder Content Generator Card */}
        <Card>
          <CardHeader>
            <CardTitle>Generate Placeholder Content</CardTitle>
            <CardDescription>Quickly create text and image placeholders for development.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/placeholder-content-generator" passHref>
              <Button className="w-full">Go to Generator</Button>
            </Link>
          </CardContent>
        </Card>

        {/* Manage Bookings Card */}
        <Card>
          <CardHeader>
            <CardTitle>Manage Bookings</CardTitle>
            <CardDescription>View and manage all scheduled bookings.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
                            <Link href="https://calendly.com/caroscornermedellin" target="_blank">Manage Bookings</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
