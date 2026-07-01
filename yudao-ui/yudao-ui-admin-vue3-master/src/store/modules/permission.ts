import { defineStore } from 'pinia'
import { store } from '@/store'
import { cloneDeep } from 'lodash-es'
import remainingRouter from '@/router/modules/remaining'
import { flatMultiLevelRoutes, generateRoute } from '@/utils/routerHelper'
import { CACHE_KEY, useCache } from '@/hooks/web/useCache'

const HIDDEN_BUSINESS_MENU_PREFIXES = ['pay', 'report', 'bpm', 'member', 'mall', 'mp', 'im']
const HIDDEN_BUSINESS_MENU_PERMISSIONS = ['pay', 'report', 'bpm', 'member', 'mall', 'mp', 'im']
const HIDDEN_BUSINESS_MENU_NAMES = ['支付管理', '报表管理', '工作流程', '会员中心', '商城系统', '公众号管理', 'IM即刻通讯']

const { wsCache } = useCache()

export interface PermissionState {
  routers: AppRouteRecordRaw[]
  addRouters: AppRouteRecordRaw[]
  menuTabRouters: AppRouteRecordRaw[]
  menuRootPath: string
}

export const usePermissionStore = defineStore('permission', {
  state: (): PermissionState => ({
    routers: [],
    addRouters: [],
    menuTabRouters: [],
    menuRootPath: ''
  }),
  getters: {
    getRouters(): AppRouteRecordRaw[] {
      return this.routers
    },
    getAddRouters(): AppRouteRecordRaw[] {
      return flatMultiLevelRoutes(cloneDeep(this.addRouters))
    },
    getMenuTabRouters(): AppRouteRecordRaw[] {
      return this.menuTabRouters
    },
    getMenuRootPath(): string {
      return this.menuRootPath
    }
  },
  actions: {
    async generateRoutes(): Promise<unknown> {
      return new Promise<void>(async (resolve) => {
        // 获得菜单列表，它在登录的时候，setUserInfoAction 方法中已经进行获取
        let res: AppCustomRouteRecordRaw[] = []
        const roleRouters = wsCache.get(CACHE_KEY.ROLE_ROUTERS)
        if (roleRouters) {
          res = roleRouters as AppCustomRouteRecordRaw[]
        }
        res = filterHiddenBusinessMenus(res)
        const routerMap: AppRouteRecordRaw[] = generateRoute(res)
        // 动态路由，404一定要放到最后面
        // preschooler：vue-router@4以后已支持静态404路由，此处可不再追加
        this.addRouters = routerMap.concat([
          {
            path: '/:path(.*)*',
            // redirect: '/404',
            component: () => import('@/views/Error/404.vue'),
            name: '404Page',
            meta: {
              hidden: true,
              breadcrumb: false
            }
          }
        ])
        // 渲染菜单的所有路由
        this.routers = cloneDeep(remainingRouter).concat(routerMap)
        resolve()
      })
    },
    setMenuTabRouters(routers: AppRouteRecordRaw[]): void {
      this.menuTabRouters = routers
    },
    setMenuRootPath(path: string): void {
      this.menuRootPath = path
    }
  },
  persist: false
})

function filterHiddenBusinessMenus(routes: AppCustomRouteRecordRaw[]): AppCustomRouteRecordRaw[] {
  return routes
    .filter((route) => !isHiddenBusinessMenu(route))
    .map((route) => ({
      ...route,
      children: route.children ? filterHiddenBusinessMenus(route.children) : route.children
    }))
}

function isHiddenBusinessMenu(route: AppCustomRouteRecordRaw): boolean {
  const name = route.name ? String(route.name) : ''
  const path = route.path || ''
  const meta = route.meta as { permission?: string } | undefined
  const permission = meta?.permission || ''
  return matchesHiddenPrefix(permission) || matchesHiddenPrefix(path)
    || matchesHiddenPermission(permission) || matchesHiddenPermission(path)
    || matchesHiddenName(name)
    || isBlankAndHiddenMenu(permission, path)
}

function isBlankAndHiddenMenu(permission: string, path: string): boolean {
  return !permission && !path
}

function matchesHiddenPrefix(value: string): boolean {
  if (!value) {
    return false
  }
  return HIDDEN_BUSINESS_MENU_PREFIXES.some((prefix) => value.startsWith(prefix + ':') || value.startsWith('/' + prefix))
}

function matchesHiddenPermission(value: string): boolean {
  if (!value) {
    return false
  }
  return HIDDEN_BUSINESS_MENU_PERMISSIONS.some((permission) => value === permission || value.startsWith(permission + ':') || value.startsWith('/' + permission))
}

function matchesHiddenName(value: string): boolean {
  if (!value) {
    return false
  }
  return HIDDEN_BUSINESS_MENU_NAMES.some((name) => value.includes(name))
}

export const usePermissionStoreWithOut = () => {
  return usePermissionStore(store)
}
