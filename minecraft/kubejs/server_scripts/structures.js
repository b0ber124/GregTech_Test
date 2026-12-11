ServerEvents.tags('worldgen/biome', event => {
  const structuresToRemove = [
    // Постройки на поверхности и в пустыне
    'minecraft:has_structure/village_desert',
    'minecraft:has_structure/desert_pyramid',
    'minecraft:has_structure/pillager_outpost',
    'minecraft:has_structure/ruined_portal_desert',
    'minecraft:has_structure/ruined_portal_standard',

    // Подземные структуры и данжи
    'minecraft:has_structure/mineshaft',
    'minecraft:has_structure/mineshaft_mesa',
    'minecraft:has_structure/ancient_city',
    'minecraft:has_structure/trail_ruins',

    // Прочие ванильные структуры (на случай особенностей генерации)
    'minecraft:has_structure/igloo',
    'minecraft:has_structure/jungle_temple',
    'minecraft:has_structure/swamp_hut',
    'minecraft:has_structure/woodland_mansion',
    'minecraft:has_structure/ocean_monument',
    'minecraft:has_structure/ocean_ruin_cold',
    'minecraft:has_structure/ocean_ruin_warm',
    'minecraft:has_structure/shipwreck',
    'minecraft:has_structure/shipwreck_beached',
    'minecraft:has_structure/buried_treasure'
  ]

  structuresToRemove.forEach(tag => {
    event.removeAll(tag)
  })
})
