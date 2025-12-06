import axios from "axios";
import config from "@/config";

// 创建 axios 实例
const service = axios.create({
  baseURL: config.baseUrl, // 使用配置文件中的地址
  timeout: 10000, // 请求超时时间
  headers: {
    "Content-Type": "application/json;charset=utf-8",
  },
});

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    // 在发送请求之前做些什么
    // 例如：config.headers['Authorization'] = 'Bearer ' + getToken()
    return config;
  },
  (error) => {
    // 对请求错误做些什么
    console.error("Request Error:", error);
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    // 对响应数据做点什么
    const res = response.data;
    // 这里可以根据后端返回的状态码进行逻辑处理
    // 例如：if (res.code !== 200) { ... }
    return res;
  },
  (error) => {
    // 对响应错误做点什么
    console.error("Response Error:", error);
    return Promise.reject(error);
  }
);

export default service;
