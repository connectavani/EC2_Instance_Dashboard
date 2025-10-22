export const ENDPOINT = {
  // BASE_URL: "http://localhost:3000",
  // API_BASE_URL: 'http://68.183.90.199:5000/api/v1',
  API_BASE_URL: 'http://localhost:5000/api/v1',
  AUTH: {
    API: {
      login: '/auth/login',
      signup: '/auth/registration',
      pages: '/api/pages',
      actions: '/api/action',
      sendOtp: '/auth/sendOtp',
      verifyotp: '/auth/verifyOTP',
      resetPassword: '/user/forgotPassword',
    },
  },
  COMPETITION: {
    API: {
      FETCH_COMPETITION: '/competition/fees/period/',
      ADD_COMPETITION: '/competition',
      UPDATE_COMPETITION: '/competition',
      FETCH_COMPETITION_BY_ID: '/competition',
      DELETE_COMPETITION: '/competition',
      UPLOAD_COMPETITION: '/upload/images',
    },
  },
  ENROLL_COMPETITION: {
    API: {
      FETCH_ENROLL_COMPETITION: '/user/enrolled',
      ADD_COMPETITION: '/competition',
      UPDATE_COMPETITION: '/competition',
      FETCH_COMPETITION_BY_ID: '/competition',
      DELETE_COMPETITION: '/competition',
      UPLOAD_COMPETITION: '/upload/images',
    },
  },
  EVENT: {
    API: {
      FETCH_EVENT: '/event/',
      FETCH_EVENT_DASHBOARD: '/dashboard/event/',
      ADD_EVENT: '/event',
      UPDATE_EVENT: '/event',
      FETCH_EVENT_BY_ID: '/event',
      DELETE_EVENT: '/event',
    },
  },
  FEES: {
    API: {
      FETCH_FEES: '/fees',
      ADD_FEES: '/fees',
      UPDATE_FEES: '/fees',
      FETCH_BY_ID: '/fees',
      DELETE: '/fees',
    },
  },

  DASHBOARD: {
    API: {
      FETCH_COMPETITION: '/dashboard',
      CARD_DATA: '/dashboard/count',
      FETCH_EVENT: '/dashboard/event',
      FETCH_CALENDER: '/dashboard/sortByDate',
    },
  },
  USERS: {
    API: {
      FETCH_USER: '/auth',
      ADD: '/auth',
      FETCH_USER_BY_ID: '/auth',
      UPDATE: '/auth',
      DELETE: '/auth',
    },
  },
  ROLE: {
    API: {
      FETCH_ROLE: '/role',
      ADD: '/role',
      FETCH_ROLE_BY_ID: '/role', // likely needs :roleId appended
      UPDATE: '/role',
      DELETE: '/role',
    },
  },
  PROFILE: {
    API: {
      FETCH_ROLE: '/role',
      ADD: '/role',
      FETCH_USER_BY_ID: '/school/getUser', // likely needs :roleId appended
      UPDATE: '/role',
      DELETE: '/role',
    },
  },
  REGION: {
    API: {
      FETCH_ALL: '/regions',
    },
  },
  SCHOOL: {
    API: {
      FETCH_ALL: '/school',
      FETCH_BY_ID: '/school',
      ADD: '/school',
      UPDATE: '/school',
      DELETE: '/school',
      VIEW: '/competition/enrolled',
    },
  },
  SCHOOL_TIMING: {
    API: {
      FETCH_ALL: '/schoolTiming',
    },
  },
  TRANSACTION: {
    API: {
      FETCH_ALL: '/transaction',
    },
  },
  COMPETITION_PERIOD: {
    API: {
      FETCH_COMPETITION_PERIOD: '/competitionPeriod',
      },
  },
  APP_SETTING: {
    API: {
      FETCH_APP_SETTING: '/app-setting',
      },
  },
};
