<template>
  <div :class="{'has-logo':showLogo}">
    <logo v-if="showLogo" :collapse="isCollapse" />
    <el-scrollbar wrap-class="scrollbar-wrapper">
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        :background-color="variables.menuBg"
        :text-color="variables.menuText"
        :unique-opened="false"
        :active-text-color="variables.menuActiveText"
        :collapse-transition="false"
        mode="vertical"
      >
        <sidebar-item v-for="route in routes" :key="route.path" :item="route" :base-path="route.path" />
      </el-menu>
    </el-scrollbar>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import Logo from './Logo'
import SidebarItem from './SidebarItem'
import variables from '@/styles/variables.scss'

export default {
  components: { SidebarItem, Logo },
  mounted() {
    if (this.appMenus && this.appMenus.length > 0) {
    this.filterRoutes(this.appMenus);
    }
  },
  computed: {
    ...mapGetters([
      'sidebar'
    ]),
    routes() {
      return this.$store.state.app.permissionMenus;
    },
    appMenus() {
      return this.$store.state.app.menus;
    },
    activeMenu() {
      const route = this.$route
      const { meta, path } = route
      // if set path, the sidebar will highlight the path you set
      if (meta.activeMenu) {
        return meta.activeMenu
      }
      return path
    },
    showLogo() {
      return this.$store.state.settings.sidebarLogo
    },
    variables() {
      return variables
    },
    isCollapse() {
      return !this.sidebar.opened
    }
  },
  watch: {
    appMenus(newMenus) {
      if (newMenus && newMenus.length > 0) {
        this.filterRoutes(newMenus);
      }
    }
  },
  methods: {
    filterRoutes(data) {
      const menus = data;
      const routes = this.$router.options.routes;
      const newMenus = routes.filter((route)=>{
        const findRoute = menus.find((menu) => menu.name === route.key);
        if (findRoute) {
          if(route.children && route.children.length > 0) {
            const newChildren = route.children.filter((child) => {
              const findChild = menus.find((r) => r.name === child.key);
              if(findChild) return true;
              else return false;
            });
            route.children = newChildren;
          }
          return true;
        }
        return false;
      });
      this.$store.dispatch('app/setPermissionMenus', newMenus);
    }
  },
}
</script>
