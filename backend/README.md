# 文件上传后端 API

基于 FastAPI 的文件上传服务

## 安装依赖

```bash
pip install -r requirements.txt
```

或使用虚拟环境：

```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

## 启动服务

```bash
python main.py
```

或使用 uvicorn：

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

服务将在 http://localhost:8000 启动

## API 文档

启动服务后，访问以下地址查看 API 文档：

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## API 端点

- `GET /` - 根路径，返回服务状态
- `GET /api/health` - 健康检查
- `POST /api/upload` - 文件上传接口
- `GET /api/files` - 获取已上传文件列表

## 配置

- 上传文件保存在 `uploads/` 目录
- 最大文件大小限制：100MB（可在 `main.py` 中修改 `MAX_FILE_SIZE`）

