<template>
  <div class="left-container">
    <lease-title :rightbox="false">
      工程设施总览
      <template v-slot:slot-bottom>Personnel accounted</template>
    </lease-title>
    <div class="row-content">
      <div class="traffic-data">
        <div class="row">
          <div class="traffic-item">
            <icon-box height="34" width="34">
              <img src="@/assets/bigScreen/home/icon_things@2x.png" />
            </icon-box>
            <div class="traffic-content">
              <div class="label">故障</div>
              <div class="value">
                35
                <div class="suffix">个</div>
              </div>
            </div>
          </div>
          <div class="traffic-item">
            <icon-box height="41" width="41">
              <img src="@/assets/bigScreen/home/icon_health@2x.png" />
            </icon-box>
            <div class="traffic-content">
              <div class="label">正常</div>
              <div class="value">
                261
                <div class="suffix">个</div>
              </div>
            </div>
          </div>

          <div class="traffic-item">
            <icon-box height="34" width="34">
              <img src="@/assets/bigScreen/home/icon_alarm@2x.png" />
            </icon-box>
            <div class="traffic-content">
              <div class="label">关闭</div>
              <div class="value">
                68
                <div class="suffix">个</div>
              </div>
            </div>
          </div>
          <div class="traffic-item">
            <icon-box height="34" width="34">
              <img src="@/assets/bigScreen/home/icon_accident@2x.png" />
            </icon-box>
            <div class="traffic-content">
              <div class="label">开启</div>
              <div class="value">
                156
                <div class="suffix">个</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <lease-title class="lease-title" :rightbox="false">
      关键指标对比
      <template v-slot:slot-bottom>Traffic analysis</template>
    </lease-title>
    <div class="row-content">
      <box height="230" width="730">
        <v3-echarts :options="option14()" :height="200" />
      </box>
    </div>
    <lease-title icon="nenghaoqushi" :rightbox="false">
      设备设施
      <template v-slot:slot-bottom>Consumption trend</template>
    </lease-title>
    <box width="730" height="1050">
      <div class="table-box">
        <div class="table-head">
          <div class="head-item">名称</div>
          <div class="head-item">流量</div>
          <div class="head-item">水量</div>
          <div class="head-item">状态</div>
          <div class="head-item">时间</div>
        </div>
        <div class="table-body">
          <div class="table-body-warp1">
            <div
              :class="['row', item.status == 1 ? '' : 'error']"
              style="color: #ffffffdd"
              v-for="(item, index) in tableList"
              :key="index"
            >
              <div class="col">{{ item.name }}</div>
              <div class="col">{{ item.local }}</div>
              <div class="col">{{ item.local2 }}</div>
              <div
                class="col"
                :style="`color:${tableStatusList[item.status].color}`"
              >
                {{ tableStatusList[item.status].label }}
              </div>
              <div class="col">{{ item.time }}</div>
            </div>
          </div>
        </div>
      </div>
    </box>
  </div>
</template>

<script>
import { defineComponent } from "vue";
import LeaseTitle from "@/components/bigScreen/Lease_title/index-page.vue";
import V3Echarts from "@/components/bigScreen/V3Echarts/index-page.vue";
import {
  option6,
  option1,
  option,
  option3,
  option4,
  option7,
  option8,
  option9,
  option10,
  option11,
  option12,
  option13,
  option14,
} from "./chartOpt/index.js";

import IconBox from "@/components/bigScreen/IconBox/index-page.vue";

import Box from "@/components/bigScreen/Box/index-page.vue";

export default defineComponent({
  components: {
    LeaseTitle,
    V3Echarts,
    IconBox,
    Box,
  },
  setup() {
    const handleHeadBarClick = (item) => {
      item;
    };
    const handleClose = () => {};

    return {
      option6,
      option1,
      option,
      option3,
      option4,
      option7,
      option8,
      option9,
      option10,
      option11,
      option12,
      option13,
      option14,
      handleHeadBarClick,
      handleClose,
      tableStatusList: [
        {
          color: "#41A5A0",
          label: "开启",
        },
        {
          color: "#FFCE7F",
          label: "关闭",
        },
        {
          color: "#FF8A95",
          label: "故障",
        },
      ],
      tableList: [
        {
          id: 1,
          name: "一级站",
          time: "24-7-31 14:35",
          local: "50",
          local2: "50",
          status: 1,
        },
        {
          id: 2,
          name: "二级站",
          time: "24-7-31 14:35",
          local: "100",
          local2: "50",
          status: 0,
        },
        {
          id: 3,
          name: "三级站",
          time: "24-7-31 14:35",
          local: "50",
          local2: "50",
          status: 2,
        },
        {
          id: 4,
          name: "四级站",
          time: "24-7-31 14:35",
          local: "20",
          local2: "50",
          status: 1,
        },
        {
          id: 5,
          name: "五级站",
          time: "24-7-31 14:35",
          local: "100",
          local2: "50",
          status: 0,
        },
        {
          id: 6,
          name: "六级站",
          time: "24-7-31 14:35",
          local: "20",
          local2: "50",
          status: 1,
        },
        {
          id: 7,
          name: "七级站",
          time: "24-7-31 14:35",
          local: "20",
          local2: "50",
          status: 0,
        },
        {
          id: 1,
          name: "八级站",
          time: "24-7-31 14:35",
          local: "50",
          local2: "50",
          status: 1,
        },
        {
          id: 2,
          name: "九级站",
          time: "24-7-31 14:35",
          local: "100",
          local2: "50",
          status: 0,
        },
        {
          id: 3,
          name: "十级站",
          time: "24-7-31 14:35",
          local: "50",
          local2: "50",
          status: 2,
        },
        {
          id: 4,
          name: "十一级站",
          time: "24-7-31 14:35",
          local: "20",
          local2: "50",
          status: 1,
        },
        {
          id: 5,
          name: "十二级站",
          time: "24-7-31 14:35",
          local: "89",
          local2: "50",
          status: 0,
        },
        {
          id: 6,
          name: "十三级站",
          time: "24-7-31 14:35",
          local: "20",
          local2: "50",
          status: 1,
        },
        {
          id: 7,
          name: "十四级站",
          time: "24-7-31 14:35",
          local: "20",
          local2: "50",
          status: 0,
        },
      ],
    };
  },
});
</script>

<style lang="scss" scoped>
.left-container {
  .row-content {
    display: flex;

    .traffic-data {
      @include Padding(16, 0, 0, 0);
      width: 100%;

      .row {
        display: flex;

        .traffic-item {
          display: flex;
          @include MarginRight(29);
          flex: 1;

          &:last-child {
            margin-right: 0;
          }

          .traffic-content {
            display: flex;
            flex-direction: column;
            @include MarginLeft(11);

            .label {
              @include FontSize(14);
              color: #ffffff;
              @include MarginBottom(5);
            }

            .value {
              @include FontSize(26);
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

        .traffic-item:first-child {
          @include MarginBottom(25);
        }
      }
    }
  }

  .introduce-box {
    @include Padding(10, 40, 10, 30);

    .text-box {
      @include Padding(10, 10, 10, 10);
      background: rgba(0, 0, 0, 0.123);
      text-indent: 2em;
      border-radius: 10px;
      display: flex;
      flex-direction: column;

      .row {
        //&:first-child
      }
    }
  }

  .table-box {
    width: 100%;
    height: 100% !important;
    display: flex;
    flex-direction: column;
    @include FontSize(14);
    box-sizing: border-box;
    @include Padding(25, 40, 0, 40);

    .table-head {
      height: 2em;
      display: flex;
      background: #ffffff30;
      line-height: 2em;
      border-bottom: 1px solid rgba(0, 0, 0, 0.1);

      .head-item {
        flex: 1;
        text-align: center;
      }
    }

    .table-body {
      flex: 1;
      overflow-y: hidden;
      //@include wHeight(252);

      .row {
        display: flex;
        width: 100%;
        @include Padding(10, 0, 10, 0);
        box-sizing: border-box;

        .col {
          flex: 1;
          text-align: center;
        }

        &:nth-child(even) {
          background: #ffffff20;
          // color: burlywood;
        }
      }
    }
  }

  .lease-title {
    @include MarginTop(20);
  }
}

.dialog-img {
  @include Width(calc(620 / 5));
  object-fit: cover;
  display: inline-block;
}

.dialog-content {
  display: flex;
  @include Padding(0, 10, 0, 10);
  @include FontSize(14);
  justify-content: space-between;
  flex-wrap: wrap;
  flex-direction: column;
  box-sizing: border-box;

  div {
    //min-width: 60%;
    //max-width: 60%;
    @include wHeight(30);
    @include LineHeight(30);
    color: #ffffff;
    @include LetterSpacing(0.88);
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);

    &:nth-child(odd) {
      //@include MarginRight(30);
    }

    &:last-child {
      width: 100% !important;
      display: flex;

      div {
        width: 50%;
      }
    }
  }
}

.camera-info {
  width: 100%;
  height: 100%;

  video {
    width: 100%;
    @include hHeight(180);
    object-fit: fill;
  }
}

.dialog-bottom {
  @include Padding(5, 10, 10, 10);
  @include FontSize(14);
  display: flex;
  width: 100%;
  justify-content: space-around;
  color: #ffffff;
  @include LetterSpacing(0.88);
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);

  > div {
    // border: 1px #fff solid;
    @include Width(140);
    @include wHeight(35);
    @include LineHeight(35);
    @include BorderRadius(5);
    cursor: pointer;
    transition: 0.5s all;
    text-align: center;
    background: linear-gradient(
      221deg,
      #b1b1b1bf 0%,
      #102a30 45%,
      #b1b1b1bf 100%
    );
    opacity: 1;

    &:hover {
      opacity: 0.8;
    }
  }
}

.inspection-info {
  display: flex;
  @include Padding(0, 10, 0, 10);
  align-items: center;

  width: 100%;
  height: 100%;
  box-sizing: border-box;

  .avatar {
    @include Width(36 * 3.2);
    @include wHeight(48 * 3.5);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .info-box {
    @include FontSize(14);
    @include Padding(0, 0, 0, 15);
    box-sizing: border-box;

    .row {
      display: flex;
      @include LineHeight(30);

      .label {
        width: 6em;
      }

      .value {
        flex: 1;
      }
    }
  }
}
</style>
