import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', 'a6c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '2e1'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', '1eb'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', '850'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '919'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', 'ba3'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', 'ea1'),
    exact: true
  },
  {
    path: '/blog',
    component: ComponentCreator('/blog', '5d4'),
    exact: true
  },
  {
    path: '/blog/archive',
    component: ComponentCreator('/blog/archive', '47b'),
    exact: true
  },
  {
    path: '/blog/welcome',
    component: ComponentCreator('/blog/welcome', 'd8d'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', 'acf'),
    routes: [
      {
        path: '/docs/admin/dashboard',
        component: ComponentCreator('/docs/admin/dashboard', '6ef'),
        exact: true,
        sidebar: "docs"
      },
      {
        path: '/docs/admin/user-management',
        component: ComponentCreator('/docs/admin/user-management', '21a'),
        exact: true,
        sidebar: "docs"
      },
      {
        path: '/docs/developers/api',
        component: ComponentCreator('/docs/developers/api', 'a9c'),
        exact: true,
        sidebar: "docs"
      },
      {
        path: '/docs/developers/architecture',
        component: ComponentCreator('/docs/developers/architecture', '7e3'),
        exact: true,
        sidebar: "docs"
      },
      {
        path: '/docs/developers/deployment',
        component: ComponentCreator('/docs/developers/deployment', 'f37'),
        exact: true,
        sidebar: "docs"
      },
      {
        path: '/docs/intro',
        component: ComponentCreator('/docs/intro', '6e9'),
        exact: true,
        sidebar: "docs"
      },
      {
        path: '/docs/partners/agents',
        component: ComponentCreator('/docs/partners/agents', 'c93'),
        exact: true,
        sidebar: "docs"
      },
      {
        path: '/docs/partners/delivery',
        component: ComponentCreator('/docs/partners/delivery', '47b'),
        exact: true,
        sidebar: "docs"
      },
      {
        path: '/docs/users/getting-started',
        component: ComponentCreator('/docs/users/getting-started', '5f6'),
        exact: true,
        sidebar: "docs"
      },
      {
        path: '/docs/users/ordering',
        component: ComponentCreator('/docs/users/ordering', '3de'),
        exact: true,
        sidebar: "docs"
      },
      {
        path: '/docs/users/payments',
        component: ComponentCreator('/docs/users/payments', 'a86'),
        exact: true,
        sidebar: "docs"
      },
      {
        path: '/docs/vendors/order-processing',
        component: ComponentCreator('/docs/vendors/order-processing', 'e9d'),
        exact: true,
        sidebar: "docs"
      },
      {
        path: '/docs/vendors/registration',
        component: ComponentCreator('/docs/vendors/registration', '6c5'),
        exact: true,
        sidebar: "docs"
      },
      {
        path: '/docs/vendors/shop-management',
        component: ComponentCreator('/docs/vendors/shop-management', 'f6a'),
        exact: true,
        sidebar: "docs"
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', '1f3'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
