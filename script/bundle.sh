#! /bin/sh

mkdir -p build

node --experimental-sea-config sea-config.json

node -e "require('fs').copyFileSync(process.execPath, 'build/koa-sea.exe')" 

if command -v signtool >/dev/null 2>&1; then
    signtool remove /s build/koa-sea.exe
else
    echo "警告: signtool 命令未找到，跳过签名移除" >&2
fi

npx postject build/koa-sea.exe NODE_SEA_BLOB build/sea-prep.blob --sentinel-fuse NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2