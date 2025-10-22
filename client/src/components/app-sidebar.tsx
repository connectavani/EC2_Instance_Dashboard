import * as React from 'react';
import {
  Settings,
  ClipboardMinus,
  Container,
  LayoutDashboard,
  ChartBar,
  ClipboardCheck,
  GraduationCapIcon,
  HandCoins,
  CalendarCheck,
  User,
  IndianRupee,
  Bell,
  UserCog,
} from 'lucide-react';

import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { TeamSwitcher } from '@/components/team-switcher';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@/components/ui/sidebar';
import { ROUTE_URL } from '@/constant/routes.const';
import { useSelector } from 'react-redux';
// import { AppState } from '@/store/reducer/root.reducer';
import {
  ADMIN,
  ENROLL,
  PROFILE,
  SCHOOL,
  USER,
} from '@/constant/global-key.const';

const data = {
  user: {
    name: '',
    email: '',
    avatar: '',
  },
  navMain: [
    {
      title: 'Dashboard',
      url: ROUTE_URL.ADMIN.DASHBOARD,
      icon: LayoutDashboard,
      isActive: true,
    },
    {
      title: 'School',
      url: ROUTE_URL.ADMIN.SCHOOL.BASE,
      icon: GraduationCapIcon,
    },
    {
      title: 'Transaction',
      url: ROUTE_URL.ADMIN.TRANSACTION.BASE,
      icon: HandCoins,
    },
    {
      title: 'Competitions',
      url: ROUTE_URL.ADMIN.COMPETITIONS.BASE,
      // url: ROUTE_URL.ADMIN.SETTING.COMPETITIONS,
      icon: ClipboardCheck,
    },
    {
      title: 'Enroll',
      url: ROUTE_URL.ADMIN.ENROLL_COMPETITIONS.BASE,
      // url: ROUTE_URL.ADMIN.SETTING.COMPETITIONS,
      icon: ClipboardCheck,
    },
    {
      title: 'Events',
      url: ROUTE_URL.ADMIN.EVENT.BASE,
      // url: ROUTE_URL.ADMIN.SETTING.COMPETITIONS,
      icon: CalendarCheck,
    },
    {
      title: 'Profile',
      url: ROUTE_URL.ADMIN.PROFILE.BASE,
      // url: ROUTE_URL.ADMIN.SETTING.COMPETITIONS,
      icon: CalendarCheck,
    },
  ],
  settings: {
    title: 'Settings',
    url: ROUTE_URL.ADMIN.SETTING.BASE,
    icon: Settings,
    children: [
      {
        title: 'Users',
        url: '/admin/setting/users',
        icon: User,
      },
      {
        title: 'Roles',
        url: '/admin/setting/role',
        icon: ChartBar,
      },
      {
        title: 'Fees',
        url: '/admin/setting/fees',
        icon: IndianRupee,
      },
      {
        title: 'App Setting',
        url: '/admin/setting/app-setting',
        icon: UserCog,
      },
      {
        title: 'Notifications',
        url: '/admin/setting/notifications',
        icon: Bell,
      },
    ],
  },
  reports: {
    title: 'reports',
    icon: ClipboardMinus,
    children: [
      {
        title: 'Container Movement',
        url: '',
        icon: Container,
      },
    ],
  },
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const loginUser = useSelector((state: any) => state.auth.result);
  const userRole = loginUser?.roleName || '';

  const getFilteredNavItems = (role: string) => {
    return data.navMain?.filter((item) => {
      // Exclude "School" for "User" role
      if (role === USER && item.title === SCHOOL) {
        return false;
      }

      // Exclude "Enroll" for "Admin" role
      if (role === ADMIN && item.title === ENROLL) {
        return false;
      }
      // ✅ Exclude "Profile" for "Admin" role
      if (role === ADMIN && item.title === PROFILE) {
        return false;
      }

      return true;
    });
  };

  const userData = {
    name: '',
    email: loginUser?.email || '',
    role: loginUser?.roleName || '',
    avatar: '/avatars/shadcn.jpg',
  };

  // State to manage Settings toggle
  const [isSettingsExpanded, setIsSettingsExpanded] = React.useState(false);

  const handleSettingsClick = () => {
    setIsSettingsExpanded((prev) => !prev);
  };
  // State to manage Reports toggle
  const [isReportsExpanded, setIsReportsExpanded] = React.useState(false);

  const handleReportsClick = () => {
    setIsReportsExpanded((prev) => !prev);
  };

  return (
    <Sidebar collapsible='icon' {...props}>
      <SidebarHeader>
        <TeamSwitcher />
      </SidebarHeader>

      <SidebarContent>
        {getFilteredNavItems(userRole).map((item) => (
          <NavMain
            key={item.title}
            items={[
              {
                title: item.title,
                url: item.url,
                icon: item.icon,
              },
            ]}
          />
        ))}

        {/* Render Settings Toggle only for Admin */}
        {userRole === ADMIN && (
          <>
            <div
              onClick={handleSettingsClick}
              style={{
                padding: '10px 15px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                borderRadius: '4px',
                transition: 'background-color 0.2s ease',
              }}
            >
              <Settings size={16} style={{ marginRight: '8px' }} />
              <span style={{ fontSize: '14px' }}>Settings</span>
            </div>

            {/* Render Settings children if expanded */}
            {isSettingsExpanded && (
              <div style={{ paddingLeft: '10px' }}>
                {data.settings.children.map((child, index) => (
                  <NavMain
                    key={index}
                    items={[
                      {
                        title: child.title,
                        url: child.url,
                        icon: child.icon,
                      },
                    ]}
                  />
                ))}
              </div>
            )}
            {/* Render Reports Toggle */}
            <div
              onClick={handleReportsClick}
              style={{
                padding: '10px 15px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                borderRadius: '4px',
                transition: 'background-color 0.2s ease',
              }}
            >
              <ClipboardMinus size={16} style={{ marginRight: '8px' }} />
              <span style={{ fontSize: '14px' }}>Reports</span>
            </div>

            {isReportsExpanded && (
              <div style={{ paddingLeft: '10px' }}>
                {data.reports.children.map((child, index) => (
                  <NavMain
                    key={index}
                    items={[
                      { title: child.title, url: child.url, icon: child.icon },
                    ]}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={userData} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
