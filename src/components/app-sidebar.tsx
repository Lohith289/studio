
'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  Home,
  Map,
  Shield,
  Search,
  MessageSquare,
  Star,
  LifeBuoy,
  Settings,
  Lightbulb,
  Sparkles,
  PackageSearch,
} from 'lucide-react';

const menuItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/navigation', label: 'Navigation', icon: Map },
  { href: '/safety', label: 'Safety Alerts', icon: Shield },
  { href: '/resources', label: 'Resource Locator', icon: Search },
  { href: '/communication', label: 'Communication', icon: MessageSquare },
  { href: '/projects', label: 'Projects', icon: Lightbulb },
  { href: '/lost-and-found', label: 'Lost & Found', icon: PackageSearch },
  { href: '/ai-chatbot', label: 'AI Chat', icon: Sparkles },
];

const footerMenuItems = [
    { href: '/feedback', label: 'Feedback', icon: Star },
    { href: '/help', label: 'Help', icon: LifeBuoy },
    { href: '/settings', label: 'Settings', icon: Settings },
]

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    // Exact match for homepage, startsWith for other pages.
    return href === '/' ? pathname === '/' : pathname.startsWith(href) && href !== '/';
  };

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center w-full justify-center">
            <Link href="/" className="font-bold font-headline text-lg flex items-center group-data-[collapsible=icon]:justify-center">
                <span className="text-2xl font-bold font-headline group-data-[collapsible=icon]:hidden">
                    <span className="text-red-600">U</span>ni<span className="text-red-600">V</span>erse
                </span>
                <span className="text-lg font-bold font-headline hidden group-data-[collapsible=icon]:block">
                    <span className="text-red-600">U</span><span className="text-red-600">V</span>
                </span>
            </Link>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={isActive(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarMenu>
          {footerMenuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
               <SidebarMenuButton
                asChild
                isActive={isActive(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
