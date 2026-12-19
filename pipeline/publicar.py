#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
publicar.py - pipeline completo do livro 3 ("O Mundo Real das Análises de Dados").

O que faz, em ordem:
  1. regera o bookData.ts (site) a partir dos markdown de livro-3/texto/
  2. regera os exports LIVRO-3-TEXTO-COMPLETO.txt e .md
  3. audita os asteriscos (zero orfaos necessario)
  4. espelha dentro do repo do site - backup de verdade no GitHub:
       manuscrito/   os markdowns de texto/
       pipeline/     os scripts .py deste livro (backup do codigo)
       docs/         documentacao, exports e ABRIR-O-LIVRO-3-AQUI.html
  5. builda o site e atualiza o ABRIR-O-LIVRO-3-AQUI.html (copia local, sem servidor)

Uso: python publicar.py            (tudo, exceto git)
     python publicar.py --git      (tudo + commit + push)

Publicacao: o push na branch master dispara .github/workflows/deploy.yml, que builda
e publica dist/ no GitHub Pages. O dist/ tambem fica versionado de proposito.
"""
import io
import os
import shutil
import subprocess
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.dirname(AQUI)                      # Livros/03-.../
TX = os.path.join(AQUI, "texto")
REPO = os.path.join(BASE, "site-livro-3")
MAN = os.path.join(REPO, "manuscrito")
DOCS = os.path.join(REPO, "docs")
PIPE = os.path.join(REPO, "pipeline")

DOCS_RAIZ = [
    ("OUTLINE_E_FONTES.md", "OUTLINE_E_FONTES.md"),
    ("LIVRO-3-TEXTO-COMPLETO.md", "LIVRO-3-TEXTO-COMPLETO.md"),
    ("LIVRO-3-TEXTO-COMPLETO.txt", "LIVRO-3-TEXTO-COMPLETO.txt"),
    ("RETOMAR-AQUI.md", "RETOMAR-AQUI.md"),
]


def sh(cmd, rotulo, critico=True, cwd=None):
    # o repo git fica em site-livro-3; o passo de git precisa rodar lá,
    # senão o git procura o .git a partir de livro-3 e falha.
    r = subprocess.run(cmd, cwd=cwd or AQUI, capture_output=True, text=True, shell=True)
    ok = r.returncode == 0
    print(("  ok   " if ok else "  FALHA") + " " + rotulo)
    if not ok and critico:
        print((r.stdout or "")[-600:])
        print((r.stderr or "")[-600:])
        sys.exit(1)
    return r.stdout or ""


def py(script, rotulo, critico=True):
    return sh('"%s" "%s"' % (sys.executable, os.path.join(AQUI, script)), rotulo, critico)


print("=== 1. regerando conteudo do site ===")
py("gerar_bookdata.py", "bookData.ts")

print("=== 2. regerando exports ===")
py("gerar_txt.py", "LIVRO-3-TEXTO-COMPLETO.txt")
py("gerar_md.py", "LIVRO-3-TEXTO-COMPLETO.md")

print("=== 3. auditando asteriscos ===")
saida = py("auditar_asteriscos.py", "auditoria de asteriscos", critico=False)
if "orfaos: 0" not in saida.replace("\u00f3", "o"):
    print("  ATENCAO: existem asteriscos orfaos! Rode auditar_asteriscos.py e confira.")

print("=== 4. espelhando manuscrito, pipeline e docs no repo ===")
for d in (MAN, PIPE):
    if os.path.isdir(d):
        subprocess.run('rmdir /s /q "%s"' % d, shell=True)
    os.makedirs(d)
os.makedirs(DOCS, exist_ok=True)

n = 0
for f in sorted(os.listdir(TX)):
    if f.endswith(".md"):
        shutil.copy2(os.path.join(TX, f), os.path.join(MAN, f))
        n += 1
print("  manuscrito/: %d arquivos .md" % n)

# backup do codigo: os scripts .py do pipeline entram no repo
np = 0
for f in sorted(os.listdir(AQUI)):
    if f.endswith(".py"):
        shutil.copy2(os.path.join(AQUI, f), os.path.join(PIPE, f))
        np += 1
shutil.copy2(os.path.join(AQUI, "README.md"), os.path.join(PIPE, "README.md"))
print("  pipeline/: %d scripts .py + README" % np)

for origem, destino in DOCS_RAIZ:
    # a documentacao pode estar na raiz do livro ou em livro-3/ (onde foi criada)
    p = os.path.join(AQUI, origem)
    if not os.path.exists(p):
        p = os.path.join(BASE, origem)
    if os.path.exists(p):
        shutil.copy2(p, os.path.join(DOCS, destino))
    elif os.path.exists(os.path.join(DOCS, destino)):
        print("  ok   %s preservado em docs/" % destino)
    else:
        print("  AVISO: %s nao encontrado (nem em livro-3/ nem na raiz)" % origem)
# documentacao do pipeline vive no repo
doc_src = os.path.join(AQUI, "DOCUMENTACAO.md")
if os.path.exists(doc_src):
    shutil.copy2(doc_src, os.path.join(DOCS, "DOCUMENTACAO.md"))
elif os.path.exists(os.path.join(DOCS, "DOCUMENTACAO.md")):
    print("  ok   DOCUMENTACAO.md preservado em docs/")
print("  docs/: documentacao, exports, RETOMAR-AQUI, ABRIR-O-LIVRO-3-AQUI.html")

print("=== 5. build do site ===")
r = subprocess.run("npm run build", cwd=REPO, shell=True, capture_output=True, text=True)
if r.returncode != 0:
    print("  FALHA NO BUILD DO SITE:")
    print((r.stdout or "")[-1500:])
    print((r.stderr or "")[-1500:])
    sys.exit(1)
print("  ok    vite build (pasta do site)")
shutil.copy2(os.path.join(REPO, "dist", "index.html"),
              os.path.join(BASE, "ABRIR-O-LIVRO-3-AQUI.html"))
shutil.copy2(os.path.join(REPO, "dist", "index.html"),
              os.path.join(DOCS, "ABRIR-O-LIVRO-3-AQUI.html"))
print("  ABRIR-O-LIVRO-3-AQUI.html atualizado (raiz + docs/)")

if "--git" in sys.argv:
    print("=== 6. git ===")
    sh('git add -A', "git add", critico=True, cwd=REPO)
    msg = sys.argv[sys.argv.index("--git") + 1] if len(sys.argv) > sys.argv.index("--git") + 1 else "atualizacao do livro"
    sh('git -c user.name="Jose Cabral" -c user.email="autor@local" commit -m "%s"' % msg, "commit", cwd=REPO)
    # HEAD em vez de "main": a branch deste repo é a master, e o nome pode mudar
    sh('git push origin HEAD', "push para o GitHub (o Pages publica sozinho)", cwd=REPO)
    print("  -> https://greeneyester-maker.github.io/o-mundo-real-das-analises-de-dados/")
else:
    print("=== 6. git (opcional) ===")
    print("  revise com 'git status' e suba com: python publicar.py --git \"mensagem\"")

print()
print("PRONTO.")