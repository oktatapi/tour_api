import request from 'supertest'
import app from '../app/app.js'

describe('/api/tours', () => {
    const restype= 'application/json; charset=utf-8'
    var token = null

    it('post /tours ', async () => {
      await request(app)
        .post('/api/tours')
        .set('Accept', 'application/json')
        .send({
            title: 'Something',
            location: 'Nyolcker',
            difficulty: 'hard',
            price: 192
        })
        .expect('Content-Type', restype)
        .expect(201)

    })
    it('get /tours', async () => {
      await request(app)
        .get('/api/tours')
        .set('Accept', 'application/json')
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('put /tours/:id', async () => {
      await request(app)
        .put('/api/tours/1')
        .set('Accept', 'application/json')
        .send({
            title: 'Another',
            location: 'Nyolcker',
            difficulty: 'medium',
            price: 185
        })
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('delete /tours/:id', async () => {
      await request(app)
        .delete('/api/tours/1')
        .set('Accept', 'application/json')
        .expect(200)
    })
})
