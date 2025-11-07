// import { defineConfig } from 'vite';
// import laravel from 'laravel-vite-plugin';
// import react from '@vitejs/plugin-react';

// export default defineConfig({
//     plugins: [
//         react(),
//         laravel({
//             input: ['resources/css/app.css', 'resources/js/app.js'],
//             refresh: true,
//         }),
//     ],
//     esbuild: {
//         loader: {
//           '.js': 'jsx', // .js ファイルに JSX ローダーを適用
//         },
//       },
    
// });

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
  plugins: [
    react(), // React のプラグインを追加
    laravel({
      input: ['resources/js/app.jsx'],
      refresh: true,
    }),
  ],
  esbuild: {
    loader: 'jsx'
    // loader: {
    //   '.js': 'jsx', // .js ファイルに JSX ローダーを適用
    //   '.jsx': 'jsx', 
    // },
  },
});