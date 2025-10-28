
import { AppSidebar } from '@/components/app-sidebar';
import { ChatbotFAB } from '@/components/chatbot-fab';
import { Header } from '@/components/header';
import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';


export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <SidebarProvider>
        <Sidebar>
          <AppSidebar />
        </Sidebar>
        <SidebarInset>
          <Header />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            {children}
          </main>
          <ChatbotFAB />
        </SidebarInset>
      </SidebarProvider>
  );
}
