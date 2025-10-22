export const ROUTE_URL = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGET_PASSWORD: '/forget-password',
  UNDEFINED: '*',
  ABOUT: '/about',
  NOT_ALLOWED: '/not-allowed',
  ADMIN: {
    BASE: '/admin',
    DASHBOARD: '/admin/dashboard',
    SCHOOL: {
      BASE: '/admin/school',
      LIST: '/admin/school',
      ADD: '/admin/school/add',
      EDIT: '/admin/school/edit/:id', // if using dynamic route for editing
      VIEW: '/admin/school/view/:id', // if using dynamic route for editing
    },
    TRANSACTION: {
      BASE: '/admin/transaction',
      ADD: '/admin/transaction/add',
      EDIT: '/admin/transaction/edit/:id',
    },
    COMPETITIONS: {
      BASE: '/admin/competition',
      LIST: '',
      ADD: '/admin/competition/add',
      EDIT: '/admin/competition/edit/:id',
      VIEW: '/admin/competition/view/:id',
    },
    ENROLL_COMPETITIONS: {
      BASE: '/admin/enroll-competition',
      LIST: '',
      ADD: '/admin/competition/add',
      EDIT: '/admin/competition/edit/:id',
      VIEW: '/admin/competition/view/:id',
    },
      EVENT: {
      BASE: '/admin/event',
      LIST: '',
      ADD: '/admin/event/add',
      EDIT: '/admin/event/edit/:id',
      VIEW: '/admin/event/view/:id',
    },
      PROFILE: {
      BASE: '/admin/profile',
      LIST: '/admin/profile',
      ADD: '/admin/profile/add',
      EDIT: '/admin/profile/edit/:id',
      VIEW: '/admin/profile/view/:id',
    },
    SETTING: {
      BASE: '/admin/setting',

      USERS: {
        BASE: '/admin/setting/users',
        LIST: '/admin/setting/users',
        ADD: '/admin/setting/users/add',
        EDIT: '/admin/setting/users/:id',
      },
      ROLES: {
        BASE: '/admin/setting/role',
        LIST: '/admin/setting/role',
        EDIT: '/admin/setting/role/:id',
        ADD: '/admin/setting/role/add',
      },
      FEES: {
        BASE: '/admin/setting/fees',
        LIST: '',
        ADD: '/admin/setting/fees/add',
        EDIT: '/admin/setting/fees/edit/:id',
      },
       APP_SETTING: {
        BASE: '/admin/setting/app-setting',
        LIST: '',
        // ADD: '/admin/setting/fees/add',
        // EDIT: '/admin/setting/fees/edit/:id',
      },
      NOTIFICATIONS: {
        LIST: 'notifications',
      },
    },
  },
};
