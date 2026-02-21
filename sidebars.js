module.exports = {
  docs: [
    {
      type: 'category',
      label: 'Introduction',
      items: ['intro'],
    },
    {
      type: 'category',
      label: 'Utilisateurs',
      items: [
        'users/getting-started',
        'users/ordering',
        'users/payments',
      ],
    },
    {
      type: 'category',
      label: 'Vendeurs',
      items: [
        'vendors/registration',
        'vendors/shop-management',
        'vendors/order-processing',
      ],
    },
    {
      type: 'category',
      label: 'Partenaires',
      items: [
        'partners/delivery',
        'partners/agents',
      ],
    },
    {
      type: 'category',
      label: 'Administrateurs',
      items: [
        'admin/dashboard',
        'admin/user-management',
      ],
    },
    {
      type: 'category',
      label: 'Développeurs',
      items: [
        'developers/architecture',
        'developers/api',
        'developers/deployment',
      ],
    },
  ],
};