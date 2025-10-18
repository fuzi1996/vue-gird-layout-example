import Vue from "vue";
import Other from "./Other.vue";
import ElementUI from "element-ui";
import "element-ui/lib/theme-chalk/index.css";
Vue.config.productionTip = false;
Vue.use(ElementUI);
new Vue({
  render: (h) => h(Other),
}).$mount("#other");
