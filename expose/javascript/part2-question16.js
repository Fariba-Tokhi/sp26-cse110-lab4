let statistics = {
  redcars: 21,
  blueCars: 45,
  greencars: 12,
  raceCars: 5,
  blackCars: 40,
  rareCars: 2
};

for (let key in statistics) {
  let value = statistics[key];

  if (key.startsWith("r") || value % 2 !== 0) {
    console.log(value);
  }
}
