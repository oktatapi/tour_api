import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.Tour) {
    await db.Tour.bulkCreate([
      { id: 1, title: "Blaha dzsungel", location: "Budapest", difficulty: "easy", price: 192 },
      { id: 2, title: "Indonéz kirándulás", location: "Borneó", difficulty: "medium", price: 123 },
      { id: 3, title: "Amazonas mélyén", location: "Brazília", difficulty: "hard", price: 245 }
    ]);
  }else {
    await QueryInterface.bulkInsert('tours', [

    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('tours');
}

export { up, down }
