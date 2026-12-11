ServerEvents.recipes(event => {
  // 1. Очищаем стандартные рецепты сит Ex Deorum
  event.remove({ type: 'exdeorum:sieve' })

  // 2. Саженец дуба (1 кактус + 1 палка + 2 песка в любом порядке в сетке 2x2)
  event.shapeless('minecraft:oak_sapling', [
    'minecraft:cactus',
    'minecraft:stick',
    'minecraft:sand',
    'minecraft:sand'
  ])

  // 3. Земля по схеме:
  // К К
  // П П
  event.shaped('minecraft:dirt', [
    'CC',
    'SS'
  ], {
    C: 'minecraft:cactus',
    S: 'minecraft:sandstone'
  })

  // 4. Ванильные породы дерева:
  // - Без пилы: 1 бревно -> 2 доски
  // - С пилой GregTech (#forge:tools/saws): 1 бревно -> 4 доски (пила теряет 1 прочность)
  const vanillaWoods = [
    'oak',
    'spruce',
    'birch',
    'jungle',
    'acacia',
    'dark_oak',
    'mangrove',
    'cherry'
  ]

  vanillaWoods.forEach(wood => {
    event.remove({ output: `minecraft:${wood}_planks`, type: 'minecraft:crafting_shapeless' })
    event.remove({ output: `minecraft:${wood}_planks`, type: 'minecraft:crafting_shaped' })

    // Обычный крафт (2 доски)
    event.shapeless(`2x minecraft:${wood}_planks`, [
      `#minecraft:${wood}_logs`
    ])

    // Крафт с пилой GregTech (4 доски)
    event.shapeless(`4x minecraft:${wood}_planks`, [
      '#forge:tools/saws',
      `#minecraft:${wood}_logs`
    ]).damageIngredient('#forge:tools/saws')
  })

  // 5. Багровое и искажённое дерево из Незера (2 доски без пилы, 4 доски с пилой)
  const netherWoods = ['crimson', 'warped']
  netherWoods.forEach(wood => {
    event.remove({ output: `minecraft:${wood}_planks`, type: 'minecraft:crafting_shapeless' })
    event.remove({ output: `minecraft:${wood}_planks`, type: 'minecraft:crafting_shaped' })

    event.shapeless(`2x minecraft:${wood}_planks`, [
      `#minecraft:${wood}_stems`
    ])

    event.shapeless(`4x minecraft:${wood}_planks`, [
      '#forge:tools/saws',
      `#minecraft:${wood}_stems`
    ]).damageIngredient('#forge:tools/saws')
  })

  // 6. Булыжник из 9 песчаника
  event.shaped('minecraft:cobblestone', [
    'SSS',
    'SSS',
    'SSS'
  ], {
    S: 'minecraft:sandstone'
  })

  // 7. Замена крафта сжатых сит Ex Deorum
  const sieveWoods = [
    { name: 'oak', log: '#minecraft:oak_logs', slab: 'minecraft:oak_slab' },
    { name: 'spruce', log: '#minecraft:spruce_logs', slab: 'minecraft:spruce_slab' },
    { name: 'birch', log: '#minecraft:birch_logs', slab: 'minecraft:birch_slab' },
    { name: 'jungle', log: '#minecraft:jungle_logs', slab: 'minecraft:jungle_slab' },
    { name: 'acacia', log: '#minecraft:acacia_logs', slab: 'minecraft:acacia_slab' },
    { name: 'dark_oak', log: '#minecraft:dark_oak_logs', slab: 'minecraft:dark_oak_slab' },
    { name: 'mangrove', log: '#minecraft:mangrove_logs', slab: 'minecraft:mangrove_slab' },
    { name: 'cherry', log: '#minecraft:cherry_logs', slab: 'minecraft:cherry_slab' },
    { name: 'crimson', log: '#minecraft:crimson_stems', slab: 'minecraft:crimson_slab' },
    { name: 'warped', log: '#minecraft:warped_stems', slab: 'minecraft:warped_slab' },
    { name: 'bamboo', log: '#minecraft:bamboo_blocks', slab: 'minecraft:bamboo_slab' }
  ]

  sieveWoods.forEach(wood => {
    const sieveId = `exdeorum:${wood.name}_compressed_sieve`

    event.remove({ output: sieveId })

    event.shaped(sieveId, [
      'B B',
      'BPB',
      'S S'
    ], {
      B: wood.log,
      P: wood.slab,
      S: 'minecraft:stick'
    })
  })
})
