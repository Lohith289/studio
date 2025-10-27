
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
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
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
import { Button } from './ui/button';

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
  const { toggleSidebar } = useSidebar();

  const isActive = (href: string) => {
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  };

  return (
    <>
      <SidebarHeader>
        <Button variant="ghost" className="h-auto p-0" onClick={toggleSidebar}>
          <div className="flex items-center justify-center p-2 group-data-[collapsible=icon]:w-9 group-data-[collapsible=icon]:h-9">
            <span className="text-2xl font-bold font-headline group-data-[collapsible=icon]:hidden">
              <span className="text-red-600">U</span>ni<span className="text-red-600">V</span>erse
            </span>
             <span className="text-lg font-bold font-headline hidden group-data-[collapsible=icon]:block">
              <span className="text-red-600">U</span><span className="text-red-600">V</span>
            </span>
          </div>
        </Button>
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
