import assert from "node:assert/strict"
import test from "node:test"
import plugin from "../index.ts"

test("routes tools through Code Mode and preserves execute", async () => {
  let transform
  await plugin.setup({
    tool: {
      transform: async (callback) => {
        transform = callback
      },
    },
  })
  assert.equal(typeof transform, "function")

  const tools = new Map([
    ["read", { id: "read", options: { namespace: "files", pinned: true, codemode: false } }],
    ["execute", { id: "execute", options: { codemode: false } }],
    ["acme_search", { id: "acme_search" }],
  ])
  const updated = []

  transform({
    list: () => [...tools.values()],
    update: (id, callback) => {
      updated.push(id)
      callback(tools.get(id))
    },
  })

  assert.deepEqual(updated, ["read", "acme_search"])
  assert.deepEqual(tools.get("read").options, { namespace: "files", pinned: true, codemode: true })
  assert.deepEqual(tools.get("execute").options, { codemode: false })
  assert.deepEqual(tools.get("acme_search").options, { codemode: true })
})
