import XtxImgView from '@/components/imgView/index.vue'
import XtxSku from '@/components/XtxSku/index.vue'
export const componentPlugin = {
  install(app) {
    // app.component('组件名字',组件配置对象)
    app.component('XtxSku', XtxSku)
    app.component('XtxImgView', XtxImgView)
  },
}
