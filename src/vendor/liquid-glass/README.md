The three source files here are unmodified copies of [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass/tree/eb79ea775ff7f099145a2731c4468dc756337fbf/src/components/liquid-glass), MIT licensed. Keep the license with them.

Only the self-contained GlassLayer is used. It ships its own styles. Its local tsconfig keeps React JSX separate from tweb's Solid JSX. Check it with `pnpm exec tsc -p src/vendor/liquid-glass`.
