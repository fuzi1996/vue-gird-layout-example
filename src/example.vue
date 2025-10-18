<template>
  <div id="other">
    <h1>Vue Grid Layout 示例</h1>
    <div class="layout-container">
      <grid-layout
        :layout.sync="layout"
        :col-num="12"
        :row-height="30"
        :is-draggable="true"
        :is-resizable="true"
        :is-mirrored="false"
        :vertical-compact="true"
        :margin="[10, 10]"
        :use-css-transforms="true"
      >
        <grid-item
          v-for="item in layout"
          :key="item.i"
          :x="item.x"
          :y="item.y"
          :w="item.w"
          :h="item.h"
          :i="item.i"
        >
          <div class="grid-item-content">
            <span class="text">{{ item.text }}</span>
            <el-button
              type="danger"
              size="mini"
              @click="removeItem(item.i)"
              class="remove-btn"
            >
              删除
            </el-button>
          </div>
        </grid-item>
      </grid-layout>

      <div class="controls">
        <el-button type="primary" @click="addItem">添加网格项</el-button>
        <el-button @click="resetLayout">重置布局</el-button>
      </div>
    </div>
  </div>
</template>

<script>
import { GridLayout, GridItem } from 'vue-grid-layout'

export default {
  name: "Example",
  components: {
    GridLayout,
    GridItem
  },
  data() {
    return {
      layout: [
        { x: 0, y: 0, w: 2, h: 3, i: "0", text: "卡片 1" },
        { x: 2, y: 0, w: 2, h: 3, i: "1", text: "卡片 2" },
        { x: 4, y: 0, w: 2, h: 3, i: "2", text: "卡片 3" },
        { x: 6, y: 0, w: 2, h: 3, i: "3", text: "卡片 4" },
        { x: 8, y: 0, w: 2, h: 3, i: "4", text: "卡片 5" },
        { x: 10, y: 0, w: 2, h: 3, i: "5", text: "卡片 6" },
        { x: 0, y: 3, w: 3, h: 3, i: "6", text: "大卡片 1" },
        { x: 3, y: 3, w: 3, h: 3, i: "7", text: "大卡片 2" },
        { x: 6, y: 3, w: 3, h: 3, i: "8", text: "大卡片 3" },
        { x: 9, y: 3, w: 3, h: 3, i: "9", text: "大卡片 4" }
      ]
    }
  },
  methods: {
    addItem() {
      const newItem = {
        x: (this.layout.length * 2) % 12,
        y: Math.floor(this.layout.length / 6) * 3,
        w: 2,
        h: 3,
        i: this.layout.length.toString(),
        text: `新卡片 ${this.layout.length + 1}`
      }
      this.layout.push(newItem)
    },

    removeItem(id) {
      this.layout = this.layout.filter(item => item.i !== id)
    },

    resetLayout() {
      this.layout = [
        { x: 0, y: 0, w: 2, h: 3, i: "0", text: "卡片 1" },
        { x: 2, y: 0, w: 2, h: 3, i: "1", text: "卡片 2" },
        { x: 4, y: 0, w: 2, h: 3, i: "2", text: "卡片 3" },
        { x: 6, y: 0, w: 2, h: 3, i: "3", text: "卡片 4" },
        { x: 8, y: 0, w: 2, h: 3, i: "4", text: "卡片 5" },
        { x: 10, y: 0, w: 2, h: 3, i: "5", text: "卡片 6" },
        { x: 0, y: 3, w: 3, h: 3, i: "6", text: "大卡片 1" },
        { x: 3, y: 3, w: 3, h: 3, i: "7", text: "大卡片 2" },
        { x: 6, y: 3, w: 3, h: 3, i: "8", text: "大卡片 3" },
        { x: 9, y: 3, w: 3, h: 3, i: "9", text: "大卡片 4" }
      ]
    }
  }
}
</script>

<style>
#other {
  font-family: "Avenir", Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
  padding: 20px;
}

.layout-container {
  max-width: 1200px;
  margin: 0 auto;
}

.grid-item-content {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 8px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.grid-item-content:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.text {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 10px;
}

.remove-btn {
  position: absolute;
  top: 5px;
  right: 5px;
  opacity: 0.8;
}

.remove-btn:hover {
  opacity: 1;
}

.controls {
  margin-top: 30px;
  text-align: center;
}

.controls .el-button {
  margin: 0 10px;
}

.vue-grid-layout {
  background: #f5f7fa;
  border-radius: 8px;
  padding: 10px;
}

.vue-grid-item {
  transition: all 200ms ease;
  transition-property: left, top;
}

.vue-grid-item.cssTransforms {
  transition-property: transform;
}

.vue-grid-item.resizing {
  opacity: 0.9;
}

.vue-grid-item.vue-draggable-dragging {
  transition: none;
  z-index: 3;
}

.vue-grid-item.no-touch {
  touch-action: none;
}

.vue-grid-item.vue-grid-placeholder {
  background: #409eff;
  opacity: 0.2;
  transition-duration: 100ms;
  z-index: 2;
  user-select: none;
  border-radius: 8px;
}
</style>
