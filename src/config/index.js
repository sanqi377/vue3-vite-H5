// 环境配置
const config = {
  // 开发环境
  development: {
    baseUrl: "/dev", // 触发 vite server 的 proxy 代理
  },
  // 生产环境
  production: {
    baseUrl: "https://api.mcdonalds-demo.com", // 示例线上域名
  },
};

// 根据当前环境导出对应的配置
// import.meta.env.MODE 是 Vite 提供的环境变量，默认为 'development' 或 'production'
export default config[import.meta.env.MODE] || config.development;
