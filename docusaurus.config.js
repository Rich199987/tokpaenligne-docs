module.exports = {
  title: 'TokpaEnLigne Documentation',
  tagline: 'Your guide to using TokpaEnLigne',
  url: 'https://your-domain.com', // Replace with your domain
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/favicon.ico',
  organizationName: 'your-org', // Replace with your GitHub org/user name
  projectName: 'tokpaenligne-docs', // Replace with your repo name
  themeConfig: {
    navbar: {
      title: 'TokpaEnLigne',
      items: [
        { to: 'docs/intro', label: 'Documentation', position: 'left' },
        { to: 'blog', label: 'Blog', position: 'left' },
        { href: 'https://github.com/your-org/tokpaenligne-docs', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            { label: 'Introduction', to: 'docs/intro' },
            { label: 'Getting Started', to: 'docs/users/getting-started' },
            { label: 'Ordering', to: 'docs/users/ordering' },
            { label: 'Payments', to: 'docs/users/payments' },
            { label: 'Vendor Registration', to: 'docs/vendors/registration' },
            { label: 'Shop Management', to: 'docs/vendors/shop-management' },
            { label: 'Order Processing', to: 'docs/vendors/order-processing' },
            { label: 'Delivery Partners', to: 'docs/partners/delivery' },
            { label: 'Agents', to: 'docs/partners/agents' },
            { label: 'Admin Dashboard', to: 'docs/admin/dashboard' },
            { label: 'User Management', to: 'docs/admin/user-management' },
            { label: 'API Documentation', to: 'docs/developers/api' },
            { label: 'Deployment', to: 'docs/developers/deployment' },
          ],
        },
        {
          title: 'Community',
          items: [
            { label: 'GitHub', href: 'https://github.com/your-org/tokpaenligne-docs' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} TokpaEnLigne. Built with Docusaurus.`,
    },
    prism: {
      theme: require('prism-react-renderer/themes/dracula'),
    },
  },
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/your-org/tokpaenligne-docs/edit/main/',
        },
        blog: {
          showReadingTime: true,
          editUrl: 'https://github.com/your-org/tokpaenligne-docs/edit/main/blog/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
};