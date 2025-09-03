// eslint-disable-next-line
import { UserLayout, BasicLayout, BlankLayout } from '@/layouts'
// import { bxAnaalyse } from '@/core/icons'

const RouteView = {
  name: 'RouteView',
  render: h => h('router-view')
}

export const asyncRouterMap = [
  {
    path: '/',
    name: 'index',
    component: BasicLayout,
    meta: { title: 'menu.home' },
    redirect: '/dashboard/index',
    children: [
      // dashboard
      /*
      {
        path: '/dashboard1',
        name: 'dashboard',
        redirect: '/dashboard/workplace',
        component: RouteView,
        meta: { title: 'menu.dashboard', keepAlive: true, icon: bxAnaalyse, permission: ['dashboard'] },
        children: [
          {
            path: '/dashboard/analysis/:pageNo([1-9]\\d*)?',
            name: 'Analysis',
            component: () => import('@/views/dashboard/Analysis'),
            meta: { title: 'menu.dashboard.analysis', keepAlive: false, permission: ['dashboard'] }
          },
          // 外部链接
          // {
          //   path: 'https://www.baidu.com/',
          //   name: 'Monitor',
          //   meta: { title: 'menu.dashboard.monitor', target: '_blank' }
          // },
          {
            path: '/dashboard/workplace',
            name: 'Workplace',
            component: () => import('@/views/dashboard/Workplace'),
            meta: { title: 'menu.dashboard.workplace', keepAlive: true, permission: ['dashboard'] }
          }
        ]
      },
      */
      {
        path: '/dashboard',
        name: '仪表盘',
        component: RouteView,
        meta: { title: '仪表盘', keepAlive: true, icon: 'dashboard' },
        redirect: '/dashboard/index',
        hideChildrenInMenu: true,
        children: [
          {
            path: '/dashboard/index',
            component: () => import('@/views/dashboard/dashboard'),
            meta: { hidden: true }
          }
        ]
      },
      {
        path: '/vuln',
        name: '漏洞池',
        component: RouteView,
        meta: {
          title: '漏洞池',
          icon: 'fire'
        },
        children: [
          {
            path: '/vuln/vulndb/all',
            name: '漏洞库',
            component: () => import('@/views/vuln/vulndb/index'),
            meta: {
              title: '漏洞库',
              keepAlive: true
            }
          },
          {
            path: '/vuln/fingerdb/all',
            name: '指纹库',
            component: () => import('@/views/vuln/fingerdb/index'),
            meta: {
              title: '指纹库',
              keepAlive: true
            }
          }
        ]
      },
      {
        path: '/target',
        name: '中转池',
        component: RouteView,
        redirect: '/target/list',
        meta: {
          title: '中转池',
          icon: 'link'
        },
        children: [
          {
            path: '/target/list',
            name: '中转池列表',
            component: () => import('@/views/target/all'),
            meta: {
              title: '中转池列表',
              keepAlive: true
            }
          },
          {
            path: '/target/add',
            name: '新增',
            component: () => import('@/views/target/add'),
            meta: {
              title: '新增',
              keepAlive: true
            }
          }
        ]
      },
      {
        path: '/proxypool/ap',
        name: 'AP代理池',
        component: RouteView,
        redirect: '/proxypool/ap/list',
        meta: {
          title: 'AP代理池',
          icon: 'rocket'
          // permission: []
        },
        children: [
          {
            path: '/proxypool/ap/list',
            name: 'AP代理列表',
            component: () => import('@/views/proxypool/ap/all'),
            meta: {
              title: 'AP代理列表',
              keepAlive: true
              // permission: []
            }
          },
          {
            path: '/proxypool/ap/add',
            name: '新增代理',
            component: () => import('@/views/proxypool/ap/add'),
            meta: {
              title: '新增代理',
              keepAlive: true
            }
          }
        ]
      },
      {
        path: '/proxypool/server',
        name: 'Server代理池',
        component: RouteView,
        redirect: '/proxypool/server/list',
        meta: {
          title: 'Server代理池',
          icon: 'cloud'
        },
        children: [
          {
            path: '/proxypool/server/list',
            name: 'Server代理列表',
            component: () => import('@/views/proxypool/server/all'),
            meta: {
              title: 'Server代理列表',
              keepAlive: true
            }
          }
        ]
      },
      {
        path: '/system',
        name: '系统设置',
        component: RouteView,
        redirect: '/system/settings',
        meta: {
          title: '系统设置',
          icon: 'setting'
          // permission: []
        },
        children: [
          {
            path: '/system/settings',
            name: '通用配置',
            component: () => import('@/views/system/settings/index'),
            meta: {
              title: '通用配置',
              keepAlive: true
              // permission: []
            },
            hideChildrenInMenu: true,
            redirect: '/system/settings/ros',
            children: [
              {
                path: '/system/settings/ros',
                name: 'rosmanage',
                component: () => import('@/views/system/settings/ros'),
                meta: {
                  title: 'ROS节点管理',
                  hidden: true,
                  keepAlive: true
                }
              },
              {
                path: '/system/settings/fserver',
                name: 'fserver-manage',
                component: () => import('@/views/system/settings/fserver'),
                meta: {
                  title: 'Server代理池管理',
                  hidden: true,
                  keepAlive: true
                }
              },
              {
                path: '/system/settings/frpdownload',
                name: 'frp-download-manage',
                component: () => import('@/views/system/settings/frpdownload'),
                meta: {
                  title: 'Frp下载节点管理',
                  hidden: true,
                  keepAlive: true
                }
              },
              {
                path: '/system/settings/pptp',
                name: 'pptpmanage',
                component: () => import('@/views/system/settings/pptp'),
                meta: {
                  title: 'PPTP账号密码管理',
                  hidden: true,
                  keepAlive: true
                }
              },
              {
                path: '/system/settings/socks5',
                name: 'socks5manage',
                component: () => import('@/views/system/settings/socks5'),
                meta: {
                  title: 'Socks5账号密码管理',
                  hidden: true,
                  keepAlive: true
                }
              }
            ]
          },
          {
            path: '/system/tasks',
            name: '定时任务',
            component: () => import('@/views/system/tasks/index'),
            meta: {
              title: '定时任务',
              keepAlive: true
            }
          }
          /*
          {
            path: '/system/users',
            name: '用户管理',
            component: () => import('@/views/system/users/index'),
            meta: {
              title: '用户管理',
              keepAlive: true
            }
          },
          {
            path: '/other/icon-selector',
            name: 'TestIconSelect',
            component: () => import('@/views/other/IconSelectorView'),
            meta: { title: 'IconSelector', icon: 'tool', keepAlive: true }
          },
          {
            path: '/test',
            name: 'test',
            component: () => import('@/views/proxypool/server/all_new'),
            meta: { title: '测试', keepAlive: true }
          }
          */
        ]
      }
      /*
      // forms
      {
        path: '/form',
        redirect: '/form/base-form',
        component: RouteView,
        meta: { title: 'menu.form', icon: 'form', permission: ['form'] },
        children: [
          {
            path: '/form/base-form',
            name: 'BaseForm',
            component: () => import('@/views/form/basicForm'),
            meta: { title: 'menu.form.basic-form', keepAlive: true, permission: ['form'] }
          },
          {
            path: '/form/step-form',
            name: 'StepForm',
            component: () => import('@/views/form/stepForm/StepForm'),
            meta: { title: 'menu.form.step-form', keepAlive: true, permission: ['form'] }
          },
          {
            path: '/form/advanced-form',
            name: 'AdvanceForm',
            component: () => import('@/views/form/advancedForm/AdvancedForm'),
            meta: { title: 'menu.form.advanced-form', keepAlive: true, permission: ['form'] }
          }
        ]
      },
      // list
      {
        path: '/list',
        name: 'list',
        component: RouteView,
        redirect: '/list/table-list',
        meta: { title: 'menu.list', icon: 'table', permission: ['table'] },
        children: [
          {
            path: '/list/table-list/:pageNo([1-9]\\d*)?',
            name: 'TableListWrapper',
            hideChildrenInMenu: true, // 强制显示 MenuItem 而不是 SubMenu
            component: () => import('@/views/list/TableList'),
            meta: { title: 'menu.list.table-list', keepAlive: true, permission: ['table'] }
          },
          {
            path: '/list/basic-list',
            name: 'BasicList',
            component: () => import('@/views/list/BasicList'),
            meta: { title: 'menu.list.basic-list', keepAlive: true, permission: ['table'] }
          },
          {
            path: '/list/card',
            name: 'CardList',
            component: () => import('@/views/list/CardList'),
            meta: { title: 'menu.list.card-list', keepAlive: true, permission: ['table'] }
          },
          {
            path: '/list/search',
            name: 'SearchList',
            component: () => import('@/views/list/search/SearchLayout'),
            redirect: '/list/search/article',
            meta: { title: 'menu.list.search-list', keepAlive: true, permission: ['table'] },
            children: [
              {
                path: '/list/search/article',
                name: 'SearchArticles',
                component: () => import('../views/list/search/Article'),
                meta: { title: 'menu.list.search-list.articles', permission: ['table'] }
              },
              {
                path: '/list/search/project',
                name: 'SearchProjects',
                component: () => import('../views/list/search/Projects'),
                meta: { title: 'menu.list.search-list.projects', permission: ['table'] }
              },
              {
                path: '/list/search/application',
                name: 'SearchApplications',
                component: () => import('../views/list/search/Applications'),
                meta: { title: 'menu.list.search-list.applications', permission: ['table'] }
              }
            ]
          }
        ]
      },

      // profile
      {
        path: '/profile',
        name: 'profile',
        component: RouteView,
        redirect: '/profile/basic',
        meta: { title: 'menu.profile', icon: 'profile', permission: ['profile'] },
        children: [
          {
            path: '/profile/basic',
            name: 'ProfileBasic',
            component: () => import('@/views/profile/basic'),
            meta: { title: 'menu.profile.basic', permission: ['profile'] }
          },
          {
            path: '/profile/advanced',
            name: 'ProfileAdvanced',
            component: () => import('@/views/profile/advanced/Advanced'),
            meta: { title: 'menu.profile.advanced', permission: ['profile'] }
          }
        ]
      },

      // result
      {
        path: '/result',
        name: 'result',
        component: RouteView,
        redirect: '/result/success',
        meta: { title: 'menu.result', icon: 'check-circle-o', permission: ['result'] },
        children: [
          {
            path: '/result/success',
            name: 'ResultSuccess',
            component: () => import('@/views/result/Success'),
            meta: { title: 'menu.result.success', keepAlive: false, hiddenHeaderContent: true, permission: ['result'] }
          },
          {
            path: '/result/fail',
            name: 'ResultFail',
            component: () => import('@/views/result/Error'),
            meta: { title: 'menu.result.fail', keepAlive: false, hiddenHeaderContent: true, permission: ['result'] }
          }
        ]
      },

      // Exception
      {
        path: '/exception',
        name: 'exception',
        component: RouteView,
        redirect: '/exception/403',
        meta: { title: 'menu.exception', icon: 'warning', permission: ['exception'] },
        children: [
          {
            path: '/exception/403',
            name: 'Exception403',
            component: () => import('@/views/exception/403'),
            meta: { title: 'menu.exception.not-permission', permission: ['exception'] }
          },
          {
            path: '/exception/404',
            name: 'Exception404',
            component: () => import('@/views/exception/404'),
            meta: { title: 'menu.exception.not-find', permission: ['exception'] }
          },
          {
            path: '/exception/500',
            name: 'Exception500',
            component: () => import('@/views/exception/500'),
            meta: { title: 'menu.exception.server-error', permission: ['exception'] }
          }
        ]
      },
      // account
      {
        path: '/account',
        component: RouteView,
        redirect: '/account/center',
        name: 'account',
        meta: { title: 'menu.account', icon: 'user', keepAlive: true, permission: ['user'] },
        children: [
          {
            path: '/account/center',
            name: 'center',
            component: () => import('@/views/account/center'),
            meta: { title: 'menu.account.center', keepAlive: true, permission: ['user'] }
          },
          {
            path: '/account/settings',
            name: 'settings',
            component: () => import('@/views/account/settings/Index'),
            meta: { title: 'menu.account.settings', hideHeader: true, permission: ['user'] },
            redirect: '/account/settings/basic',
            hideChildrenInMenu: true,
            children: [
              {
                path: '/account/settings/basic',
                name: 'BasicSettings',
                component: () => import('@/views/account/settings/BasicSetting'),
                meta: { title: 'account.settings.menuMap.basic', hidden: true, permission: ['user'] }
              },
              {
                path: '/account/settings/security',
                name: 'SecuritySettings',
                component: () => import('@/views/account/settings/Security'),
                meta: {
                  title: 'account.settings.menuMap.security',
                  hidden: true,
                  keepAlive: true,
                  permission: ['user']
                }
              },
              {
                path: '/account/settings/custom',
                name: 'CustomSettings',
                component: () => import('@/views/account/settings/Custom'),
                meta: { title: 'account.settings.menuMap.custom', hidden: true, keepAlive: true, permission: ['user'] }
              },
              {
                path: '/account/settings/binding',
                name: 'BindingSettings',
                component: () => import('@/views/account/settings/Binding'),
                meta: { title: 'account.settings.menuMap.binding', hidden: true, keepAlive: true, permission: ['user'] }
              },
              {
                path: '/account/settings/notification',
                name: 'NotificationSettings',
                component: () => import('@/views/account/settings/Notification'),
                meta: {
                  title: 'account.settings.menuMap.notification',
                  hidden: true,
                  keepAlive: true,
                  permission: ['user']
                }
              }
            ]
          }
        ]
      },
      {
        path: '/other',
        name: 'otherPage',
        component: RouteView,
        meta: { title: '其他组件', icon: 'slack', permission: [ 'dashboard' ] },
        redirect: '/other/icon-selector',
        children: [
          {
            path: '/other/icon-selector',
            name: 'TestIconSelect',
            component: () => import('@/views/other/IconSelectorView'),
            meta: { title: 'IconSelector', icon: 'tool', keepAlive: true, permission: [ 'dashboard' ] }
          },
          {
            path: '/other/list/edit-table',
            name: 'EditList',
            component: () => import('@/views/other/TableInnerEditList'),
            meta: { title: '内联编辑表格', keepAlive: true }
          }
        ]
      }
      */
    ]
  },
  {
    path: '*',
    redirect: '/404',
    hidden: true
  }
]

/**
 * 基础路由
 * @type { *[] }
 */
export const constantRouterMap = [
  {
    path: '/user',
    component: UserLayout,
    redirect: '/user/login',
    hidden: true,
    children: [
      {
        path: 'login',
        name: 'login',
        component: () => import(/* webpackChunkName: "user" */ '@/views/user/Login')
      },
      {
        path: 'register',
        name: 'register',
        component: () => import(/* webpackChunkName: "user" */ '@/views/user/Register')
      },
      {
        path: 'register-result',
        name: 'registerResult',
        component: () => import(/* webpackChunkName: "user" */ '@/views/user/RegisterResult')
      },
      {
        path: 'recover',
        name: 'recover',
        component: undefined
      }
    ]
  },

  {
    path: '/404',
    component: () => import(/* webpackChunkName: "fail" */ '@/views/exception/404')
  }
]
