#!/usr/bin/env bash
# Cria labels, milestones e issues iniciais via REST. Uso: scripts/create-backlog.sh OWNER/REPO
set -euo pipefail
R="${1:?uso: $0 OWNER/REPO}"
for l in "funcionalidade:0E8A16" "bug:D73A4A" "design:A94242" "infra:5319E7"; do
  gh api -X POST "repos/$R/labels" -f name="${l%%:*}" -f color="${l##*:}" >/dev/null 2>&1 || true
done
declare -A M
for m in "M0 Fundação" "M1 Receitas" "M2 Cálculos e bancada" "M3 Mão na massa" "M4 Conta, perfil e lixeira"; do
  n=$(gh api "repos/$R/milestones?state=all" --jq ".[]|select(.title==\"$m\").number")
  [ -n "$n" ] || n=$(gh api -X POST "repos/$R/milestones" -f title="$m" --jq .number)
  M["$m"]=$n
done
i(){ gh api -X POST "repos/$R/issues" -f title="$1" -f body="$2" -f "labels[]=$3" -F milestone="${M[$4]}" --jq .html_url; }
i "Configurar tema, fontes e navegação base" "Cores e fontes do design system, Expo Router com abas Estante e Trocas. (PRD 5, 6, 7)" "infra" "M0 Fundação"
i "Banco local (SQLite) e modelo de receita" "Receitas, ingredientes, passos, ícone e lixeira (deleted_at). Offline-first. (RNF01)" "infra" "M0 Fundação"
i "Estante: abas Catálogo/Minhas Receitas, busca e filtros" "RF01, RF01.1, RF01.2, RF02" "funcionalidade" "M1 Receitas"
i "Cadastrar e editar receita (3 etapas)" "RF03, RF04, mínimo de 1 ingrediente e 1 passo (RN07), rendimento obrigatório (RN01)" "funcionalidade" "M1 Receitas"
i "Salvar receitas do catálogo em Minhas Receitas" "RF05, RN04" "funcionalidade" "M1 Receitas"
i "Escalonamento por rendimento" "RF06, RN02, RF08" "funcionalidade" "M2 Cálculos e bancada"
i "Cálculo reverso por ingrediente" "RF07, RN02" "funcionalidade" "M2 Cálculos e bancada"
i "Checklist Separe na bancada" "RF09, háptico leve (RNF05)" "funcionalidade" "M2 Cálculos e bancada"
i "Guia de trocas (48 itens, busca e filtros)" "RF10" "funcionalidade" "M2 Cálculos e bancada"
i "Modo Mão na Massa: passo único e navegação" "RF11, RF13, RF14, RN03" "funcionalidade" "M3 Mão na massa"
i "Timer por etapa e estado Tempo!" "RF12, notificações e vibração" "funcionalidade" "M3 Mão na massa"
i "Splash animada" "RF15, respeitar reduzir movimento" "funcionalidade" "M4 Conta, perfil e lixeira"
i "Login e cadastro" "RF16. Depende da decisão sobre onde a conta vive (PRD 8)" "funcionalidade" "M4 Conta, perfil e lixeira"
i "Meu perfil e foto de perfil" "RF17, expo-image-picker" "funcionalidade" "M4 Conta, perfil e lixeira"
i "Lixeira (30 dias) e exclusão definitiva" "RF04, RF18, RN05" "funcionalidade" "M4 Conta, perfil e lixeira"
