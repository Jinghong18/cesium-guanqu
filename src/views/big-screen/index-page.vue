<template>
  <Hearder></Hearder>
  <div class="container-integrate">
    <YeWu1 v-if="yeWuKey == 1"></YeWu1>
    <YeWu2 v-if="yeWuKey == 2"></YeWu2>
    <YeWu3 v-if="yeWuKey == 3"></YeWu3>
    <TopBtn @clicks="topBtnbtnClick" :list="headBarList"></TopBtn>
    <BottomBtn @btnClick="BottomBtnbtnClick" :yeWuKey="yeWuKey"></BottomBtn>
    <div id="cesiumContainer"></div>
    <div id="heatmap" v-show="false"></div>

    <div id="video" v-if="videShow">
      <div class="result-header">
        <div class="result-header-title">全景观测</div>
        <div
          class="result-header-close"
          @click="
            () => {
              videShow = false;
            }
          "
        >
          x
        </div>
      </div>
      <div id="viewer2" style="width: 80vw; height: 80vh"></div>
      <!-- <video src="@/assets/car.mp4" muted autoplay loop></video> -->
    </div>
    <div id="result">
      <div class="result-header">
        <div class="result-header-title">{{ infoData.name || "title" }}</div>
        <div class="result-header-close" @click="hideLayerCesium()">x</div>
      </div>

      <div class="result-content">
        <div class="result-content-item">
          <div class="result-content-item-lable">状态</div>
          <div class="result-content-item-value">
            {{ infoData.state ? "正常" : "离线" }}
          </div>
        </div>
      </div>

      <div class="result-jiantou"></div>
    </div>
    <div id="rightMenu">
      <div>
        <div
          :class="{ list: true, listhover: rightMenuKey === 1 }"
          @click="rightMenuKeyChange(1)"
        >
          查看当前坐标
        </div>
        <div
          :class="{ list: true, listhover: rightMenuKey === 2 }"
          @click="rightMenuKeyChange(2)"
        >
          查看当前视角
        </div>
        <div
          :class="{ list: true, listhover: rightMenuKey === 3 }"
          @click="rightMenuKeyChange(3)"
        >
          图上量算
        </div>
        <div
          :class="{ list: true, listhover: rightMenuKey === 4 }"
          @click="rightMenuKeyChange(4)"
        >
          天气模拟
        </div>
        <div
          class="list"
          @click="
            () => {
              hideLayerCesium();
              rightMenuKeyChange(0);
            }
          "
        >
          关闭菜单
        </div>
      </div>
      <div class="listContent" v-if="rightMenuKey">
        <div v-if="rightMenuKey == 1">
          <div class="list">经度：{{ positionsClick.longitude }}</div>
          <div class="list">纬度：{{ positionsClick.latitude }}</div>
        </div>
        <div v-if="rightMenuKey == 2">
          <div class="list">经度：{{ cameraData.longitude }}</div>
          <div class="list">纬度：{{ cameraData.latitude }}</div>
          <div class="list">高度:{{ cameraData.height }}</div>
          <div class="list">航向角：{{ cameraData.heading }}</div>
          <div class="list">俯仰角：{{ cameraData.pitch }}</div>
          <div class="list">翻滚角：{{ cameraData.roll }}</div>
        </div>
        <div v-if="rightMenuKey == 3">
          <div
            class="list"
            @click="
              draw.addEntity('point');
              hideLayerCesium();
            "
          >
            标点
          </div>
          <div
            class="list"
            @click="
              draw.addEntity('line');
              hideLayerCesium();
            "
          >
            画线
          </div>
          <div
            class="list"
            @click="
              draw.addEntity('polygon');
              hideLayerCesium();
            "
          >
            多边形
          </div>
          <div
            class="list"
            @click="
              draw.addEntity('circle');
              hideLayerCesium();
            "
          >
            圆形
          </div>
          <div
            class="list"
            @click="
              draw.addEntity('rectangle');
              hideLayerCesium();
            "
          >
            矩形
          </div>
          <div
            class="list"
            @click="
              draw.addEntity('range');
              hideLayerCesium();
            "
          >
            测距
          </div>
          <div
            class="list"
            @click="
              draw.addEntity('area');
              hideLayerCesium();
            "
          >
            测面积
          </div>
          <div
            class="list"
            @click="
              draw.exportEntities();
              hideLayerCesium();
            "
          >
            数据导出
          </div>
          <div class="list" @click="draw.removeAll()">清空测量</div>
          <div class="listTile">点击滚轮结束</div>
        </div>
        <div v-if="rightMenuKey == 4">
          <div
            class="list"
            @click="
              getRainCesium(1);
              hideLayerCesium();
            "
          >
            小雨
          </div>
          <div
            class="list"
            @click="
              getRainCesium(2);
              hideLayerCesium();
            "
          >
            中雨
          </div>
          <div
            class="list"
            @click="
              getRainCesium(3);
              hideLayerCesium();
            "
          >
            大雨
          </div>
          <div
            class="list"
            @click="
              getRainCesium(4);
              hideLayerCesium();
            "
          >
            特大暴雨
          </div>
          <div
            class="list"
            @click="
              getSnowCesium();
              hideLayerCesium();
            "
          >
            降雪
          </div>
          <div class="list" @click="animationRainSnowHide(['Rain', 'Snow'])">
            清空模拟
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
//*=================*感*谢*支*持*正*版*===============*//*
//* *【*原*创*归*属*声*明*】* *//*
//* *本*源*码*唯*一*原*创*作*者*：*闲*鱼*「*向*上*的*阳*光*李*子*」* *//*
//* *官*方*唯*一*售*卖*链*接*：* *//*
//* *【*闲*鱼*】*h*t*t*p*s*:*/*/m*.*t*b*.*c*n*/*h*.*h*D*f*c*L*s*q*?*t*k*=*n*g*q*H*4*N*c*K*C*j*o* *C*Z*1*9*3* *//*
//* *（*点*击*直*接*打*开*，*含*更*多*优*质*源*码*）* *//*
//* *💡* *授*权*说*明*：* *//*
//* *允*许*学*习*/*二*次*开*发*（*二*创*可*售*）*，*严*禁*原*封*不*动*二*次*售*卖* *//*
//* *💰* *价*格*说*明*：* *//*
//* *本*店*源*码* *1*0*-*3*5* *元*，*性*价*比*亲*民*。* *//*
//* *若*遇*盗*版*高*价*，*实*属*遗*憾*；*若*遇*更*低*价*格*，*完*全*理*解*，*望*大*家*拿*到*靠*谱*源*码*。* *//*
//* *📞* *定*制*服*务*：* *//*
//* *W*W*X*X*：*z*h*o*u*l*a*o*b*a*n*0*0* *//*
//* *承*接*各*类*定*制*开*发*，*价*格*公*道*，*童*叟*无*欺* *//*
//* *支*持*：*数*字*孪*生*大*屏*、*t*h*r*e*e*.*j*s*、*C*e*s*i*u*m*、*小*程*序*、*A*P*P* *//*
//* *恳*请*支*持*原*创*，*微*小*改*动*也*是*尊*重* *//*
//* *侵*权*必*究*，*感*谢*理*解*！* *//*
//*=================*承*接*各*类*定*制*开*发*===============*//*
import { onMounted, reactive, ref, provide } from "vue";
import Hearder from "./compoments/heard-page.vue";
import * as Cesium from "cesium";

import YeWu1 from "./compoments/yewu1/yewu1-page.vue";
import YeWu2 from "./compoments/yewu2/yewu1-page.vue";
import YeWu3 from "./compoments/yewu3/yewu1-page.vue";
import TopBtn from "./compoments/top-btn.vue";
import BottomBtn from "./compoments/bottom-btn.vue";
import dataRaw from "./js/water.json";
import h337 from "heatmap.js"; // heatmap.js 默认导出为 h337yarn

import {
  initCesium,
  initThree,
  initBigMap,
  initGaoGeJJ,
  initGaoGeWX,
  flyToCesium,
  viewerCesium,
  eventCesiumThree,
  eventCesiumEntity,
  showLayerCesium,
  hideLayerCesium,
  getSnowCesium,
  createShuiCesium,
  loop,
  getLineCesium,
  getPolygonHolesCesium,
  getPolygonCesium,
  getWallLightCesium,
  getPointCesium,
  getRainCesium,
  hideEntities,
  showEntities,
  removeEntities,
  eventCesiumRight,
  animationRainSnowHide,
  getDBModelThree,
} from "./js/threeCesium";
import { ListGuanQu, ListWater } from "./js/geo";
import Draw from "./js/drawCesium.js";

import { Math as CesiumMath } from "cesium";

import vrImg from "@/assets/bigScreen/zhaVR.jpg";
import { Viewer } from "photo-sphere-viewer";
import "photo-sphere-viewer/dist/photo-sphere-viewer.css";

const loadMap = ref(false);
let viewer = null;
let draw = null;

// 右键菜单事件
const rightMenuKey = ref(0);
// 当前场景经纬度
let cameraData = {
  longitude: null,
  latitude: null,
  height: null,
  heading: null,
  pitch: null,
  roll: null,
};
// 点击时获取的经纬度
let positionsClick = {
  longitude: null,
  latitude: null,
};

// 业务切换key
const yeWuKey = ref(2);
// 是否显示视频弹窗
const videShow = ref(false);

// 头部list数据
const headBarList = [
  {
    title: "淹没分析",
    isActive: false,
  },
  {
    title: "台风预测",
    isActive: false,
  },
];
// 表单显示数据
const infoData = reactive({
  name: "",
  state: null,
});

/**
 * 底部按钮命令 切换业务
 * @param {number} key
 */
const BottomBtnbtnClick = (key) => {
  yeWuKey.value = key;
  hideLayerCesium();
  flyToCesium(
    112.87872290590983,
    28.75551593575117,
    12637.904657622417,
    23.383326957441604,
    -35.87235495607164,
    0.06052328325251893
  );
};
/**
 * 头部按钮命令
 */
const topBtnbtnClick = (key) => {
  const { isActive, title } = key;
  switch (title) {
    case "淹没分析":
      checkWaterHot(isActive);
      break;
    case "台风预测":
      checkWindHot(isActive);
      break;
  }
};
function checkWaterHot(type) {
  console.log(type);
  console.log("水库热力");
  addHeatmap();
}
function addHeatmap() {
  var points = [];
  var max = 0.01;

  // 热力图尺寸
  var width = 500;
  var height = 450;

  // 热力图区域 左下角 右上角
  // 热力图区域 左下角 右上角
  var latMin = 28.847312973149023;
  var lonMin = 112.87380871486972;

  var latMax = 28.980509179092422;
  var lonMax = 113.02192852459538;
  // // 最小
  // viewer.entities.add({
  //   name: "最小",
  //   position: Cesium.Cartesian3.fromDegrees(lonMin, latMin, 1000), // 经度、纬度、高度
  //   point: {
  //     pixelSize: 10,              // 点的大小
  //     color: Cesium.Color.RED,    // 点的颜色
  //     outlineColor: Cesium.Color.WHITE, // 外边框颜色
  //     outlineWidth: 2             // 外边框宽度
  //   },
  // });
  // viewer.entities.add({
  //   name: "最大",
  //   position: Cesium.Cartesian3.fromDegrees(lonMax, latMax, 1000), // 经度、纬度、高度
  //   point: {
  //     pixelSize: 10,              // 点的大小
  //     color: Cesium.Color.GRENN,    // 点的颜色
  //     outlineColor: Cesium.Color.WHITE, // 外边框颜色
  //     outlineWidth: 2             // 外边框宽度
  //   },
  // });

  // dataRaw[0].forEach(item => {
  //   viewer.entities.add({
  //     name: "最大",
  //     position: Cesium.Cartesian3.fromDegrees(item.lon, item.lat, 1000), // 经度、纬度、高度
  //     point: {
  //       pixelSize: 10,              // 点的大小
  //       color: Cesium.Color.ORANGE,    // 点的颜色
  //       outlineColor: Cesium.Color.WHITE, // 外边框颜色
  //       outlineWidth: 2             // 外边框宽度
  //     },
  //   });
  // })
  let currentFrame = 0; // 当前帧索引
  const totalFrames = dataRaw.length; // 总帧数
  let heatmapInstance;

  function getMaterial(frameIndex) {
    points = [];

    const frameData = dataRaw[frameIndex];

    for (var i = 0; i < frameData.length; i++) {
      var dataItem = frameData[i];
      // 归一化处理
      var point = {
        x: Math.floor(((dataItem.lon - lonMin) / (lonMax - lonMin)) * width),
        y: Math.floor(((latMax - dataItem.lat) / (latMax - latMin)) * height),
        value: Math.floor(dataItem.value),
      };
      max = Math.max(max, dataItem.value);
      points.push(point);
    }

    if (!heatmapInstance) {
      heatmapInstance = h337.create({
        container: document.querySelector("#heatmap"),
        radius: 5, // 默认值是 40，可以根据需要缩小，比如设置为 10 或 20
      });
    }

    heatmapInstance.setData({
      max: 10,
      min: -1,
      data: points,
    });

    // 获取热力图 Canvas 并复制一份
    const canvas = document.querySelector(".heatmap-canvas");
    const newCanvas = document.createElement("canvas");
    newCanvas.width = canvas.width;
    newCanvas.height = canvas.height;
    const ctx = newCanvas.getContext("2d");
    ctx.drawImage(canvas, 0, 0);

    return newCanvas;
  }

  // Cesium 材质动态绑定
  const dynamicImage = new Cesium.CallbackProperty(() => {
    return getMaterial(currentFrame);
  }, false);

  viewer.entities.add({
    name: "heatmap",
    rectangle: {
      coordinates: Cesium.Rectangle.fromDegrees(lonMin, latMin, lonMax, latMax),
      material: new Cesium.ImageMaterialProperty({
        image: dynamicImage,
        transparent: true,
      }),
      // outline: true,
    },
  });

  // const borderCoordsWithHeight = [
  //   [lonMin, latMin, 200],
  //   [lonMax, latMin, 200],
  //   [lonMax, latMax, 200],
  //   [lonMin, latMax, 200],
  //   [lonMin, latMin, 200]
  // ];

  // viewer.entities.add({
  //   name: 'rectangle-border',
  //   polyline: {
  //     positions: Cesium.Cartesian3.fromDegreesArrayHeights(
  //       borderCoordsWithHeight.flat()
  //     ),
  //     width: 2,
  //     material: Cesium.Color.RED,
  //     clampToGround: false
  //   }
  // });

  // 每秒更新一帧
  setInterval(() => {
    currentFrame = (currentFrame + 1) % totalFrames;
  }, 2000);
}
function checkWindHot(type) {
  if (type) {
    console.log("台风热力");
  }
}
/**
 * 点击事件函数 回调函数
 * threeData 模型数据
 * longitude 经度
 * latitude 纬度
 */
const eventMapEnty = (data) => {
  hideLayerCesium();
  if (data?.type == "站点" || data?.type == "水库" || data?.type == "闸坝") {
    infoData.name = data.name;
    infoData.state = "在线";
    showLayerCesium(data.positions, 10, [130, -50], "result");
  }
  // if (data?.type == "地块") {
  //   infoData.name = data.name;
  //   infoData.state = "用水量：18";
  //   showLayerCesium(data.positions, 10, [130, -50], "result");
  // }
};

const eventRight = (data) => {
  if (data.longitude || data.latitude) {
    Object.assign(cameraData, data.cameraData);
    Object.assign(positionsClick, data);
    showLayerCesium([data.longitude, data.latitude], 10, [62, 0], "rightMenu");
  }
};

// 右击弹窗 菜单点击事件切换子菜单
const rightMenuKeyChange = (key) => {
  rightMenuKey.value = key;
};

//批量增加模型
const initDBModel = () => {
  const listYiQi = [
    {
      url: "modal/yiqi.glb",
      set: { x: 200, y: 200, z: 200 },
      position: { x: 0, y: 0, z: 0 },
      rotation: { x: CesiumMath.PI / 2, y: 0, z: 0 },
      data: {
        name: "视频监控",
        state: "正常",
        type: "视频站",
      },
      minWGS: [112.95123186506785, 28.98848086349826],
      maxWGS: [112.95123540595782, 28.988503121499466],
    },
    {
      url: "modal/yiqi.glb",
      set: { x: 200, y: 200, z: 200 },
      position: { x: 0, y: 0, z: 0 },
      rotation: { x: CesiumMath.PI / 2, y: 0, z: 0 },
      data: {
        name: "视频监控1",
        state: "正常",
        type: "视频站",
      },
      minWGS: [112.95195842846871, 28.988827335813323],
      maxWGS: [112.95196514951824, 28.98883991622853],
    },

    {
      url: "modal/yiqi.glb",
      set: { x: 200, y: 200, z: 200 },
      position: { x: 0, y: 0, z: 0 },
      rotation: { x: CesiumMath.PI / 2, y: 0, z: 0 },
      data: {
        name: "视频监控2",
        state: "正常",
        type: "视频站",
      },
      minWGS: [112.95276932961808, 28.989197344269456],
      maxWGS: [112.95278105674319, 28.9892087862839],
    },
    {
      url: "modal/qiao.glb",
      set: { x: 50, y: 50, z: 50 },
      position: { x: 0, y: 0, z: -5 },
      rotation: { x: CesiumMath.PI / 2, y: 0, z: 0 },
      data: {
        name: "黄金河大桥",
        state: "正常",
        type: "桥梁",
      },
      minWGS: [113.04289748963981, 28.84920790902357],
      maxWGS: [113.04275341079331, 28.85081093560235],
    },
  ];
  listYiQi.forEach((item) => {
    const { url, set, position, rotation, data, minWGS, maxWGS } = item;
    getDBModelThree(url, set, position, rotation, data, minWGS, maxWGS);
  });
};
// 点击模型事件
const eventThree = (DBData) => {
  if (DBData?.threeData?.data?.type == "视频站") {
    hideLayerCesium();
    videShow.value = true;
    setTimeout(() => {
      new Viewer({
        container: document.querySelector("#viewer2"),
        panorama: vrImg, //初始化客厅
        fisheye: 1,
      });
    }, 500);
  }
};

// 地图组件是否加载完毕
provide("loadMap", loadMap);
// 视角飞跃
provide("flyToCesium", flyToCesium);
// 隐藏
provide("hideEntities", hideEntities);
// 删除
provide("removeEntities", removeEntities);
// 显示
provide("showEntities", showEntities);
// 增加 点位
provide("getPointCesium", getPointCesium);
// 线
provide("getLineCesium", getLineCesium);
// 多边形
provide("getPolygonCesium", getPolygonCesium);
// 切换地图
provide("initBigMap", initBigMap);
provide("initGaoGeJJ", initGaoGeJJ);
provide("initGaoGeWX", initGaoGeWX);

onMounted(() => {
  // 初始化地图
  initCesium("cesiumContainer");

  // 标绘对象
  // 视角
  viewerCesium(
    112.87872290590983,
    28.75551593575117,
    12637.904657622417,
    23.383326957441604,
    -35.87235495607164,
    0.06052328325251893
  );
  // 加载实体
  createShuiCesium(ListWater); //水流材质
  getWallLightCesium(ListGuanQu); //灌区描边发光 围墙
  getPolygonHolesCesium(ListGuanQu); //灌区显示，周边黑色 镂空多边形

  // 点击实体事件
  eventCesiumEntity(eventMapEnty);
  // 右击事件
  eventCesiumRight(eventRight);

  initThree();

  // 添加模型
  initDBModel();
  // 点击模型事件
  eventCesiumThree(eventThree);
  // 渲染
  viewer = loop();
  draw = new Draw(viewer);
  loadMap.value = true;
});
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
}

#heatmap {
  width: 500px;
  height: 450px;
}

#cesiumContainer,
.container-integrate {
  position: fixed;
  top: 0px;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

#cesiumContainer > canvas {
  position: absolute;
  top: 0;
  left: 0;
  /* 设置鼠标事件穿透 */
  pointer-events: none;
}

.side {
  position: absolute;
  top: 0px;
  left: 0px;
  background: #1847698c;
  padding: 20px;
  line-height: 40px;
  height: 300px;
}

#infoBox {
  position: fixed;
  width: 150px;
  height: 80px;
  background-color: rgba(0, 0, 0, 0.226);
  border: 1px solid rgb(90, 90, 90);
}

#title {
  font-weight: 800;
}

.btnBox {
  position: fixed;
  top: 0px;
}
#result {
  width: 200px;
  background-color: #000e359c;
  border: none;
  border-bottom: 1px solid rgb(0, 225, 255);
}

#video {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background-color: #000e359c;
  z-index: 999;
}

.result-header {
  background-color: #00284e;
  display: flex;
  justify-content: space-between;
  padding: 4px 6px;
}

.result-header-title,
.result-header-close {
  color: #fff;
  cursor: pointer;
}

.result-content {
  padding: 6px 8px;
  margin-bottom: 20px;
}

.result-content-item {
  display: flex;
  justify-content: space-between;
  background: rgba(0, 0, 0, 0.397);
  padding: 10px;
  font-size: 14px;
  margin-bottom: 8px;
  color: #fff;
}

.result-jiantou {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: -11px;
  width: 0;
  height: 0;
  border-top: 10px solid transparent;
  border-bottom: 10px solid transparent;
  border-right: 10px solid blue;
}

#rightMenu {
  background: #2e2e2e;
}

.list {
  min-width: 100px;
  max-width: 100%;
  cursor: pointer;
  background: #272727;
  color: #fff;
  padding: 6px 12px;
  margin: 1px;
}

.list:hover {
  background: #474747;
}

.listhover {
  background: #474747;
}

.listContent {
  background: #272727;
  position: absolute;
  top: 0px;
  left: 130px;
  min-width: 100px;
  max-width: 300px;
  height: 300px;
  color: #fff;
}

.listTile {
  padding: 6px 12px;
}
</style>
