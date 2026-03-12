// const salomPromise = new Promise((resolve, reject) => {
//   resolve("Salom Dunyo !");
// });

// salomPromise.then((value) => {
//   console.log(value);
// });

// const omadPromise = new Promise((resolve, reject) => {
//   const son = Math.random();
//   if (son > 0.5) {
//     resolve("Omad bro");
//   } else {
//     reject("Omad yo'q");
//   }
// });
// omadPromise
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// function pizzaBuyurtma() {
//   console.log("Pizza buyurtma qilindi...");
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Pizza tayyor");
//     }, 2000);
//   });
// }

// pizzaBuyurtma().then((xabar) => console.log(xabar));
// function kechiktir(xabar, ms) {
//   return new Promise((resolve) => setTimeout(() => resolve(xabar), ms));
// }

// kechiktir("Safar boshlandi", 0)
//   .then((xabar) => {
//     console.log(xabar);
//     return kechiktir("Shahardan chiqdik", 1000);
//   })
//   .then((xabar) => {
//     console.log(xabar);
//     return kechiktir("Manzilga yetdik!", 1000);
//   })
//   .then((xabar) => {
//     console.log(xabar);
//   });

// function foydalanuvchiOl(id) {
//   return new Promise((resolve, reject) => {
//     if (id === 1) {
//       resolve({ ism: "Ali", yosh: 20 });
//     } else if (id === 2) {
//       resolve({ ism: "Vali", yosh: 25 });
//     } else {
//       reject("Foydalanuvchi topilmadi");
//     }
//   });
// }

// foydalanuvchiOl(1)
//   .then((user) => console.log(user))
//   .catch((err) => console.log(err));

// foydalanuvchiOl(2)
//   .then((user) => console.log(user))
//   .catch((err) => console.log(err));

// foydalanuvchiOl(3)
//   .then((user) => console.log(user))
//   .catch((err) => console.log(err));

//////////////////////////////




// const ali = new Promise((resolve) =>
//   setTimeout(() => resolve("Ali yetib keldi!"), 1500),
// );
// const vali = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("vali keldi");
//   }, 2000);
// });

// Promise.race([ali, vali]).then("g'olib => console.log(g'olib");


// function hisobniTekshir(balans) {
//   return new Promise((halQil, radEt) => {
//     if (balans > 0) {
//       halQil(`Hisob faol, balans: ${balans} so'm`);
//     } else {
//       radEt("Hisob bloklangan!");
//     }
//   });
// }

// hisobniTekshir(-100)
//   .then(natija => {
//     console.log(natija);
//   })
//   .catch(xato => {
//     console.log("xato" + xato);
//   })
//   .finally(() => {
//     console.log("Tekshiruv yakunlandi");
//   });