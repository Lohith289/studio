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
} from 'lucide-react';

const menuItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/navigation', label: 'Navigation', icon: Map },
  { href: '/safety', label: 'Safety Alerts', icon: Shield },
  { href: '/resources', label: 'Resource Locator', icon: Search },
  { href: '/communication', label: 'Communication', icon: MessageSquare },
  { href: '/projects', label: 'Projects', icon: Lightbulb },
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
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  };

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Logo className="text-primary" />
          <span className="text-lg font-semibold font-headline">
            <span className="text-red-600">U</span>ni
            <span className="text-red-600">V</span>erse
          </span>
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
                  <span>{item.label}</span>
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
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
