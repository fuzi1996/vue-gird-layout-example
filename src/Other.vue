<script>
export default {
  name: "Other",
  data() {
    return {
      loading: true,
      parentComponentStatus: '',
      exampleComponent: null,
      error: null
    }
  },
  mounted() {
    this.checkAccessMethod()
    this.initializeComponent()
  },
  methods: {
    checkAccessMethod() {
      // 检查是否在 iframe 中
      if (window.self === window.top) {
        // 不在 iframe 中，说明是直接访问
        this.showRedirectMessage()
        // 延迟跳转，让用户看到提示信息
        setTimeout(() => {
          window.location.href = '/index.html'
        }, 2000)
      }
    },

    showRedirectMessage() {
      // 显示重定向提示
      this.parentComponentStatus = '检测到直接访问，将在 2 秒后跳转到主页面...'
      this.error = '请通过主页面访问此功能'
    },

    initializeComponent() {
      // 如果已经在重定向过程中，不执行初始化
      if (window.self === window.top) {
        this.loading = false
        return
      }

      this.loading = true
      this.error = null

      try {
        // 尝试从父页面获取 Example 组件
        if (this.getParentExampleComponent()) {
          this.parentComponentStatus = '成功连接到父页面 Example 组件'
          console.log('成功初始化组件')
        } else {
          throw new Error('无法访问父页面 Example 组件')
        }
      } catch (error) {
        console.error('初始化失败:', error)
        this.error = error.message
        this.parentComponentStatus = '组件加载失败，请检查父页面是否正确提供 Example 组件'
      } finally {
        this.loading = false
      }
    },

    getParentExampleComponent() {
      try {
        // 安全地获取父页面的 Example 组件
        if (window.parent && window.parent.exampleComponent) {
          this.exampleComponent = window.parent.exampleComponent
          console.log('成功获取 Example 组件:', this.exampleComponent.name || 'Example')
          return true
        }
        return false
      } catch (error) {
        console.error('获取父页面组件失败:', error)
        return false
      }
    },

    refreshComponent() {
      this.initializeComponent()
    }
  },

  render(h) {
    // 检查是否在重定向中
    if (window.self === window.top) {
      return h('div', {
        attrs: { id: 'other' },
        style: {
          textAlign: 'center',
          padding: '50px',
          fontFamily: 'Arial, sans-serif'
        }
      }, [
        h('h1', { style: { color: '#409eff', marginBottom: '30px' } }, '页面重定向'),
        h('div', { style: { marginBottom: '30px' } }, [
          h('div', { style: { fontSize: '18px', marginBottom: '15px' } }, '🔄 正在跳转到主页面...'),
          h('div', { style: { fontSize: '14px', color: '#909399' } }, this.parentComponentStatus),
          h('div', { style: { fontSize: '14px', color: '#f56c6c', marginTop: '10px' } }, this.error)
        ]),
        h('div', { style: { color: '#67c23a', fontSize: '14px' } }, '请使用主页面访问 Grid Layout 功能')
      ])
    }

    // 加载状态
    if (this.loading) {
      return h('div', {
        attrs: { id: 'other' },
        style: {
          textAlign: 'center',
          padding: '50px',
          fontFamily: 'Arial, sans-serif'
        }
      }, [
        h('h1', 'Vue Grid Layout 示例'),
        h('div', '正在加载父页面组件...')
      ])
    }

    // 错误状态
    if (this.error) {
      return h('div', {
        attrs: { id: 'other' },
        style: {
          textAlign: 'center',
          padding: '50px',
          fontFamily: 'Arial, sans-serif'
        }
      }, [
        h('h1', 'Vue Grid Layout 示例'),
        h('div', { style: { color: '#f56c6c', marginBottom: '20px' } }, [
          h('p', `错误: ${this.error}`),
          h('p', { style: { fontSize: '14px', color: '#909399' } }, this.parentComponentStatus)
        ]),
        h('button', {
          on: { click: this.refreshComponent },
          style: {
            padding: '10px 20px',
            backgroundColor: '#409eff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }
        }, '重新加载')
      ])
    }

    // 成功状态 - 直接渲染 Example 组件，不传递任何 props
    if (this.exampleComponent) {
      return h('div', { attrs: { id: 'other' } }, [
        // 状态信息
        h('div', {
          style: {
            padding: '10px',
            margin: '10px auto',
            maxWidth: '1200px',
            backgroundColor: '#f0f9ff',
            border: '1px solid #b3d8ff',
            borderRadius: '4px',
            color: '#409eff',
            fontSize: '14px'
          }
        }, this.parentComponentStatus),

        // 直接渲染父页面的 Example 组件，让它使用自己的数据
        h(this.exampleComponent),

        // 刷新按钮
        h('div', {
          style: {
            textAlign: 'center',
            marginTop: '20px',
            padding: '20px'
          }
        }, [
          h('button', {
            on: { click: this.refreshComponent },
            style: {
              padding: '8px 16px',
              backgroundColor: '#67c23a',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }
          }, '刷新组件'),
          h('span', {
            style: {
              marginLeft: '10px',
              fontSize: '12px',
              color: '#909399'
            }
          }, '组件使用自己的布局数据')
        ])
      ])
    }

    // 空状态
    return h('div', {
      attrs: { id: 'other' },
      style: {
        textAlign: 'center',
        padding: '50px',
        fontFamily: 'Arial, sans-serif'
      }
    }, [
      h('h1', 'Vue Grid Layout 示例'),
      h('div', { style: { color: '#909399' } }, '无法加载组件'),
      h('button', {
        on: { click: this.refreshComponent },
        style: {
          padding: '10px 20px',
          backgroundColor: '#409eff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginTop: '20px'
        }
      }, '重新加载')
    ])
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
  margin-top: 30px;
  padding: 20px;
}

.info-panel {
  max-width: 1200px;
  margin: 0 auto 20px;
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

.loading-container {
  max-width: 600px;
  margin: 100px auto;
  text-align: center;
}

.error-message {
  padding: 20px;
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
