import Cookies from 'js-cookie'
import { getLanguage } from '@/lang/index'
import { getConfigList } from '@/api/config'

const state = {
  sidebar: {
    opened: Cookies.get('sidebarStatus') ? !!+Cookies.get('sidebarStatus') : true,
    withoutAnimation: false
  },
  device: 'desktop',
  language: getLanguage(),
  currency: Cookies.get('currency') || null,
  currencies: [],
  currencyLoaded: false, // <-- ✅ missing before
  menus: [],
  permissionMenus: [],
}

const mutations = {
  TOGGLE_SIDEBAR: state => {
    state.sidebar.opened = !state.sidebar.opened
    state.sidebar.withoutAnimation = false
    if (state.sidebar.opened) {
      Cookies.set('sidebarStatus', 1)
    } else {
      Cookies.set('sidebarStatus', 0)
    }
  },
  CLOSE_SIDEBAR: (state, withoutAnimation) => {
    Cookies.set('sidebarStatus', 0)
    state.sidebar.opened = false
    state.sidebar.withoutAnimation = withoutAnimation
  },
  TOGGLE_DEVICE: (state, device) => {
    state.device = device
  },
  SET_LANGUAGE: (state, language) => {
    state.language = language
    Cookies.set('language', language)
  },
  SET_CURRENCY(state, currency) {
    state.currency = currency
    Cookies.set('currency', currency)
  },
  SET_CURRENCY_LIST(state, list) {
    state.currencies = list
    state.currency = Cookies.get('currency')
    state.currencyLoaded = true
  },
  SET_MENU: (state, menus) => {
    state.menus = menus
  },
  SET_PERMISSION_MENUS: (state, menus) => {
    state.permissionMenus = menus
  }
}

const actions = {
  toggleSideBar({ commit }) {
    commit('TOGGLE_SIDEBAR')
  },
  closeSideBar({ commit }, { withoutAnimation }) {
    commit('CLOSE_SIDEBAR', withoutAnimation)
  },
  toggleDevice({ commit }, device) {
    commit('TOGGLE_DEVICE', device)
  },
  setCurrency({ commit }, currency) {
    commit('SET_CURRENCY', currency)
  },
  setLanguage({ commit }, language) {
    commit('SET_LANGUAGE', language)
  },
  async fetchCurrencyListIfNotLoaded({ state, commit }) {
    if (!state.currencyLoaded) {
      try {
        const response = await getConfigList()
        if (response.status === 0 && Array.isArray(response.data.currencies)) {
          commit('SET_CURRENCY_LIST', response.data.currencies)
          commit('SET_CURRENCY', Cookies.get('currency') || response.data.default)
        } else {
          console.error('Invalid currency data format:', response)
        }
      } catch (error) {
        console.error('Failed to fetch currency from API:', error)
      }
    }
  },
  setMenu({ commit }, menus) {
    commit('SET_MENU', menus)
  },
  setPermissionMenus({ commit }, menus) {
    commit('SET_PERMISSION_MENUS', menus)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
