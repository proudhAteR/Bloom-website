import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "bloom-website",
		compatibilityDate: "2026-12-26",
		workersDev: false,
		previewUrls: false,
		domains: [
			"bloom.proudhater.win",
		],
	},
});
