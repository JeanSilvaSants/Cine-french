#!/usr/bin/env python3
"""Gera index.html juntando o app (src/app.html) com o conteúdo das seções."""
import pathlib
root = pathlib.Path(__file__).parent
app = (root / "src/app.html").read_text(encoding="utf-8")
content = "\n".join((root / "src" / f).read_text(encoding="utf-8") for f in ["content.js", "content2.js", "content3.js", "content4.js", "content5.js"])
(root / "index.html").write_text(app.replace("/*CONTENT*/", content), encoding="utf-8")
print("index.html gerado")
