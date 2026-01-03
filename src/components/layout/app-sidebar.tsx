'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Shield,
  LayoutDashboard,
  Router,
  AreaChart,
  FileText,
  BadgePercent,
  Settings,
  User,
  LogOut,
  LifeBuoy,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/devices', icon: Router, label: 'Devices' },
  { href: '/traffic', icon: AreaChart, label: 'Traffic Analysis' },
  { href: '/reports', icon: FileText, label: 'AI Reports' },
  { href: '/certificates', icon: BadgePercent, label: 'Certificates' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left">
      <SidebarHeader className="h-16 items-center justify-center p-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Shield className="w-8 h-8 text-primary" />
          <span className="font-bold text-lg text-primary group-data-[state=collapsed]:hidden">NetWatch</span>
        </Link>
      </SidebarHeader>
      
      <SidebarMenu className="flex-1 px-2">
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith(item.href)}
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
      
      <SidebarFooter className="p-2">
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-3 p-2 rounded-md cursor-pointer hover:bg-sidebar-accent">
                    <Avatar className="h-9 w-9">
                        <AvatarImage src="https://picsum.photos/seed/1/100/100" alt="User" />
                        <AvatarFallback>SOC</AvatarFallback>
                    </Avatar>
                    <div className="overflow-hidden group-data-[state=collapsed]:hidden">
                        <p className="font-semibold text-sm truncate">SOC Analyst</p>
                        <p className="text-xs text-muted-foreground truncate">analyst@netwatch.ai</p>
                    </div>
                </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="start">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem><User className="mr-2" /> Profile</DropdownMenuItem>
                <DropdownMenuItem><LifeBuoy className="mr-2" /> Support</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem><LogOut className="mr-2" /> Log out</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
