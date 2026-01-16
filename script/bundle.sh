#! /bin/sh

APPNAME="koa-sea-1"

mkdir -p build

node --experimental-sea-config sea-config.json

node -e "require('fs').copyFileSync(process.execPath, 'build/$APPNAME.exe')" 

if command -v editbin >/dev/null 2>&1; then
    editbin /SUBSYSTEM:WINDOWS build/$APPNAME.exe
fi

./node_modules/rcedit/bin/rcedit-x64.exe build/$APPNAME.exe --set-icon "assets/pocket.ico" 

if command -v signtool >/dev/null 2>&1; then
    signtool remove /s build/$APPNAME.exe
else
    echo "警告: signtool 命令未找到，跳过签名移除" >&2
fi

npx postject build/$APPNAME.exe NODE_SEA_BLOB build/sea-prep.blob --sentinel-fuse NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2