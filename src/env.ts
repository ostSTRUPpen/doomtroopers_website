import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	AZURE_CONNECTION_STRING: { static: true },
	PUBLIC_API_LINK: { public: true, static: true },
	PUBLIC_IMAGE_URL: { public: true, static: true },
	PUBLIC_START_URL: { public: true, static: true }
});
