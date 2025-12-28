// @ts-check
import { defineConfig } from 'astro/config';
import ui from '@studiocms/ui';
import { icons as simpleIcons } from '@iconify-json/simple-icons';

// https://astro.build/config
export default defineConfig({
    integrations: [ui({
        icons: {
            'simple-icons': simpleIcons
        }
    })],
});
