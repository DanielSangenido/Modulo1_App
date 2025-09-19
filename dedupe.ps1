Write-Host "Limpando dependências..."

# Apaga node_modules e arquivos de lock
Remove-Item -Recurse -Force "node_modules"
Remove-Item -Force "package-lock.json"
Remove-Item -Force "yarn.lock"

Write-Host "Instalando dependências..."
npm install

Write-Host "Deduplicando dependências..."
npm dedupe

Write-Host "Concluído! Dependências limpas e otimizadas."
