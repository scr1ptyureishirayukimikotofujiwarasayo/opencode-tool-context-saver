# OpenCode Tool Context Saver

Reduce repeated tool-schema input in OpenCode model requests by routing tools through [Code Mode](https://opencode.ai/docs/tools/#execute). The `execute` tool remains direct, so the model can still access the tool catalog.

## Install

```sh
opencode plugin add opencode-tool-context-saver
```

For a local checkout, add its absolute directory path to `opencode.json(c)`:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["/absolute/path/opencode-tool-context-saver"]
}
```

A copy at `.opencode/plugins/tool-context-saver` is auto-discovered.

## Behavior

The plugin registers one OpenCode tool transform. Every tool except `execute` receives `options.codemode: true`; existing tool options are preserved. This avoids sending every direct tool definition with every model request while keeping tools callable through Code Mode.

## Disable

Add the plugin ID with a leading dash to the OpenCode `plugins` array:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["-opencode.tool-context-saver"]
}
```

## Develop

Requires Node.js 24 or newer.

```sh
npm ci
npm test
npm pack --dry-run
```

The test uses a mocked tool catalog and verifies that tools move to Code Mode, existing options survive, and `execute` stays direct.

## Publish

```sh
npm publish
```

## License

[MIT](LICENSE)
