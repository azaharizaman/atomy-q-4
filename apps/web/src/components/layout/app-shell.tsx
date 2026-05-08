"use client";

import Link from "next/link";
import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AiBrain03Icon,
  Archive03Icon,
  BellDotIcon,
  Briefcase05Icon,
  Building03Icon,
  ChartBarLineIcon,
  CheckListIcon,
  DashboardSquare03Icon,
  Database02Icon,
  File02Icon,
  Folder01Icon,
  GlobalSearchIcon,
  InboxIcon,
  Logout03Icon,
  Notification03Icon,
  PlusSignIcon,
  Search01Icon,
  Settings02Icon,
  Task01Icon,
  UserCircleIcon,
  ValidationApprovalIcon,
} from "@hugeicons/core-free-icons";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PresetShuffle } from "@/components/theme/preset-shuffle";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  dashboardSummary,
  mockNotifications,
  mockSystemStatuses,
  requisitionsByStatus,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const version = "0.1.0";

const requisitionItems = [
  {
    title: "Draft",
    href: "/requisitions/draft",
    count: requisitionsByStatus("draft").length,
  },
  {
    title: "Active",
    href: "/requisitions/active",
    count: requisitionsByStatus("active").length,
  },
  {
    title: "Awarded",
    href: "/requisitions/awarded",
    count: requisitionsByStatus("awarded").length,
  },
  {
    title: "Closed",
    href: "/requisitions/closed",
    count: requisitionsByStatus("closed").length,
  },
  {
    title: "Archived",
    href: "/requisitions/archived",
    count: requisitionsByStatus("archived").length,
  },
];

const secondaryItems = [
  "Overview",
  "Project Charter",
  "Budget",
  "Requisition Pipeline",
  "Documents",
  "Activity",
];

function AppLogo() {
  return (
    <Link
      href="/"
      className="flex min-w-0 items-center gap-2 px-0 group-data-[collapsible=icon]:justify-center"
    >
      <div className="flex size-8 shrink-0 items-center justify-center rounded-none bg-primary text-primary-foreground">
        <span className="text-xs font-semibold">AQ</span>
      </div>
      <div className="min-w-0 group-data-[collapsible=icon]:hidden">
        <div className="truncate text-sm font-medium">Atomy-Q</div>
        <div className="truncate text-xs text-muted-foreground">
          Procurement workspace
        </div>
      </div>
    </Link>
  );
}

function MainSidebar() {
  return (
    <Sidebar
      collapsible="icon"
      className="group-data-[secondary-sidebar=true]/sidebar-wrapper:border-r"
    >
      <SidebarHeader>
        <AppLogo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive tooltip="Dashboard">
                  <Link href="/">
                    <HugeiconsIcon
                      icon={DashboardSquare03Icon}
                      strokeWidth={2}
                    />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Projects">
                  <Link href="/projects">
                    <HugeiconsIcon icon={Briefcase05Icon} strokeWidth={2} />
                    <span>Projects</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Requisitions">
                  <Link href="/requisitions">
                    <HugeiconsIcon icon={File02Icon} strokeWidth={2} />
                    <span>Requisitions</span>
                  </Link>
                </SidebarMenuButton>
                <SidebarMenuSub>
                  {requisitionItems.map((item) => (
                    <SidebarMenuSubItem key={item.href}>
                      <SidebarMenuSubButton asChild>
                        <Link href={item.href}>
                          <span>{item.title}</span>
                          <span className="ml-auto tabular-nums text-muted-foreground">
                            {item.count}
                          </span>
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Inbox</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Tasks">
                  <Link href="/tasks">
                    <HugeiconsIcon icon={Task01Icon} strokeWidth={2} />
                    <span>Tasks</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Approvals">
                  <Link href="/approvals">
                    <HugeiconsIcon
                      icon={ValidationApprovalIcon}
                      strokeWidth={2}
                    />
                    <span>Approvals</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Notifications">
                  <Link href="/notifications">
                    <HugeiconsIcon icon={Notification03Icon} strokeWidth={2} />
                    <span>Notifications</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Records</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Vendors">
                  <Link href="/vendors">
                    <HugeiconsIcon icon={Building03Icon} strokeWidth={2} />
                    <span>Vendors</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Reports">
                  <Link href="/reports">
                    <HugeiconsIcon icon={ChartBarLineIcon} strokeWidth={2} />
                    <span>Reports</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Settings</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Settings">
                  <Link href="/settings">
                    <HugeiconsIcon icon={Settings02Icon} strokeWidth={2} />
                    <span>Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Sign out">
              <Link href="/login">
                <HugeiconsIcon icon={Logout03Icon} strokeWidth={2} />
                <span>Sign out</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

function SecondarySidebar() {
  return (
    <aside className="hidden w-56 shrink-0 border-r bg-muted/20 p-3 lg:block">
      <div className="mb-3 flex items-center gap-2">
        <HugeiconsIcon icon={Folder01Icon} strokeWidth={2} />
        <div className="text-sm font-medium">Project workspace</div>
      </div>
      <nav className="flex flex-col gap-1">
        {secondaryItems.map((item, index) => (
          <Button
            key={item}
            variant={index === 0 ? "secondary" : "ghost"}
            className="justify-start"
            size="sm"
          >
            {item}
          </Button>
        ))}
      </nav>
    </aside>
  );
}

function GlobalSearch() {
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <InputGroup className="hidden max-w-md md:flex">
      <InputGroupAddon>
        <HugeiconsIcon icon={Search01Icon} strokeWidth={2} />
      </InputGroupAddon>
      <InputGroupInput
        ref={inputRef}
        placeholder="Search projects, RFQs, vendors"
      />
      <InputGroupAddon align="inline-end">
        <InputGroupText>
          <kbd>⌘K</kbd>
        </InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  );
}

function AiInsightSheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">
          <HugeiconsIcon
            icon={AiBrain03Icon}
            strokeWidth={2}
            data-icon="inline-start"
          />
          AI Insight
        </Button>
      </SheetTrigger>
      <SheetContent className="z-[60] w-[40vw] min-w-[360px] border-l bg-background text-foreground shadow-2xl sm:max-w-none">
        <SheetHeader>
          <SheetTitle>AI Insight</SheetTitle>
          <SheetDescription>
            Context-aware procurement signals from the active workspace.
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-3 p-4">
          <div className="rounded-none border p-3">
            <div className="text-sm font-medium">Scope risk detected</div>
            <p className="mt-1 text-xs text-muted-foreground">
              RFQ-1004 has high value and safety wording still pending.
            </p>
          </div>
          <div className="rounded-none border p-3">
            <div className="text-sm font-medium">Supplier response trend</div>
            <p className="mt-1 text-xs text-muted-foreground">
              Active requisitions average 2.8 responses across approved vendors.
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function StatusPopover() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="size-2 rounded-full bg-green-500" />
          All systems operational
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" align="start">
        <PopoverHeader>
          <PopoverTitle>System status</PopoverTitle>
        </PopoverHeader>
        <div className="flex flex-col gap-2">
          {mockSystemStatuses.map((item) => (
            <div key={item.name} className="flex items-start gap-2">
              <span className="mt-1 size-2 rounded-full bg-green-500" />
              <div>
                <div className="text-xs font-medium">{item.name}</div>
                <div className="text-xs text-muted-foreground">
                  {item.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

function AppHeader() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b px-4">
      <SidebarTrigger />
      <GlobalSearch />
      <div className="ml-auto flex min-w-0 items-center gap-2 overflow-x-auto">
        <PresetShuffle />
        <Button>
          <HugeiconsIcon
            icon={PlusSignIcon}
            strokeWidth={2}
            data-icon="inline-start"
          />
          <span className="hidden sm:inline">New RFQ</span>
        </Button>
        <AiInsightSheet />
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon-sm">
              <HugeiconsIcon icon={BellDotIcon} strokeWidth={2} />
              <span className="sr-only">Notifications</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent side="bottom" align="end">
            <PopoverHeader>
              <PopoverTitle>Notifications</PopoverTitle>
            </PopoverHeader>
            {mockNotifications.map((item) => (
              <div key={item.id} className="rounded-none border p-2">
                <div className="text-xs font-medium">{item.title}</div>
                <div className="text-xs text-muted-foreground">
                  {item.createdAt}
                </div>
              </div>
            ))}
          </PopoverContent>
        </Popover>
        <ThemeToggle />
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon-sm">
              <HugeiconsIcon icon={UserCircleIcon} strokeWidth={2} />
              <span className="sr-only">User menu</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent side="bottom" align="end" className="w-56">
            <PopoverHeader>
              <PopoverTitle>Azahari Zaman</PopoverTitle>
            </PopoverHeader>
            <Button asChild variant="ghost" className="justify-start">
              <Link href="/login">Sign out</Link>
            </Button>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}

function AppFooter() {
  return (
    <footer className="flex h-9 shrink-0 items-center border-t px-4 text-xs">
      <div className="flex items-center gap-3">
        <span>Atomy-Q v{version}</span>
        <StatusPopover />
      </div>
      <div className="ml-auto flex items-center gap-4 text-muted-foreground">
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/support">Support</Link>
      </div>
    </footer>
  );
}

export function AppShell({
  children,
  secondarySidebar = false,
}: {
  children: React.ReactNode;
  secondarySidebar?: boolean;
}) {
  const [open, setOpen] = React.useState(!secondarySidebar);

  return (
    <SidebarProvider
      open={open}
      onOpenChange={setOpen}
      data-secondary-sidebar={secondarySidebar}
    >
      <div
        onMouseEnter={() => secondarySidebar && setOpen(true)}
        onMouseLeave={() => secondarySidebar && setOpen(false)}
      >
        <MainSidebar />
      </div>
      <SidebarInset className="min-w-0">
        <AppHeader />
        <div className="flex min-h-0 min-w-0 flex-1">
          {secondarySidebar ? <SecondarySidebar /> : null}
          <ScrollArea
            className={cn(
              "h-[calc(100svh-5.75rem)] min-w-0 flex-1",
              secondarySidebar && "bg-background",
            )}
          >
            {children}
          </ScrollArea>
        </div>
        <AppFooter />
      </SidebarInset>
    </SidebarProvider>
  );
}

export function DashboardIcon() {
  return <HugeiconsIcon icon={DashboardSquare03Icon} strokeWidth={2} />;
}

export function RequisitionIcon() {
  return <HugeiconsIcon icon={File02Icon} strokeWidth={2} />;
}

export function TaskIcon() {
  return <HugeiconsIcon icon={CheckListIcon} strokeWidth={2} />;
}

export function DatabaseIcon() {
  return <HugeiconsIcon icon={Database02Icon} strokeWidth={2} />;
}

export function InboxMarkIcon() {
  return <HugeiconsIcon icon={InboxIcon} strokeWidth={2} />;
}

export function ArchiveMarkIcon() {
  return <HugeiconsIcon icon={Archive03Icon} strokeWidth={2} />;
}
