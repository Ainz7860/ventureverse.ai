"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/design-system/ui/input";
import { Button } from "@/components/design-system/ui/button";

type SearchBarProps = {
  value?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  className?: string;
  loading?: boolean;
};

export function SearchBar({
  value: controlledValue,
  onChange,
  onSubmit,
  placeholder = "Search...",
  className,
  loading,
}: SearchBarProps) {
  const [internal, setInternal] = React.useState("");
  const value = controlledValue ?? internal;
  const setValue = onChange ?? setInternal;

  return (
    <form
      className={cn("relative flex items-center", className)}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(value);
      }}
      role="search"
    >
      <Search className="absolute left-3 h-4 w-4 text-muted-foreground" aria-hidden="true" />
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="pl-9 pr-9"
        aria-label={placeholder}
        disabled={loading}
      />
      {value ? (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-1 h-8 w-8"
          onClick={() => setValue("")}
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </Button>
      ) : null}
    </form>
  );
}
