import { Plugin } from "@opencode/plugin"

const KEEP_DIRECT = new Set(["execute"])

export default Plugin.define({
  id: "opencode.tool-context-saver",
  async setup(ctx) {
    await ctx.tool.transform((editor) => {
      for (const tool of editor.list()) {
        if (KEEP_DIRECT.has(tool.id)) continue
        editor.update(tool.id, (draft) => {
          draft.options = { ...draft.options, codemode: true }
        })
      }
    })
  },
})
