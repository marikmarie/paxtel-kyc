import { defineConfig, normalizePath } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import { createRequire } from 'node:module';

const require = createRequire( import.meta.url );

const pdfjsDistPath = path.dirname( require.resolve( 'pdfjs-dist/package.json' ) );
const cMapsDir = normalizePath( path.join( pdfjsDistPath, 'cmaps' ) );

export default defineConfig( {
    resolve: {
        alias: {
            "@": path.resolve( __dirname, "src" ),
        },
    },
    plugins: [react(),
    viteStaticCopy( {
        targets: [
            {
                src: cMapsDir,
                dest: '',
            },
        ],
    } ),

    ],
} );
