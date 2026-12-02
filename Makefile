.PHONY: build covers covers-dry tailwind
build: optimize tldr jekyll

jekyll:
	jekyll build

optimize:
	optipng images/* ||true
	optipng images/cover/* ||true
	cd images/cover-auto && (mogrify -resize 800800 -output-directory ../cover-auto *.* || mogrify -resize 800800 -path ../cover-auto *.*)
	optipng images/cover-auto/* ||true
	cd images/cover-auto && mogrify -format webp *.png
	jpegoptim images/*  ||true
# Recompile assets/css/tailwind.css after adding Tailwind classes to a page
tailwind:
	npm install --no-save tailwindcss@4.3.3 && node scripts/build-tailwind.mjs

covers:
	./scripts/generate-missing-covers.sh

covers-dry:
	./scripts/generate-missing-covers.sh --dry-run

tldr:
	php scripts/build-tldr.php

server: clean
	jekyll serve --watch --incremental --drafts --future --host --config _config.yml,_config_dev.yml

install:
	apt install -y jpegoptim optipng

clean:
	jekyll clean