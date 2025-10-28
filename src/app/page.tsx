

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { HomePageClient } from "./home-page-client";
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
  SidebarRail,
} from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import { Header } from '@/components/header';
import { ChatbotFAB } from '@/components/chatbot-fab';
import LoginPage from "./login/page";

const announcements = [
    { id: 1, title: "Library hours extended for finals week", date: "2 days ago", category: "Academics" },
    { id: 2, title: "Annual Spring Fling concert lineup announced", date: "4 days ago", category: "Campus Life" },
    { id: 3, title: "Scheduled maintenance for student portal on Sunday", date: "5 days ago", category: "Services" },
]

export default function Dashboard() {
  // For now, we will just show the login page.
  // In the future, we can add logic to show the dashboard if the user is logged in.
  return <LoginPage />;

  /*
  const images = {
    'dashboard-navigation': PlaceHolderImages.find(img => img.id === 'dashboard-navigation'),
    'dashboard-resources': PlaceHolderImages.find(img => img.id === 'dashboard-resources'),
    'dashboard-safety': PlaceHolderImages.find(img_ => img_.id === 'dashboard-safety'),
    'dashboard-lost-found': PlaceHolderImages.find(img => img.id === 'dashboard-lost-found'),
  };

  return (
      <SidebarProvider>
        <Sidebar collapsible="icon">
          <AppSidebar />
          <SidebarRail />
        </Sidebar>
        <SidebarInset>
          <Header />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <HomePageClient announcements={announcements} images={images} />
          </main>
          <ChatbotFAB />
        </SidebarInset>
      </SidebarProvider>
  );
  */
}

