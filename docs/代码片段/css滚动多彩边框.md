```css
.a {
  position: absolute;
  left: 10%;
  width: 100px;
  height: 150px;
  border-radius: 8px;
  border: 0;
  box-shadow: 0 1px 6px rgba(60, 64, 67, 0.3);
  overflow: hidden;
}

.b {
  width: calc(100% - 8px);
  height: calc(100% - 8px);
  background-color: white;
  border-radius: 4px;
  margin: 4px;
  text-align: center;
  line-height: 100px;
}

.a::before {
  content: "";
  position: absolute;
  width: 200%;
  height: 200%;
  top: -50%;
  left: -50%;
  z-index: -1;
  animation-name: changebg;
  animation-duration: 3s;
  animation-timing-function: cubic-bezier(0, 0, 0, 0);
  animation-iteration-count: infinite;
  background: linear-gradient(90deg, #34a853 50%, #4285f4 0%) top/100% 50% no-repeat, linear-gradient(90deg, #fbbc04 50%, #4285f4 0%) top/100% 50% no-repeat, linear-gradient(90deg, #fbbc04 50%, #ea4335 0%) top/100% 100%;

}


@keyframes changebg {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
```

```html
<div class="a">
  <div class="b">
    1
  </div>
</div>
```

基本原理就是不同的色块背景色，不停的rotate

ref：
https://jsfiddle.net/jojuniori/mqw8v0n5/