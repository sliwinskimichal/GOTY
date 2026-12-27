#!/bin/bash
# Buduje piec. Użycie: bash zbuduj.sh <folder ze sklonowanym jrouwe/JoltPhysics> <pusty folder na wynik>. Trwa około 45 s na czterech rdzeniach.
set -e; J=$(realpath "$1"); mkdir -p "$2/obj"; W=$(realpath "$2"); TU=$(cd "$(dirname "$0")" && pwd)
F="-std=c++17 -O2 -w -DNDEBUG -mavx2 -mbmi -mpopcnt -mlzcnt -mf16c -mfma -DJPH_USE_AVX2 -DJPH_USE_AVX -DJPH_USE_SSE4_1 -DJPH_USE_SSE4_2 -DJPH_USE_LZCNT -DJPH_USE_TZCNT -DJPH_USE_F16C -DJPH_USE_FMADD -fno-exceptions -fno-rtti -I$J"
cd "$J/Jolt"; find . -name '*.cpp' -printf '%P\n' | grep -v -E '^Compute/(DX12|VK|MTL|WGPU)/' | xargs -P "$(nproc)" -I{} bash -c 'o="'"$W"'/obj/$(echo {} | tr "/" "_").o"; [ -f "$o" ] || g++ '"$F"' -c "{}" -o "$o"'
ar rcs "$W/libjolt.a" "$W"/obj/*.o; g++ $F "$TU/zawal.cpp" -o "$W/zawal" -L"$W" -ljolt -lpthread; echo "gotowe: $W/zawal"
