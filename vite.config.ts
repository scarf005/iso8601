import { defineConfig } from "vite-plus"

export default defineConfig({
	base: "/iso8601/",
	build: {
		minify: false,
		modulePreload: false,
		sourcemap: true,
		target: "esnext",
	},
	fmt: { semi: false, useTabs: true },
	lint: { options: { typeAware: true, typeCheck: true } },
	staged: { "*": "vp check --no-error-on-unmatched-pattern" },
})
