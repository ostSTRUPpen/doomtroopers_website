import { defineParams } from '@sveltejs/kit/params';
import { match as isGalleryType } from './params/gallery_types';
import { match as isPageName } from './params/page_names';

export const params = defineParams({
	gallery_types: (value) => (isGalleryType(value) ? value : undefined),
	page_names: (value) => (isPageName(value) ? value : undefined)
});
