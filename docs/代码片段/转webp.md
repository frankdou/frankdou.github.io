```sh
brew install imagemagick
```

```sh
#!/bin/bash

mkdir -p output

for file in hero/*.{jpg,jpeg,png}; do
    [ -f "$file" ] || continue

    magick "$file" \
        -resize "3940>" \
        -strip \
        -quality 90 \
        -define webp:method=6 \
        "output/$(basename "${file%.*}").webp"

    echo "✓ $file"
done
```