###### 需要在~/.ssh文件夹下操作
   ```shell
   t代表type，f代表文件名，C代表注释
   
   ssh-keygen -t rsa -f coding -C ‘coding.net’
   ```
###### 添加privatekey到agent
```
ssh-add ~/.ssh/aaa
ssh-add ~/.ssh/bbb
```
###### 配置~/.ssh/config文件
   ```shell
   ###########
   ###GIHUB###
   ###########
   Host personal
       HostName github.com
       IdentityFile ~/.ssh/personal
   
   ###########
   ###COMPANY###
   ###########
   Host github.com
       HostName github.com
       IdentityFile ~/.ssh/github
   
   ###########
   ###CODING##
   ###########
   Host git.coding.net
       HostName git.coding.net
       IdentityFile ~/.ssh/coding
   ```
###### 添加公共key到相关网站

###### 测试链接
```
ssh -T git@personal
ssh -T git@github.com
```
###### 下载repo
```
git clone git@personal:TanStack/query.git
```

refs
- https://gist.github.com/oanhnn/80a89405ab9023894df7