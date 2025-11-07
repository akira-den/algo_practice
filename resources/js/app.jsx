// import './bootstrap';

// import { InertiaApp } from '@inertiajs/inertia-react';
// import { render } from 'react-dom';
// import React from 'react';

// const app = document.getElementById('app');

// render(
//   <InertiaApp
//     initialPage={JSON.parse(app.dataset.page)}
//     resolveComponent={(name) => require(`./Pages/${name}`).default}
//   />,
//   app
// );


// import { createRoot } from 'react-dom/client';
// import { createInertiaApp } from '@inertiajs/react';
// import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

// const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

// createInertiaApp({
//     title: (title) => `${title} - ${appName}`,
//     resolve: (name) => resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx')),
//     setup({ el, App, props }) {
//         const root = createRoot(el);

//         root.render(<App {...props} />);
//     },
//     progress: {
//         color: '#4B5563',
//     },
// });


// import React from 'react';

// import { createRoot } from 'react-dom/client';
// import { createInertiaApp } from '@inertiajs/react';

// import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

// createInertiaApp({
//   resolve: name => resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx')),
//   setup({ el, App, props }) {
//     const root = createRoot(el);
//     root.render(<App {...props} />);
//   },
// });

// ⇓ Oct 29, 2024 苦労してやっと2フォルダから読み込み成功・・
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';

import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

createInertiaApp({
  resolve: name => {
    const pages = import.meta.glob('./Pages/**/*.jsx');
    const practicePages = import.meta.glob('./Practice/**/*.jsx');
    const allComponents = { ...pages, ...practicePages };
  
    const path = `./Pages/${name}.jsx`;
    const practicePath = `./Practice/${name}.jsx`;

    if (allComponents[path]) {
      return resolvePageComponent(path, allComponents);
    }
    if (allComponents[practicePath]) {
      return resolvePageComponent(practicePath, allComponents);
    }

    throw new Error(`Component not found: ${name}`);
  },
  setup({ el, App, props }) {
    const root = createRoot(el);
    root.render(<App {...props} />);
  },
});