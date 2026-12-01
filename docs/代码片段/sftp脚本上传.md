```sh
#!/usr/bin/env bash

set -e

# ===== 本地目录 =====
LOCAL_DIR="dist"

# ===== 检查依赖 =====
if ! command -v sshpass >/dev/null 2>&1; then
  echo "❌ 未安装 sshpass"
  echo "macOS 可执行: brew install hudochenkov/sshpass/sshpass"
  exit 1
fi

# ===== 检查本地目录 =====
if [ ! -d "$LOCAL_DIR" ]; then
  echo "❌ 本地目录不存在: $LOCAL_DIR"
  exit 1
fi

# ===== 环境选择 =====
echo "请选择部署环境："
select ENV in "test" "prod"; do
  case "$ENV" in
    test)
      HOST="xxx"
      USER="xxx"
      REMOTE_DIR="static"
      ENV_NAME="测试环境"
      break
      ;;
    prod)
      HOST="xxx"
      USER="xxxx"
      REMOTE_DIR="static"
      ENV_NAME="生产环境"
      break
      ;;
    *)
      echo "请输入 1 或 2"
      ;;
  esac
done

echo "已选择: $ENV_NAME"
echo "目标地址: ${USER}@${HOST}:${REMOTE_DIR}"

# ===== 输入密码 =====
read -r -s -p "请输入 SFTP 密码: " PASSWORD
echo ""

# ===== 开始上传 =====
echo "🚀 开始部署..."

sshpass -p "$PASSWORD" sftp -o StrictHostKeyChecking=no "${USER}@${HOST}" <<EOF
cd ${REMOTE_DIR}
put -r ${LOCAL_DIR}/*
bye
EOF

unset PASSWORD

echo "✅ 部署完成：${ENV_NAME}"
```