import request from 'supertest'
import app from '../app/app.js'

describe('/api/guides', () => {
    const restype= 'application/json; charset=utf-8'
    var token = null

    it('post /guides ', async () => {
      await request(app)
        .post('/api/guides')
        .set('Accept', 'application/json')
        .send({
            name: 'Sometbody',
            language: 'magyar, angol',
            experience: 10,
            speciality: 'hegymászás'
        })
        .expect('Content-Type', restype)
        .expect(201)

    })
    it('get /guides', async () => {
      await request(app)
        .get('/api/guides')
        .set('Accept', 'application/json')
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('put /guides/:id', async () => {
      await request(app)
        .put('/api/guides/1')
        .set('Accept', 'application/json')
        .send({
            name: 'Another',
            language: 'magyar, angol',
            experience: 5,
            speciality: 'hegymászás'
        })
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('delete /guides/:id', async () => {
      await request(app)
        .delete('/api/guides/1')
        .set('Accept', 'application/json')
        .expect(200)
    })
})
