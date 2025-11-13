# 大文件上传项目

一个完整的大文件上传解决方案，包含 React + TypeScript 前端和 FastAPI Python 后端。

## 项目结构

```
.
├── frontend/          # React + TypeScript 前端项目
│   ├── src/
│   │   ├── components/
│   │   │   └── FileUpload.tsx  # 文件上传组件
│   │   ├── App.tsx
│   │   └── index.tsx
│   └── package.json
│
└── backend/          # FastAPI Python 后端项目
    ├── main.py       # 主应用文件
    ├── requirements.txt
    └── uploads/      # 上传文件存储目录（自动创建）
```

## 快速开始

### 1. 启动后端服务

```bash
cd backend
pip install -r requirements.txt
python main.py
```

后端服务将在 http://localhost:8000 启动

### 2. 启动前端应用

```bash
cd frontend
npm install
npm start
```

前端应用将在 http://localhost:3000 启动

## 功能特性

### 前端
- ✅ React + TypeScript
- ✅ 现代化的 UI 设计
- ✅ 文件选择与预览
- ✅ 上传进度显示
- ✅ 文件大小格式化显示
- ✅ 错误处理与提示

### 后端
- ✅ FastAPI 框架
- ✅ 文件上传接口
- ✅ CORS 跨域支持
- ✅ 文件大小限制（100MB）
- ✅ 文件列表查询接口
- ✅ 自动 API 文档生成

## API 文档

启动后端服务后，访问：
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## 开发说明

### 前端环境变量

在 `frontend` 目录创建 `.env` 文件（可选）：

```
REACT_APP_API_URL=http://localhost:8000
```

### 后端配置

在 `backend/main.py` 中可以修改：
- `MAX_FILE_SIZE`: 最大文件大小限制
- `UPLOAD_DIR`: 文件上传目录
- CORS 允许的源地址

## 许可证

MIT

