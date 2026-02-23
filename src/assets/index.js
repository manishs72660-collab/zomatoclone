let foodItems = [

/* ================= 🍗 CHICKEN ================= */
{ img:"https://i.pinimg.com/736x/0f/0c/04/0f0c04461875fcf40f1df2d279aafe89.jpg", hotel_name:"Asha Hotel", rating:4.2, price:200, name:"Chicken Biryani", category:"chicken" },
{ img:"https://i.pinimg.com/736x/03/ab/96/03ab961d4c8bc8ad108c5e43af0d0a2d.jpg", hotel_name:"Rangla Punjab", rating:4.0, price:180, name:"Chicken Lollipop", category:"chicken" },
{ img:"https://i.pinimg.com/736x/cb/1e/18/cb1e18c314aeb4763a63b3a474a5ed55.jpg", hotel_name:"Kathi Junction", rating:4.3, price:220, name:"Chicken Roll", category:"chicken" },
{ img:"https://i.pinimg.com/736x/a1/3a/78/a13a7886f907aa0ad07784e87136d7ed.jpg", hotel_name:"Dev International", rating:4.4, price:210, name:"Butter Chicken", category:"chicken" },
{ img:"https://i.pinimg.com/736x/cd/f8/37/cdf83760b6f38e6a2dd27a5b09c7ae57.jpg", hotel_name:"Food Hub", rating:4.1, price:170, name:"Chicken Curry", category:"chicken" },
{ img:"https://i.pinimg.com/736x/0b/dc/28/0bdc281c243a6179adb33b954540fb96.jpg", hotel_name:"Biryani House", rating:4.5, price:230, name:"Dum Chicken Biryani", category:"chicken" },

/* ================= 🥦 VEG ================= */
{ img:"https://i.pinimg.com/736x/9a/65/90/9a65906e09943ce49c876dbe7509af86.jpg", hotel_name:"Green Leaf", rating:4.3, price:150, name:"Paneer Butter Masala", category:"veg" },
{ img:"https://i.pinimg.com/736x/0c/3f/66/0c3f664f5e1a8b8f1cef52f54dececa9.jpg", hotel_name:"Veg Delight", rating:4.1, price:120, name:"Veg Thali", category:"veg" },
{ img:"https://i.pinimg.com/736x/4a/51/de/4a51dea3921f9b9d675c7d02734d581c.jpg", hotel_name:"Shree Bhoj", rating:4.4, price:140, name:"Dal Tadka", category:"veg" },
{ img:"https://i.pinimg.com/736x/b6/0c/a5/b60ca58bc5c72d11a9679898d9deb006.jpg", hotel_name:"Food Court", rating:4.0, price:130, name:"Veg Biryani", category:"veg" },
{ img:"https://i.pinimg.com/736x/61/c6/5d/61c65dd404656dd6e126739732de522e.jpg", hotel_name:"Urban Tadka", rating:4.2, price:160, name:"Paneer Tikka", category:"veg" },
{ img:"https://i.pinimg.com/736x/96/f8/dd/96f8ddabd246a234024406fae60ac8ac.jpg", hotel_name:"Annapurna", rating:4.3, price:170, name:"Malai Kofta", category:"veg" },

/* ================= 🍕 PIZZA ================= */
{ img:"https://i.pinimg.com/736x/f0/51/34/f051340603c0935cf6c6c54256115f7b.jpg", hotel_name:"Dominos", rating:4.2, price:299, name:"Farmhouse Pizza", category:"pizza" },
{ img:"https://i.pinimg.com/736x/61/5d/37/615d3771231c2f2752590462e1e856c7.jpg", hotel_name:"Pizza Hut", rating:4.3, price:349, name:"Cheese Burst Pizza", category:"pizza" },
{ img:"https://i.pinimg.com/736x/57/e7/a1/57e7a19334571946391a7430fcb86202.jpg", hotel_name:"La Pinoz", rating:4.1, price:279, name:"Margherita Pizza", category:"pizza" },
{ img:"https://i.pinimg.com/736x/89/6a/b5/896ab511d008d04a163d1e0e63de9b21.jpg", hotel_name:"Oven Story", rating:4.4, price:399, name:"Paneer Tikka Pizza", category:"pizza" },
{ img:"https://i.pinimg.com/736x/81/a6/ab/81a6abd2aa9fab80764af3a03d78961d.jpg", hotel_name:"MOJO Pizza", rating:4.5, price:429, name:"Double Cheese Pizza", category:"pizza" },
{ img:"https://i.pinimg.com/736x/99/ce/d1/99ced1bb9d4ddf38df15b2cd2cf3bcf8.jpg", hotel_name:"Lean Crust", rating:4.0, price:259, name:"Thin Crust Pizza", category:"pizza" },

/* ================= 🍔 BURGER ================= */
{ img:"https://i.pinimg.com/736x/63/23/a6/6323a638dbde8d63efe6ff15c65aa797.jpg", hotel_name:"Burger King", rating:4.2, price:149, name:"Chicken Whopper", category:"burger" },
{ img:"https://i.pinimg.com/736x/d7/02/82/d70282f046cb1e4f86dcce6e891fccc4.jpg", hotel_name:"McDonalds", rating:4.1, price:129, name:"McChicken Burger", category:"burger" },
{ img:"https://i.pinimg.com/736x/27/ab/5e/27ab5edd0885b823023a2b5ba47a1f04.jpg", hotel_name:"Burger Singh", rating:4.3, price:169, name:"Veg Cheese Burger", category:"burger" },
{ img:"https://i.pinimg.com/736x/73/48/31/734831fa39342d6374f49748f6fd7147.jpg", hotel_name:"Burger Farm", rating:4.4, price:189, name:"Double Patty Burger", category:"burger" },
{ img:"https://i.pinimg.com/736x/a1/d9/8a/a1d98a39529acd5672347871640ae656.jpg", hotel_name:"Burger Point", rating:3.9, price:99, name:"Classic Veg Burger", category:"burger" },
{ img:"https://i.pinimg.com/736x/ff/bf/bd/ffbfbd082c3e49a2ff5f82b3ba1edb68.jpg", hotel_name:"Urban Burger", rating:4.6, price:219, name:"Premium Burger", category:"burger" },

/* ================= 🍜 CHINESE ================= */
{ img:"https://i.pinimg.com/736x/e5/53/63/e55363cd63ec1f769a184d8617a832ef.jpg", hotel_name:"Chinese Wok", rating:4.3, price:160, name:"Hakka Noodles", category:"chinese" },
{ img:"https://i.pinimg.com/736x/c9/c7/ba/c9c7ba331f1d8fcec9d1e0e7e226b5a8.jpg", hotel_name:"Wok Express", rating:4.1, price:180, name:"Veg Manchurian", category:"chinese" },
{ img:"https://i.pinimg.com/736x/3b/07/a5/3b07a580469a013cacc9655978da18f5.jpg", hotel_name:"Dragon House", rating:4.4, price:200, name:"Chicken Fried Rice", category:"chinese" },
{ img:"https://i.pinimg.com/736x/70/4e/4f/704e4ffda08eb8ee4235859d0ff9b925.jpg", hotel_name:"Red Dragon", rating:4.2, price:210, name:"Chilli Chicken", category:"chinese" },
{ img:"https://i.pinimg.com/736x/03/6f/45/036f459e39c2647e65fc2ed91ed96880.jpg", hotel_name:"China Town", rating:4.0, price:170, name:"Spring Roll", category:"chinese" },
{ img:"https://i.pinimg.com/736x/d3/3f/44/d33f442e6e632dfceb788e6ff61f8126.jpg", hotel_name:"Orient Express", rating:4.6, price:260, name:"Kung Pao Chicken", category:"chinese" },

/* ================= 🥤 COLD DRINK ================= */
{ img:"https://i.pinimg.com/736x/8c/b0/20/8cb020babaeb7586ac0f70c89dae9b06.jpg", hotel_name:"Cool Bar", rating:4.5, price:60, name:"Coca Cola", category:"colddrink" },
{ img:"https://i.pinimg.com/736x/84/20/82/8420829bd36d33eb912543f97174b5cb.jpg", hotel_name:"Juice Center", rating:4.6, price:80, name:"Orange Juice", category:"colddrink" },
{ img:"https://i.pinimg.com/736x/ca/57/a0/ca57a06fff117a65d682652338581c26.jpg", hotel_name:"Shake Point", rating:4.7, price:120, name:"Chocolate Shake", category:"colddrink" },
{ img:"https://i.pinimg.com/736x/b1/ee/d7/b1eed7e14e3fc1dffba7794db0f709cd.jpg", hotel_name:"Fresh Juice", rating:4.4, price:90, name:"Mango Juice", category:"colddrink" },
{ img:"https://i.pinimg.com/736x/95/5a/13/955a13881ab9c428eb525e2dfc8dbf39.jpg", hotel_name:"Drink Hub", rating:4.3, price:70, name:"Lime Soda", category:"colddrink" }

];


export default foodItems;