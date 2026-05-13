import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.Guide) {
    await db.Guide.bulkCreate([
      { id: 1, name: "Erős István", language: "magyar, spanyol", experience: 10, speciality: "túlélés" },
      { id: 2, name: "Csend Irén", language: "magyar, spanyol, olasz", experience: 3, speciality: "gyógynövények" },
      { id: 3, name: "Lón Elek", language: "angol, spanyol", experience: 5, speciality: "nyomolvasás" },
      { id: 4, name: "Van Roland", language: "magyar, angol", experience: 9, speciality: "hegymászás" }
    ]);
  }else {
    await QueryInterface.bulkInsert('guides', [

    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('guides');
}

export { up, down }
