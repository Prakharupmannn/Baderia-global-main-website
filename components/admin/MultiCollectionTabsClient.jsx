"use client";

import { useState } from "react";
import CollectionModuleClient from "./CollectionModuleClient";
import { useAdmin } from "./AdminThemeContext";

export default function MultiCollectionTabsClient({
  tabs = [],
  headerBanner = null,
}) {
  const [activeKey, setActiveKey] = useState(tabs[0]?.key || "");
  const { theme } = useAdmin();
  const isDark = theme === "dark";

  const currentTab = tabs.find((t) => t.key === activeKey) || tabs[0];

  return (
    <div className="space-y-5">
      {headerBanner}

      {/* Tab Bar */}
      <div
        className={`inline-flex flex-wrap gap-1.5 rounded-2xl border p-1.5 ${
          isDark
            ? "border-slate-800 bg-[#0F172A]"
            : "border-slate-200 bg-white shadow-xs"
        }`}
      >
        {tabs.map((tab) => {
          const active = tab.key === currentTab?.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveKey(tab.key)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                active
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md"
                  : isDark
                  ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {tab.label}
              {typeof tab.count === "number" ? ` (${tab.count})` : ""}
            </button>
          );
        })}
      </div>

      {currentTab && (
        <CollectionModuleClient
          key={currentTab.key}
          collection={currentTab.collection}
          title={currentTab.title}
          subtitle={currentTab.subtitle}
          initialItems={currentTab.initialItems}
          columns={currentTab.columns}
          searchKeys={currentTab.searchKeys}
          filters={currentTab.filters}
          formFields={currentTab.formFields}
          addButtonLabel={currentTab.addButtonLabel}
          emptyMessage={currentTab.emptyMessage}
          noticeBanner={currentTab.noticeBanner}
        />
      )}
    </div>
  );
}

