<!--
 * @Author: your name
 * @Date: 2022-03-28 16:38:12
 * @LastEditTime: 2024-07-31 17:05:11
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \DTSWEEKLY_ZHGK\src\Views\OverAll\index.vue
-->
<!-- OverAll -->
<template>
  <div id="overall">
    <Left_box class="leftshow">
      <LeftView />
    </Left_box>
    <!-- <Right_box class="rightshow">
      <RightView />
    </Right_box> -->
  </div>
</template>

<script setup>
import LeftView from "./Left/left-page.vue";
// import RightView from './Right/right-page.vue';
import Left_box from "@/components/bigScreen/left_box.vue";
// import Right_box from '@/components/bigScreen/right_box.vue';
import { watch, onUnmounted } from "vue";
import zhandian from "@/assets/bigScreen/map/b21.png";
import gz from "@/assets/bigScreen/map/gz.png";
import gb from "@/assets/bigScreen/map/gb.png";
import zc from "@/assets/bigScreen/map/zc.png";
import kq from "@/assets/bigScreen/map/b22.png";
import { inject } from "vue";
import { ListHeLiu, ListPoint1 } from "../../js/geo.js";

const listGZ = [
  {
    name: "八级闸",
    positions: [112.974321842194, 28.886024812688],
    type: "闸坝",
  },
];
const listZC = [
  {
    name: "九级闸",
    positions: [112.964687347412, 28.915545893241],
    type: "闸坝",
  },
];
const listGB = [
  {
    name: "古道二闸",
    positions: [112.951340675354, 28.961590640699],
    type: "闸坝",
  },
];
const listKQ = [
  {
    name: "一级闸",
    positions: [112.954570055008, 28.851016946895],
    type: "闸坝",
  },
  {
    name: "二级闸",
    positions: [112.951265573502, 28.867850568962],
    type: "闸坝",
  },
  {
    name: "三级闸",
    positions: [112.97266960144, 28.83694846991],
    type: "闸坝",
  },
  {
    name: "四级闸",
    positions: [113.00637960434, 28.854258911298],
    type: "闸坝",
  },
  {
    name: "古道一闸",
    positions: [112.951662540436, 28.989673141733],
    type: "闸坝",
  },
  {
    name: "黄金河闸门",
    positions: [113.04279767626657, 28.85061538593874],
    type: "闸坝",
  },
  {
    name: "七级闸",
    positions: [112.996573448181, 28.875813054657],
    type: "闸坝",
  },
];

const loadMap = inject("loadMap");
const removeEntities = inject("removeEntities");
// const hideEntities = inject("hideEntities");
const getPointCesium = inject("getPointCesium");
const getLineCesium = inject("getLineCesium");

//点位-闸坝的基础信息配置
const zhabaPoint = {
  Entity: {
    image: kq,
    scale: 0.5,
    pixelOffset: [0, 0],
  },
  lable: { show: false },
};
//点位-站点的基础信息配置
let zhandianPoint = {
  Entity: {
    image: zhandian,
    scale: 0.15,
    pixelOffset: [0, 0],
  },
  lable: {
    show: true,
    scale: 0.4,
    fillColor: "RED",
    backgroundColor: "BLUE",
    pixelOffset: [0, -20],
    distanceDisplayCondition: [0, 13000],
  },
};

// 默认需要加载的
const loadEntity = () => {
  zhabaPoint.Entity.image = gz;
  getPointCesium(listGZ, zhabaPoint.Entity, zhabaPoint.lable); //闸坝 故障
  zhabaPoint.Entity.image = zc;
  getPointCesium(listZC, zhabaPoint.Entity, zhabaPoint.lable); //闸坝 正常
  zhabaPoint.Entity.image = gb;
  getPointCesium(listGB, zhabaPoint.Entity, zhabaPoint.lable); //闸坝 关闭
  zhabaPoint.Entity.image = kq;
  getPointCesium(listKQ, zhabaPoint.Entity, zhabaPoint.lable); //闸坝 开启
  getPointCesium(ListPoint1, zhandianPoint.Entity, zhandianPoint.lable); //站点
  // 线
  getLineCesium(ListHeLiu, "DEEPSKYBLUE", 2); //河流 流域
};
// 切换后需要删除 ，因为再次打开会重新添加实体，避免重复
const removeEntity = () => {
  removeEntities(["水库", "河流", "闸坝", "站点", "渠道"]);
};

watch(
  () => loadMap,
  (load) => {
    if (load.value) {
      setTimeout(() => {
        loadEntity();
      }, 200);
    }
  },
  {
    immediate: true,
    deep: true,
  }
);
onUnmounted(() => {
  removeEntity();
});
</script>
<style lang="scss" scoped>
@keyframes fidein {
  0% {
    background: #000000;
    position: absolute;
  }

  50% {
    background: #00000070;
  }

  100% {
    background: #00000000;
    position: static;
  }
}

#overall {
  width: 100%;
  height: 100%;
  //   background: #000000;
  //   transition: all 2s;
  // animation: fidein 4s ease-in-out forwards;
}

// lxl 出场动画
.leftshow {
  animation: leftshow 2s;
}

.rightshow {
  animation: rightshow 2s;
}

@keyframes leftshow {
  from {
    left: -300px;
  }

  to {
    left: 0px;
  }
}

@keyframes rightshow {
  from {
    right: -300px;
  }

  to {
    right: 0px;
  }
}
</style>
