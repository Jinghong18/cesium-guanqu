<template>
  <div class="right-container">
    <lease-title icon="tingchechang" :rightbox="false"> 重点工程 </lease-title>
    <div class="row-content">
      <div class="traffic-data">
        <div class="row">
          <div class="traffic-item" v-for="(item, index) in List1" :key="index">
            <icon-box width="24" height="24">
              <img :src="item.img" />
            </icon-box>
            <div class="traffic-content" @click="EntityNameClick(item)">
              <div class="value">
                {{ item.text }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <lease-title :rightbox="false"> 工程对象 </lease-title>
    <div class="row-content">
      <box width="700" height="200">
        <div class="checkBoxRow">
          <div class="checkBox" v-for="(item, index) in List2" :key="index">
            <div class="input">
              <input
                type="checkbox"
                @change="checkedChaneEntity"
                v-model="item.check"
              />
            </div>
            <div class="img">
              <icon-box width="24" height="24">
                <img :src="item.img" />
              </icon-box>
            </div>
            <div class="text">
              {{ item.text }}
            </div>
          </div>
        </div>
      </box>
    </div>

    <lease-title :rightbox="false"> 地理数据 </lease-title>
    <div class="row-content">
      <box width="700" height="200">
        <div class="checkBoxRow">
          <div class="checkBox" v-for="(item, index) in List3" :key="index">
            <div class="input">
              <input
                type="checkbox"
                @change="checkedChaneOther"
                v-model="item.check"
              />
            </div>
            <div class="text">{{ item.text }}</div>
          </div>
        </div>
      </box>
    </div>
  </div>
</template>

<script>
import { defineComponent, toRefs, watch, onUnmounted } from "vue";
import LeaseTitle from "@/components/bigScreen/Lease_title/index-page.vue";
import IconBox from "@/components/bigScreen/IconBox/index-page.vue";

import Box from "@/components/bigScreen/Box/index-page.vue";
import shuiku1 from "@/assets/bigScreen/map/shuiku1.png";
import shuiwen from "@/assets/bigScreen/map/shuiwen.png";
import zhaba from "@/assets/bigScreen/map/b22.png";
import zhandian from "@/assets/bigScreen/map/b21.png";
import { inject } from "vue";
import {
  ListReservoir,
  ListQuDao,
  ListHeLiu,
  ListQuDao2,
  ListPoint1,
  ListPoint2,
} from "../../../js/geo.js";
export default defineComponent({
  components: { LeaseTitle, Box, IconBox },
  setup() {
    const loadMap = inject("loadMap");
    const flyToCesium = inject("flyToCesium");
    const removeEntities = inject("removeEntities");
    const hideEntities = inject("hideEntities");
    const showEntities = inject("showEntities");
    const getPointCesium = inject("getPointCesium");
    const getLineCesium = inject("getLineCesium");
    const initBigMap = inject("initBigMap");
    const initGaoGeWX = inject("initGaoGeWX");
    const initGaoGeJJ = inject("initGaoGeJJ");
    //点位-水库的基础信息配置
    const shuikuPoint = {
      Entity: {
        image: shuiku1,
        scale: 0.1,
        pixelOffset: [0, 0],
      },
      lable: { show: false },
    };
    //点位-闸坝的基础信息配置
    const zhabaPoint = {
      Entity: {
        image: zhaba,
        scale: 0.5,
        pixelOffset: [0, 0],
      },
      lable: { show: false },
    };
    //点位-站点的基础信息配置
    const zhandianPoint = {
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
    const List1 = [
      {
        img: shuiku1,
        text: "三洲水库",

        longitude: 112.94806438221097,
        latitude: 28.843833228233937,
        height: 1355.291194965862,
        heading: 32.79092000583443,
        pitch: -47.08087489948383,
        roll: 359.9989470636921,
      },
      {
        img: shuiku1,
        text: "黄金水库",
        longitude: 112.97772810362156,
        latitude: 28.828298565645937,
        height: 1303.954547045325,
        heading: 352.9587673899306,
        pitch: -43.93402795008515,
        roll: 0.002395520005708153,
      },
      {
        img: shuiwen,
        text: "灰滩河",
        longitude: 112.95071051528147,
        latitude: 28.876374053976456,
        height: 550.6223667134307,
        heading: 338.8848151790319,
        pitch: -22.08820879767959,
        roll: 0.0013616789883373534,
      },
      {
        img: shuiwen,
        text: "北洲河",
        longitude: 112.94644679616734,
        latitude: 28.853523645727286,
        height: 589.0735085303972,
        heading: 19.883181316854763,
        pitch: -27.152327452840307,
        roll: 0.0012586282042679367,
      },
      {
        img: shuiwen,
        text: "黄金河",
        longitude: 113.04156865185884,
        latitude: 28.814780507124677,
        height: 3683.433721655558,
        heading: 340.6698495069562,
        pitch: -43.23494452693681,
        roll: 0.009021090342583023,
      },
      {
        img: zhaba,
        text: "古道一闸",
        longitude: 112.95287724803106,
        latitude: 28.986464146474024,
        height: 149.72524424574715,
        heading: 344.6393304270562,
        pitch: -27.49722329305489,
        roll: 0.0008138211966072546,
      },
      {
        img: zhaba,
        text: "古道二闸",
        longitude: 112.94518085728845,
        latitude: 28.954926622655886,
        height: 361.7302846532454,
        heading: 34.094027745576504,
        pitch: -20.4853746953284,
        roll: 0.0008767942520367619,
      },
      {
        img: zhaba,
        text: "黄金河大桥",
        longitude: 113.04778365335697,
        latitude: 28.845338480582015,
        height: 344.9107786226282,
        heading: 317.48407160626385,
        pitch: -24.53649875736352,
        roll: 0.000451153692419351,
      },
    ];
    const List2 = [
      {
        img: shuiku1,
        text: "水库",
        value: "水库",
        check: true,
      },
      {
        img: shuiwen,
        value: "河流",
        text: "河流",
        check: true,
      },
      {
        img: zhaba,
        value: "闸坝",
        text: "闸坝",
        check: true,
      },
      {
        img: zhandian,
        value: "站点",
        text: "站点",
        check: true,
      },
    ];
    const List3 = [
      {
        text: "bigmap",
        value: "bigmap",
        check: false,
      },
      {
        text: "高德卫星",
        value: "gaodeWX",
        check: false,
      },
      {
        text: "高德街景",
        value: "gaodeJJ",
        check: false,
      },
      {
        value: "河流",
        text: "流域分布",
        check: true,
      },
      {
        value: "渠道",
        text: "渠道分布",
        check: true,
      },
    ];
    // 点击重点工程 视角飞跃到重点工程
    const EntityNameClick = (data) => {
      const { longitude, latitude, height, heading, pitch, roll } = data;
      flyToCesium(longitude, latitude, height, heading, pitch, roll);
    };
    // 显示隐藏工程对象 图例
    const checkedChaneEntity = () => {
      List2.forEach((item) => {
        if (!item.check) {
          hideEntities(item.value);
        } else {
          const has = showEntities(item.value);
          if (!has) {
            addEntities(item.value);
            console.log("需要添加,未初始化", item.value);
          }
        }
      });
    };
    /**
     * 添加实体
     */
    const addEntities = (key) => {
      switch (key) {
        case "水库":
          getPointCesium(ListReservoir, shuikuPoint.Entity, shuikuPoint.lable); // 水库
          break;
        case "河流":
          getLineCesium(ListHeLiu, "DEEPSKYBLUE", 2); //河流 流域
          break;
        case "闸坝":
          getPointCesium(ListPoint2, zhabaPoint.Entity, zhabaPoint.lable); //闸坝
          break;
        case "站点":
          getPointCesium(ListPoint1, zhandianPoint.Entity, zhandianPoint.lable); //站点
          break;
        case "渠道":
          getLineCesium(ListQuDao, "WHITH", 1.5); //大渠道
          getLineCesium(ListQuDao2, "WHITH", 0.5); //小渠道
          break;
        default:
          break;
      }
    };

    // 隐藏显示地理信息数据
    const checkedChaneOther = () => {
      List3.forEach((item) => {
        switch (item.value) {
          case "bigmap":
            // 选中显示地图 取消选中隐藏地图
            initBigMap(item.check);
            break;
          case "gaodeWX":
            // 选中显示地图 取消选中隐藏地图
            initGaoGeWX(item.check);
            break;
          case "gaodeJJ":
            // 选中显示地图 取消选中隐藏地图
            initGaoGeJJ(item.check);
            break;
          default:
            //  河流, 渠道
            if (!item.check) {
              hideEntities(item.value);
            } else {
              const has = showEntities(item.value);
              if (!has) {
                addEntities(item.value);
              }
            }
            break;
        }
      });
    };
    // 默认需要加载的
    const loadEntity = () => {
      // 点
      getPointCesium(ListReservoir, shuikuPoint.Entity, shuikuPoint.lable); // 水库
      getPointCesium(ListPoint2, zhabaPoint.Entity, zhabaPoint.lable); //闸坝
      getPointCesium(ListPoint1, zhandianPoint.Entity, zhandianPoint.lable); //站点
      // 线
      getLineCesium(ListHeLiu, "DEEPSKYBLUE", 2); //河流 流域
      getLineCesium(ListQuDao, "WHITH", 1.5); //大渠道
      getLineCesium(ListQuDao2, "WHITH", 0.5); //小渠道
    };
    // 切换后需要删除 ，因为再次打开会重新添加实体，避免重复
    const removeEntity = () => {
      removeEntities(["水库", "河流", "闸坝", "站点", "渠道"]);
    };

    watch(
      () => loadMap,
      (load) => {
        console.log("load.value", load.value);
        if (load.value)
          setTimeout(() => {
            loadEntity();
          }, 200);
      },
      {
        immediate: true,
        deep: true,
      }
    );
    onUnmounted(() => {
      removeEntity();
    });
    return {
      List1,
      List2,
      List3,
      checkedChaneEntity,
      checkedChaneOther,
      EntityNameClick,
      ...toRefs(self),
    };
  },
});
</script>

<style scoped lang="scss">
.row-content {
  display: flex;
}

.traffic-data {
  @include Padding(16, 0, 0, 0);
  width: 100%;

  .row {
    display: flex;
    flex-wrap: wrap;

    .traffic-item {
      cursor: pointer;
      display: flex;
      @include Width(172);

      &:last-child {
        margin-right: 0;
      }

      .traffic-content {
        display: flex;
        flex-direction: column;
        @include MarginLeft(11);
        @include MarginBottom(50);

        .value {
          @include FontSize(22);
          color: #ffce7f;
          display: flex;
          font-family: Tencent, serif;

          .suffix {
            @include FontSize(16);
            justify-self: flex-end;
            align-self: flex-end;
            color: #93c0ec;
            @include MarginLeft(12.7);
            font-family: Oppo, serif;
          }
        }
      }
    }
  }
}

.checkBoxRow {
  display: flex;
  flex-wrap: wrap;
}

.checkBox {
  display: flex;
  align-items: center;
  @include Width(160);
  @include MarginBottom(30);

  .img {
    margin: 0px 6px 0px 8px;
  }

  .text {
    font-size: 14px;
    color: #fff;
  }
}
</style>
