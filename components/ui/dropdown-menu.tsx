"use client";

/**
 * A dropdown menu, from shadcn's Base UI registry (`shadcn add dropdown-menu`
 * with `--base base`), trimmed and restyled.
 *
 * Two deliberate departures from what the generator produced:
 *
 * The colours are this site's tokens rather than shadcn's. Running `init` here
 * would otherwise have redefined the whole palette, the typeface and the dark
 * mode variant, so none of that was kept: only the component, which is the
 * part shadcn means you to own and edit.
 *
 * The checkbox, radio and submenu parts are not here. Nothing on the site uses
 * them. Base UI exposes them, so re-add them from the registry if that
 * changes.
 */

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cn } from "@/lib/utils";

function DropdownMenu({ ...props }: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

function DropdownMenuTrigger({ ...props }: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

/**
 * Portal, positioner and popup together, since a caller wants a panel rather
 * than three nested wrappers. `align` and `side` are lifted to the positioner;
 * everything else lands on the popup.
 */
function DropdownMenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 10,
  className,
  ...props
}: MenuPrimitive.Popup.Props &
  Pick<
    MenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          className={cn(
            "max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-hidden",
            "rounded-[3px] border border-rule bg-paper py-1 text-[0.9375rem] text-ink outline-none",
            "shadow-[0_6px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.45)]",
            "transition-[opacity,transform] duration-150 ease-out",
            "data-closed:scale-[0.98] data-closed:opacity-0 data-open:scale-100 data-open:opacity-100",
            "motion-reduce:transition-none",
            className,
          )}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function DropdownMenuGroup({ ...props }: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />;
}

/**
 * A row. Base UI sets `data-highlighted` for both the pointer and the keyboard,
 * so one rule covers hovering and arrowing onto a row.
 */
function DropdownMenuItem({ className, ...props }: MenuPrimitive.Item.Props) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      className={cn(
        "flex cursor-pointer items-baseline justify-between gap-6 px-4 py-2",
        "text-ink no-underline outline-none select-none",
        "transition-colors data-highlighted:bg-paper-sunk data-highlighted:text-ink",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

function DropdownMenuLabel({ className, ...props }: MenuPrimitive.GroupLabel.Props) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      className={cn("px-4 py-1.5 text-[0.8125rem] text-ink-subtle", className)}
      {...props}
    />
  );
}

function DropdownMenuSeparator({
  className,
  ...props
}: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("my-1 h-px bg-rule", className)}
      {...props}
    />
  );
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
};
