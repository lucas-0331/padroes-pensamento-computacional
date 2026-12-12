<script setup>
defineProps({ id: { type: String, required: true } })

const desenhos = {
  P1: '<rect x="10" y="12" width="44" height="40"/><path d="M10 24h44M24 12v40M38 12v40"/><path class="destaque" d="M30 38l6 6 12-14"/>',
  P2: '<path d="M16 8h26l8 8v40H16z"/><path d="M24 26h18M24 34h18M24 42h10"/><path class="destaque" d="M42 8v8h8"/>',
  P3: '<path d="M8 52h12V40h12V28h12V16h12"/><circle class="destaque" cx="26" cy="32" r="5"/>',
  P4: '<circle cx="32" cy="34" r="20"/><path d="M32 8v6M26 8h12"/><path class="destaque" d="M32 34V22M32 34l9 6"/>',
  P5: '<rect x="10" y="14" width="44" height="28"/><path d="M4 50h56"/><path class="destaque" d="M12 54L52 8"/>',
  P6: '<circle cx="22" cy="22" r="9"/><circle cx="44" cy="22" r="9"/><path d="M8 54c2-14 26-14 28 0M34 44c5-8 20-6 22 10"/><path class="destaque" d="M28 22h10"/>',
  P9: '<rect x="8" y="12" width="48" height="32"/><path d="M24 54h16M32 44v10"/><path class="destaque" d="M26 21l15 7-15 7z"/>',
  P10: '<path d="M12 10h40v44H12z"/><path class="destaque" d="M20 20h24M20 30h16M20 40h20"/><circle cx="46" cy="30" r="2.5"/>',
  P14: '<path d="M10 12h44v30H30L18 54V42h-8z"/><path class="destaque" d="M26 22c0-8 13-8 13 0 0 5-7 5-7 10M32 37v.5"/>',
  P15: '<circle cx="20" cy="16" r="7"/><circle cx="44" cy="26" r="7"/><path d="M8 54c0-20 22-20 24-8M32 54c0-14 22-16 24 0"/><path class="destaque" d="M28 19l8 4"/>',
}
</script>

<template>
  <svg class="icone" viewBox="0 0 64 64" aria-hidden="true" v-html="desenhos[id]" />
</template>
