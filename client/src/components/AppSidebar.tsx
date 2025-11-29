import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  Table2,
  BookOpen,
  Target,
  Calendar,
  BarChart3,
  Image,
  ExternalLink,
  ChevronDown,
  Plus,
  FileText,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { usePages } from "@/lib/pagesStore";

interface NavItem {
  title: string;
  url: string;
  icon: typeof Table2;
  external?: boolean;
}

const mainNavItems: NavItem[] = [
  { title: "交易记录", url: "/", icon: Table2 },
  { title: "Trading Calendar", url: "/calendar", icon: Calendar },
  { title: "Gallery", url: "/gallery", icon: Image },
];

const externalLinks: NavItem[] = [
  {
    title: "Economic Calendar",
    url: "https://www.forexfactory.com/calendar",
    icon: ExternalLink,
    external: true,
  },
];

const iconMap: Record<string, typeof BookOpen> = {
  BookOpen,
  Target,
  BarChart3,
  FileText,
};

export function AppSidebar() {
  const [location, setLocation] = useLocation();
  const [pagesOpen, setPagesOpen] = useState(true);
  const { pages, addPage } = usePages();

  const handleNewPage = () => {
    const newPage = addPage("Untitled");
    setLocation(`/page/${newPage.id}`);
  };

  return (
    <Sidebar>
      <SidebarHeader className="px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
            <BarChart3 className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold tracking-tight" data-testid="text-app-title">
            Trading Journal
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground">
            Database
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={`link-nav-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <Collapsible open={pagesOpen} onOpenChange={setPagesOpen}>
            <div className="flex items-center justify-between pr-2">
              <CollapsibleTrigger asChild>
                <SidebarGroupLabel className="flex cursor-pointer items-center gap-1 text-xs uppercase tracking-wider text-muted-foreground hover-elevate rounded-md px-2 py-1">
                  <ChevronDown
                    className={`h-3 w-3 transition-transform ${pagesOpen ? "" : "-rotate-90"}`}
                  />
                  <span>Pages</span>
                </SidebarGroupLabel>
              </CollapsibleTrigger>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={handleNewPage}
                data-testid="button-new-page"
              >
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </div>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {pages.map((page) => {
                    const IconComponent = iconMap[page.icon] || FileText;
                    const pageUrl = `/page/${page.id}`;
                    return (
                      <SidebarMenuItem key={page.id}>
                        <SidebarMenuButton
                          asChild
                          isActive={location === pageUrl}
                          data-testid={`link-page-${page.id}`}
                        >
                          <Link href={pageUrl}>
                            <IconComponent className="h-4 w-4" />
                            <span>{page.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </Collapsible>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground">
            External
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {externalLinks.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    data-testid={`link-external-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <a href={item.url} target="_blank" rel="noopener noreferrer">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="px-4 py-3">
        <div className="text-xs text-muted-foreground">
          Trading Journal v1.0
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
