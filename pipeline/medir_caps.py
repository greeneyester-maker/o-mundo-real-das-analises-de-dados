import io
import re
import os

TX = r"C:\Users\Note HP\OneDrive\Documents\Livros\03-O Mundo Real das Análises de Dados\livro-3\texto"
ordem = ["00-prefacio.md", "01-capitulo-01.md", "02-capitulo-02.md", "03-capitulo-03.md",
         "04-capitulo-04.md", "05-capitulo-05.md", "06-capitulo-06.md", "07-capitulo-07.md",
         "08-capitulo-08.md", "09-capitulo-09.md", "10-capitulo-10.md", "11-capitulo-11.md",
         "12-capitulo-12-aprenda-mais.md"]
print("%-32s %6s %6s %6s" % ("capitulo", "corpo", "listas", "total"))
for f in ordem:
    t = io.open(os.path.join(TX, f), encoding="utf-8", newline="").read()
    linhas = t.split("\n")
    # blocos delimitados por ``` (diagramas ASCII) nao sao prosa: nao contam
    cerca = False
    limpas = []
    for x in linhas:
        if x.strip().startswith("```"):
            cerca = not cerca
            continue
        if cerca:
            continue
        limpas.append(x)
    linhas = limpas
    corpo = [x.strip() for x in linhas
             if x.strip() and not x.startswith(("#", "-", "*", ">", "---"))
             and not re.match(r"^\d+\.\s", x) and not x.startswith("[")
             and not x.startswith("|")
             and not (x.startswith("**") and x.endswith("**"))]
    listas = [x.strip() for x in linhas
             if x.strip().startswith(("-",)) or re.match(r"^\d+\.\s", x.strip())]
    # tabelas (linhas |a|b|) contam como texto de corpo
    tabelas = [x.strip() for x in linhas if x.strip().startswith("|")]
    w = len(" ".join(corpo).split()) + len(" ".join(tabelas).split())
    wl = len(" ".join(listas).split())
    print("%-32s %6d %6d %6d" % (f[:30], w, wl, w + wl))