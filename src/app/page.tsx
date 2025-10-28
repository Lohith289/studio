
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bell, Navigation, Shield, PackageSearch } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from 'next/link';

const quickLinks = [
  {
    title: "Smart Navigation",
    description: "Find the fastest route on campus.",
    icon: Navigation,
    href: "/navigation",
    image: PlaceHolderImages.find(img => img.id === 'dashboard-navigation'),
  },
  {
    title: "Resource Locator",
    description: "Locate labs, libraries, and more.",
    icon: PackageSearch,
    href: "/resources",
    image: PlaceHolderImages.find(img => img.id === 'dashboard-resources'),
  },
  {
    title: "Safety Alerts",
    description: "Stay informed about campus safety.",
    icon: Shield,
    href: "/safety",
    image: PlaceHolderImages.find(img => img.id === 'dashboard-safety'),
  },
  {
    title: "Lost & Found",
    description: "Report or find lost items on campus.",
    icon: PackageSearch,
    href: "/lost-and-found",
    image: PlaceHolderImages.find(img => img.id === 'dashboard-lost-found'),
  },
];

const announcements = [
    { id: 1, title: "Library hours extended for finals week", date: "2 days ago", category: "Academics" },
    { id: 2, title: "Annual Spring Fling concert lineup announced", date: "4 days ago", category: "Campus Life" },
    { id: 3, title: "Scheduled maintenance for student portal on Sunday", date: "5 days ago", category: "Services" },
]

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">
          Welcome to <span className="text-red-600">U</span>ni<span className="text-red-600">V</span>erse
        </h1>
        <p className="mt-2 text-muted-foreground">
          Your intelligent assistant for a smarter, safer, and more connected campus experience.
        </p>
      </section>

      <section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {quickLinks.map((item) => (
            <Link href={item.href} key={item.title}>
              <Card className="overflow-hidden h-full flex flex-col group hover:shadow-lg transition-shadow duration-300">
                {item.image && (
                  <div className="overflow-hidden">
                    <Image
                      src={item.image.imageUrl}
                      alt={item.image.description}
                      width={600}
                      height={400}
                      data-ai-hint={item.image.imageHint}
                      className="object-cover w-full h-40 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-headline">
                    <item.icon className="h-5 w-5 text-primary" /> {item.title}
                  </CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow" />
                  <div className="p-6 pt-0">
                    <Button variant="outline" size="sm" className="group-hover:bg-accent">
                      Go <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-1">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Recent Announcements</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {announcements.map(announcement => (
                        <li key={announcement.id} className="flex items-start gap-4">
                            <div className="bg-muted p-2 rounded-full">
                                <Bell className="h-5 w-5 text-muted-foreground"/>
                            </div>
                            <div>
                                <p className="font-semibold">{announcement.title}</p>
                                <p className="text-sm text-muted-foreground">{announcement.date}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
      </section>
    </div>
  );
}
