"use client";

import { ReactNode } from "react";

type WorkspaceLayoutProps = {
  toolbar: ReactNode;
  leftPanel: ReactNode;
  centerPanel: ReactNode;
  rightPanel: ReactNode;
  bottomPanel: ReactNode;
};

export function WorkspaceLayout({
  toolbar,
  leftPanel,
  centerPanel,
  rightPanel,
  bottomPanel,
}: WorkspaceLayoutProps) {
  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col bg-background overflow-hidden">
      {/* Toolbar */}
      <div className="flex-none border-b bg-card">
        {toolbar}
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel (Context) */}
        <div className="hidden w-80 flex-none flex-col border-r bg-muted/10 lg:flex">
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
            {leftPanel}
          </div>
        </div>

        {/* Center Panel (Canvas & Bottom Panel) */}
        <div className="flex flex-1 flex-col overflow-hidden bg-background">
          <div className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar">
            <div className="mx-auto max-w-4xl space-y-6">
              {centerPanel}
            </div>
          </div>
          {/* Bottom Timeline */}
          <div className="flex-none border-t bg-muted/5 max-h-48 overflow-y-auto p-4 custom-scrollbar">
            <div className="mx-auto max-w-4xl">
              {bottomPanel}
            </div>
          </div>
        </div>

        {/* Right Panel (AI Assistant) */}
        <div className="hidden w-80 flex-none flex-col border-l bg-muted/10 xl:flex">
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
            {rightPanel}
          </div>
        </div>
      </div>
    </div>
  );
}
