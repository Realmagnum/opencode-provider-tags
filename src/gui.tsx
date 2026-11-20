import { Plugin, SettingsPage, Style } from "@opencode/plugin/gui"
import { ProviderTagsBridge } from "./contract.js"
import { I18N_CATALOG } from "./i18n.js"
import { SettingsView } from "./settings-view.js"
import { getPluginState, applySettings, resetToCanonical } from "./engine.js"

/* 5.2 Accent styling */
const STYLES_CSS = `
.settings-nav-groups [data-slot="tabs-v2-trigger-wrapper"][data-value="provider-tags"] [data-slot="tabs-v2-trigger"] svg {
  color: #9d7cd8 !important;
}
`

export default Plugin.define({
  i18n: I18N_CATALOG,
  setup(ctx: any) {
    const bridge = ctx.main(ProviderTagsBridge)

    // Register Style
    ctx.add(Style, STYLES_CSS)

    // Register SettingsPage via factory function
    ctx.add(SettingsPage, () => ({
      id: "provider-tags",
      icon: "tag" as const,
      title: ctx.t("settings.title"),
      render: () => (
        <SettingsView
          bridge={bridge}
          t={(k, p) => ctx.t(k, p)}
          locale={() => ctx.locale.locale()}
        />
      ),
    }))
  },
  main(ctx: any) {
    ctx.provide(ProviderTagsBridge, {
      getState: async () => {
        return getPluginState()
      },
      applySettings: async ({ enabled, tags }: { enabled: boolean; tags: Record<string, string> }) => {
        return applySettings({ enabled, tags })
      },
      resetToCanonical: async () => {
        return resetToCanonical()
      },
    })
  },
})
