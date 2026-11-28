"use client";

import { ArrowLeftIcon, ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { BrandContextMenu } from "@/components/brand-context-menu";
import { XIcon } from "@/components/icons";
import { LogoMark } from "@/components/logo";
import { SiteSettings } from "@/components/site-settings";
import { SponsorSlot } from "@/components/sponsor-slot";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { LINK } from "@/constants/links";
import {
  APP_NAV,
  LABS_LATEST,
  LABS_NAV_SECTIONS,
  TOP_LEVEL_SECTIONS,
} from "@/constants/nav";
import { ROUTES } from "@/constants/routes";
import { SITE, UTM_PARAMS } from "@/constants/site";
import { CATALOG, catalogItemHref, findCatalogItemByPath } from "@/lib/catalog";
import { addQueryParams } from "@/lib/url";

/** Text-only emphasis keeps navigation rows aligned without background fills. */
const ROW_TONE =
  "text-muted-foreground hover:bg-transparent hover:text-sidebar-foreground active:bg-transparent data-[active=true]:bg-transparent data-[active=true]:font-medium data-[active=true]:text-sidebar-foreground";

const SIDEBAR_COMPONENTS = CATALOG.toSorted((a, b) =>
  a.name.localeCompare(b.name)
);

interface TreeItem {
  href: string;
  name: string;
  active: boolean;
}

/** Flat navigation rows shared by the Docs and Components sections. */
const NavigationList = ({
  items,
  onNavigate,
}: {
  items: TreeItem[];
  onNavigate: () => void;
}) => (
  <SidebarMenu className="gap-0.5">
    {items.map((item) => (
      <SidebarMenuItem key={item.href}>
        <SidebarMenuButton
          isActive={item.active}
          className={`${ROW_TONE} h-8 px-2.5 text-sm`}
          render={
            <Link
              href={item.href}
              scroll={false}
              aria-current={item.active ? "page" : undefined}
              onClick={onNavigate}
            />
          }
        >
          <span className="truncate">{item.name}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    ))}
  </SidebarMenu>
);

const MainView = ({
  onShowProjects,
  search,
}: {
  onShowProjects: () => void;
  search: React.ReactNode;
}) => {
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();
  const closeMobile = () => isMobile && setOpenMobile(false);
  const openItem = findCatalogItemByPath(pathname);
  const showDocs =
    pathname === ROUTES.LLMS ||
    pathname === ROUTES.DOCS ||
    pathname.startsWith(`${ROUTES.DOCS}/`);
  const showComponents =
    openItem !== undefined ||
    pathname === ROUTES.COMPONENTS ||
    pathname.startsWith(`${ROUTES.COMPONENTS}/`);
  const isActive = (href: string) => {
    if (href === ROUTES.COMPONENTS) {
      return showComponents;
    }
    if (href === ROUTES.DOCS) {
      return showDocs;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <SidebarHeader className="h-12 flex-row items-center gap-0.5 px-1 py-0">
        <BrandContextMenu>
          <Button
            nativeButton={false}
            variant="ghost"
            size="icon"
            className="size-8"
            render={
              <Link href={ROUTES.HOME} aria-label={`${SITE.NAME} home`} />
            }
          >
            <LogoMark className="size-5" />
          </Button>
        </BrandContextMenu>
        <Button
          variant="ghost"
          onClick={onShowProjects}
          aria-label="Show Shadcn Labs projects"
          className="h-8 min-w-0 flex-1 px-0 text-sm font-medium tracking-tight"
        >
          <span className="truncate">{SITE.NAME}</span>
        </Button>
        <div className="ml-auto flex shrink-0 items-center">
          {search}
          <SidebarTrigger className="text-foreground size-8" />
        </div>
      </SidebarHeader>
      {/* scroll-padding keeps scroll-into-view clear of the fade masks at both ends. */}
      <SidebarContent className="scroll-py-12">
        <SidebarGroup className="px-0 pt-0">
          <SidebarMenu aria-label="Primary" className="gap-0.5">
            {APP_NAV.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  isActive={isActive(item.href)}
                  className={`${ROW_TONE} px-2.5`}
                  render={
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={closeMobile}
                    />
                  }
                >
                  {item.name}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        {showDocs && (
          <SidebarGroup aria-label="Docs" className="px-0">
            <SidebarGroupLabel className="px-2.5 text-xs uppercase tracking-wide">
              Docs
            </SidebarGroupLabel>
            <NavigationList
              onNavigate={closeMobile}
              items={TOP_LEVEL_SECTIONS.map((section) => ({
                active:
                  section.href === ROUTES.DOCS
                    ? pathname === ROUTES.DOCS
                    : pathname.startsWith(section.href),
                href: section.href,
                name: section.name,
              }))}
            />
          </SidebarGroup>
        )}
        {showComponents && (
          <SidebarGroup aria-label="Components" className="px-0">
            <SidebarGroupLabel className="px-2.5 text-xs uppercase tracking-wide">
              Components
            </SidebarGroupLabel>
            <NavigationList
              onNavigate={closeMobile}
              items={SIDEBAR_COMPONENTS.map((item) => {
                const href = catalogItemHref(item);
                return { active: pathname === href, href, name: item.name };
              })}
            />
          </SidebarGroup>
        )}
      </SidebarContent>
    </>
  );
};

const ProjectsView = ({ onBack }: { onBack: () => void }) => (
  <>
    <SidebarHeader className="h-12 flex-row items-center px-1 py-0">
      <Button
        variant="ghost"
        onClick={onBack}
        autoFocus
        aria-label="Back to framecn"
        className="relative h-8 w-full text-base font-medium tracking-tight"
      >
        <ArrowLeftIcon className="text-muted-foreground absolute left-2 size-4" />
        Shadcn Labs
      </Button>
    </SidebarHeader>
    <SidebarContent className="gap-0">
      <SidebarGroup>
        <SidebarGroupLabel>Latest</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              variant="outline"
              className="bg-card hover:bg-card hover:border-foreground/15 h-auto flex-col items-stretch gap-0.5 border px-3 py-2.5 shadow-none hover:shadow-none"
              render={
                <a
                  href={addQueryParams(LABS_LATEST.href, UTM_PARAMS)}
                  aria-label={LABS_LATEST.name}
                  target="_blank"
                  rel="noopener"
                />
              }
            >
              <span className="flex items-center justify-between font-medium">
                {LABS_LATEST.name}
                <ArrowUpRightIcon className="text-muted-foreground size-3.5" />
              </span>
              <span className="text-muted-foreground text-xs">
                {LABS_LATEST.description}
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
      {LABS_NAV_SECTIONS.map((section) => (
        <SidebarGroup key={section.id} className="pt-0">
          <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
          <SidebarMenu className="gap-0.5">
            {section.items.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  className={`${ROW_TONE} group/item px-2.5`}
                  render={
                    <a
                      href={addQueryParams(item.href, UTM_PARAMS)}
                      aria-label={item.name}
                      target="_blank"
                      rel="noopener"
                    />
                  }
                >
                  <span className="truncate">{item.name}</span>
                  <ArrowUpRightIcon className="ml-auto opacity-0 transition-opacity group-hover/item:opacity-60 group-focus-visible/item:opacity-60" />
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      ))}
    </SidebarContent>
  </>
);

export const AppSidebar = ({
  search,
  github,
}: {
  search: React.ReactNode;
  github: React.ReactNode;
}) => {
  const [view, setView] = useState<"main" | "projects">("main");
  return (
    <Sidebar variant="inset" collapsible="offcanvas">
      {view === "main" ? (
        <MainView search={search} onShowProjects={() => setView("projects")} />
      ) : (
        <ProjectsView onBack={() => setView("main")} />
      )}
      {/* Carbon allows in-house logos and text links, so the slot stays on every page. */}
      <SponsorSlot placement="sidebar" className="shrink-0 px-2 pb-1" />
      <SidebarFooter className="h-12 shrink-0 flex-row items-center justify-between px-0 py-0">
        <SiteSettings />
        <div className="flex items-center">
          <TooltipProvider>
            {github}
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    nativeButton={false}
                    variant="ghost"
                    size="icon"
                    className="extend-touch-target size-8"
                    aria-label="Follow on X"
                    render={
                      <a
                        href={LINK.X_SHADCN_LABS}
                        aria-label="Follow on X"
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  />
                }
              >
                <XIcon />
              </TooltipTrigger>
              <TooltipContent>Follow on X</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};
