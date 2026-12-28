import { notFound } from "next/navigation";
import { Logo } from "@/shared/ui";
import { ActionDemos } from "./action-demos";
import { ColorDemos } from "./color-demos";
import { DataDemos } from "./data-demos";
import { FeedbackDemos } from "./feedback-demos";
import { FormDemos } from "./form-demos";
import { LayoutDemos } from "./layout-demos";
import { MessageDemos } from "./message-demos";
import { NavigationDemos } from "./navigation-demos";
import { OverlayDemos } from "./overlay-demos";
import { ShowcaseProviders } from "./showcase-providers";

const GROUPS = [
  { id: "colors", title: "Colors", Demos: ColorDemos },
  { id: "actions", title: "Actions", Demos: ActionDemos },
  { id: "forms", title: "Forms", Demos: FormDemos },
  { id: "overlays", title: "Overlays and menus", Demos: OverlayDemos },
  { id: "navigation", title: "Navigation", Demos: NavigationDemos },
  { id: "data", title: "Data", Demos: DataDemos },
  { id: "feedback", title: "Feedback", Demos: FeedbackDemos },
  { id: "layout", title: "Layout", Demos: LayoutDemos },
  { id: "messages", title: "Messages", Demos: MessageDemos },
];

/** Every component of @chorka/ui, to choose from before building a page. */
export function ShowcasePage() {
  // For the team only: visitors of the real site get a 404.
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <ShowcaseProviders>
      <header className="sticky top-0 z-20 border-b bg-background">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
          <Logo />
          <nav
            aria-label="Groups"
            className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground"
          >
            {GROUPS.map(({ id, title }) => (
              <a key={id} href={`#${id}`} className="hover:text-foreground">
                {title}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-16 px-5 py-10">
        <h1 className="font-heading text-3xl font-semibold">Components</h1>
        {GROUPS.map(({ id, title, Demos }) => (
          <div key={id} id={id} className="scroll-mt-28 space-y-5">
            <h2 className="font-heading text-xl font-semibold">{title}</h2>
            <div className="grid gap-x-5 gap-y-8 lg:grid-cols-2">
              <Demos />
            </div>
          </div>
        ))}
      </main>
    </ShowcaseProviders>
  );
}
