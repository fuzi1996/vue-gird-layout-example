<template>
  <div id="app">
    <h1>主页面 - Grid Layout 示例</h1>
    <div class="iframe-container">
      <h2>内嵌 Grid Layout 页面</h2>
      <div class="iframe-wrapper">
        <iframe
          src="/other.html"
          frameborder="0"
          class="grid-iframe"
          title="Vue Grid Layout 示例"
          @load="onIframeLoad"
        ></iframe>
      </div>
    </div>
  </div>
</template>

<script>
import Example from './example.vue'

export default {
  name: "App",
  mounted() {
    window.exampleComponent = Example
  },
  methods: {
    onIframeLoad() {
      // iframe 加载完成后，可以将数据传递给子页面
      console.log('iframe 加载完成')
    }
  }
};
</script>

<style>
#app {
  font-family: "Avenir", Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 20px;
  padding: 20px;
}

.iframe-container {
  max-width: 1400px;
  margin: 0 auto;
  text-align: left;
}

.iframe-container h2 {
  text-align: center;
  margin-bottom: 20px;
  color: #409eff;
  font-size: 24px;
}

.iframe-wrapper {
  width: 100%;
  height: 800px;
  border: 2px solid #e4e7ed;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  background: #fff;
}

.grid-iframe {
  width: 100%;
  height: 100%;
  border: none;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .iframe-wrapper {
    height: 600px;
  }

  #app {
    padding: 10px;
  }

  .iframe-container h2 {
    font-size: 20px;
  }
}

@media (max-width: 480px) {
  .iframe-wrapper {
    height: 500px;
  }

  .iframe-container h2 {
    font-size: 18px;
  }
}
</style>
