```sh
# 切换x86
arch -x86_64 zsh

# clone仓库进行安装
git clone https://mirrors.ustc.edu.cn/brew.git /usr/local/homebrew
git clone https://mirrors.ustc.edu.cn/homebrew-core.git/usr/local/homebrew/Library/Taps/homebrew/homebrew-core
git clone https://mirrors.ustc.edu.cn/homebrew-cask.git /usr/local/homebrew/Library/Taps/homebrew/homebrew-cask

# x86
export PATH="/usr/local/homebrew/bin:$PATH"
alias abrew='arch -x86_64 /usr/local/homebrew/bin/brew'

# arm
export PATH="/opt/homebrew/bin:$PATH"
alias  brew='arch -arm64 /opt/homebrew/bin/brew'

abrew update
```



refs:
https://github.com/Homebrew/discussions/discussions/446
https://mirror.tuna.tsinghua.edu.cn/help/homebrew/
https://zhuanlan.zhihu.com/p/341831809
