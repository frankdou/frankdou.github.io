https://github.com/commitizen/cz-cli
```shell
npm install -g commitizen
commitizen init cz-conventional-changelog --save-dev --save-exact
```

- @semantic-release/changelog：用于自动生成 changelog.md
- @semantic-release/git：用于将发布时产生的更改提交回远程仓库
```shell
npm i semantic-release @semantic-release/changelog @semantic-release/git -D
```