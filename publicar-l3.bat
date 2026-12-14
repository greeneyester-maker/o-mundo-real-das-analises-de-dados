@echo off
chcp 65001 >nul
cd /d "C:\Users\Note HP\OneDrive\Documents\Meus Projetos\livros-jose-cabral\03-O Mundo Real das Análises de Dados\site-livro-3\"
echo Publicando LIVRO 3...
git branch -M main
git add .
git commit -m "atualiza site do Livro 3" || echo "Nada para commitar (ja estava atualizado)"
git push origin main || echo "ERRO no push. Verifique se esta logado no GitHub (use Personal Access Token como senha)."
echo.
echo Pressione qualquer tecla para fechar.
pause >nul