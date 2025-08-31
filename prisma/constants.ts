
export const categories = [
  { name: "Піци" },
  { name: "Комбо" },
  { name: "Картопля" },
  { name: "Роли" },
  { name: "Закуски" },
  { name: "Напої" },
  { name: "Десерти" }
]

export const ingredients = [
  {
    name: 'Сирний бортик',
    price: 79,
    imageUrl:
      'https://cdn.dodostatic.net/static/Img/Ingredients/99f5cb91225b4875bd06a26d2e842106.png',
  },
  {
    name: 'Вершкова моцарела',
    price: 39,
    imageUrl:
      'https://cdn.dodostatic.net/static/Img/Ingredients/cdea869ef287426386ed634e6099a5ba.png',
  },
  {
    name: 'Сири чедер та пармезан',
    price: 39,
    imageUrl: 'https://cdn.dodostatic.net/static/Img/Ingredients/000D3A22FA54A81411E9AFA69C1FE796',
  },
  {
    name: 'Гострий перець халапеньо',
    price: 29,
    imageUrl:
      'https://cdn.dodostatic.net/static/Img/Ingredients/11ee95b6bfdf98fb88a113db92d7b3df.png',
  },
  {
    name: 'Ніжне курчі',
    price: 39,
    imageUrl: 'https://cdn.dodostatic.net/static/Img/Ingredients/000D3A39D824A82E11E9AFA5B328D35A',
  },
  {
    name: 'Шампіньйони',
    price: 29,
    imageUrl: 'https://cdn.dodostatic.net/static/Img/Ingredients/000D3A22FA54A81411E9AFA67259A324',
  },
  {
    name: 'Шинка',
    price: 39,
    imageUrl: 'https://cdn.dodostatic.net/static/Img/Ingredients/000D3A39D824A82E11E9AFA61B9A8D61',
  },
  {
    name: 'Пікантна пепероні',
    price: 39,
    imageUrl: 'https://cdn.dodostatic.net/static/Img/Ingredients/000D3A22FA54A81411E9AFA6258199C3',
  },
  {
    name: 'Гостра чорізо',
    price: 39,
    imageUrl: 'https://cdn.dodostatic.net/static/Img/Ingredients/000D3A22FA54A81411E9AFA62D5D6027',
  },
  {
    name: 'Мариновані огірочки',
    price: 29,
    imageUrl: 'https://cdn.dodostatic.net/static/Img/Ingredients/000D3A21DA51A81211E9EA89958D782B',
  },
  {
    name: 'Свіжі томати',
    price: 29,
    imageUrl: 'https://cdn.dodostatic.net/static/Img/Ingredients/000D3A39D824A82E11E9AFA7AC1A1D67',
  },
  {
    name: 'Червона цибуля',
    price: 29,
    imageUrl: 'https://cdn.dodostatic.net/static/Img/Ingredients/000D3A22FA54A81411E9AFA60AE6464C',
  },
  {
    name: 'Соковиті ананаси',
    price: 29,
    imageUrl: 'https://cdn.dodostatic.net/static/Img/Ingredients/000D3A21DA51A81211E9AFA6795BA2A0',
  },
  {
    name: 'Італійські трави',
    price: 19,
    imageUrl:
      'https://cdn.dodostatic.net/static/Img/Ingredients/370dac9ed21e4bffaf9bc2618d258734.png',
  },
  {
    name: 'Солодкий перець',
    price: 29,
    imageUrl: 'https://cdn.dodostatic.net/static/Img/Ingredients/000D3A22FA54A81411E9AFA63F774C1B',
  },
  {
    name: 'Кубики бринзи',
    price: 39,
    imageUrl: 'https://cdn.dodostatic.net/static/Img/Ingredients/000D3A39D824A82E11E9AFA6B0FFC349',
  },
  {
    name: 'Мітболи',
    price: 39,
    imageUrl:
      'https://cdn.dodostatic.net/static/Img/Ingredients/b2f3a5d5afe44516a93cfc0d2ee60088.png',
  },
].map((item, idx) => ({ id: idx + 1, ...item }))

export const products = [
  {
    name: 'Омлет із шинкою та грибами',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EE7970321044479C1D1085457A36EB.webp',
    categoryId: 5,
    description: "Гарячий ситний омлет з хрусткою скоринкою, шинка, шампіньйони та моцарела"
  },
  {
    name: 'Омлет із пепероні',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EE94ECF33B0C46BA410DEC1B1DD6F8.webp',
    categoryId: 5,
    description: "Ситний та збалансований сніданок — омлет з хрусткою скоринкою, пікантна пепероні, томати та моцарела"
  },
  {
    name: 'Кава Лате',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EE7D61B0C26A3F85D97A78FEEE00AD.webp',
    categoryId: 6,
    description: "Ідеально збалансоване поєднання кави, збільшеної порції молока та ніжної пінки"
  },
  {
    name: 'Сендвіч з шинкою та сиром',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EE796FF0059B799A17F57A9E64C725.webp',
    categoryId: 5,
    description: "Хрустка чіабата і знайоме поєднання шинки, курча, моцарели зі свіжими томатами, соусом ранч та часником"
  },
  {
    name: 'Курячі нагетси',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EE7D618B5C7EC29350069AE9532C6E.webp',
    categoryId: 5,
    description: "Ніжне куряче м'ясо в хрусткому паніруванні"
  },
  {
    name: 'Картопля фрі із соусом 🌱',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EED646A9CD324C962C6BEA78124F19.webp',
    categoryId: 3,
    description: "Обсмажена в печі картопелька з пряними спеціями"
  },
  {
    name: 'Фірмовий рол',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EE796F96D11392A2F6DD73599921B9.webp',
    categoryId: 4,
    description: "Смачна гаряча закуска з курчам, томатами, моцарелою, соусом ранч у тонкому пшеничному коржі"
  },
  {
    name: 'Гострий фірмовий рол 🌶️🌶️',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EE796FD3B594068F7A752DF8161D04.webp',
    categoryId: 4,
    description: "Смачна гаряча закуска з курчам, перчиком халапеньо, маринованими огірочками, томатами, моцарелою, соусом ранч у тонкому пшеничному коржі"
  },
  {
    name: 'Банановий молочний коктейль',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EEE20B8772A72A9B60CFB20012C185.webp',
    categoryId: 6,
    description: "Тропічне поєднання банану і ананасу в ніжному мілкшейку"
  },
  {
    name: 'Карамельне яблуко молочний коктейль',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EE79702E2A22E693D96133906FB1B8.webp',
    categoryId: 6,
    description: "Прохолода класичного молочного коктейлю з додаванням карамельного яблука"
  },
  {
    name: 'Молочний коктейль із печивом Орео',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EE796FA1F50F8F8111A399E4C1A1E3.webp',
    categoryId: 6,
    description: "Те саме печиво «Орео» в зручному форматі освіжаючого мілкшейку"
  },
  {
    name: 'Класичний молочний коктейль 👶',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EE796F93FB126693F96CB1D3E403FB.webp',
    categoryId: 6,
    description: "Це класика: молоко, морозиво і нічого зайвого"
  },
  {
    name: 'Кава Ірландське капучино',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EE7D61999EBDA59C10E216430A6093.webp',
    categoryId: 6,
    description: "Класичний капучино з сиропом Ірландський віскі"
  },
  {
    name: 'Кава Карамельне капучино',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EE7D61AED6B6D4BFDAD4E58D76CF56.webp',
    categoryId: 6,
    description: "Класичний капучино з молочною пінкою та карамельним сиропом"
  },
  {
    name: 'Кава Кокосове лате',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EE7D61B19FA07090EE88B0ED347F42.webp',
    categoryId: 6,
    description: "Гаряче лате з кокосовим сиропом"
  },
  {
    name: 'Кава Американо',
    imageUrl: 'https://media.dodostatic.net/image/r:292x292/11EE7D61B044583596548A59078BBD33.webp',
    categoryId: 6,
    description: "Гаряча кава для поціновувачів чистого смаку"
  }
]