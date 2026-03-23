# Reproduction for vue-router definePage meta race

1. Use `npm run dev` or `npm run build && npm run preview`
2. Observe that `{} {}` is printed on screen from `{{ $route.meta }}` calls in [`index.vue`](src/pages/(authenticated)/index.vue) and [`(authenticated).vue`](src/pages/(authenticated).vue).
3. Delete [`(authenticated)@sidebar.vue`](src/pages/(authenticated)@sidebar.vue)
4. Retry step 1 (re-build or restart server)

> [!IMPORTANT]
> You **MUST** restart the dev server. HMR doesn't work.

5. Observe that now, the meta information is printed on screen as `{ "guard": "keys" } { "guard": "keys" }`

## Possible cause (?)

Seema to possibly be a race condition amongst named views that don't have meta information, when sharing a name with a root view that does have meta information. I added a bunch of garbage data to `src/pages/(authenticated)@sidebar.vue` to increase file size to try slow down I/O consistently to make sure the (assumed) race always triggers.

Using `<route>` as below instead of `definePage` fixes it.

```vue
<route lang="json5">
{
  meta: {
    guard: 'keys'
  }
}
</route>
```

Patching the `unplugin` file with the below to modify how `writeRouteInfoToNode` works also fixes it
```diff
-node.hasDefinePage = definedPageInfo?.hasRemainingProperties ?? false;
+node.hasDefinePage ||= (definedPageInfo?.hasRemainingProperties ?? false);
```