import Guide from '../models/guide.js'

const GuideController = {
    async index(req, res) {
        try {
            await GuideController.tryIndex(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryIndex(req, res) {
        const guides = await Guide.findAll()
        res.status(200)
        res.json({
            success: true,
            data: guides
        })
    },
    async show(req, res) {
        try {
            await GuideController.tryShow(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryShow(req, res) {
        const guide = await Guide.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: guide
        })
    },
    async store(req, res) {
        try {
            await GuideController.tryStore(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryStore(req, res) {
        const guide = await Guide.create(req.body)
        res.status(201)
        res.json({
            success: true,
            data: guide
        })
    },
    async update(req, res) {
        try {
            await GuideController.tryUpdate(req, res)
        }catch(error) {
            let actualMessage = '';
            if(error.message == 'Fail! Record not found!') {
                actualMessage = error.message
                res.status(404)
            }else {
                res.status(500)
                actualMessage = 'Fail! The query is failed!'
            }
            
            res.json({
                success: false,
                message: actualMessage
            })
        }
    },
    async tryUpdate(req, res) {
        const recordNumber = await Guide.update(req.body, {
            where: { id: req.params.id }
        })
        if(recordNumber == 0) {
            throw new Error('Fail! Record not found!')
        }
        const guide = await Guide.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: guide
        })
    },
    async destroy(req, res) {
        try {
            await GuideController.tryDestroy(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryDestroy(req, res) {
        const guide = await Guide.destroy({
            where: { id: req.params.id }
        })
        res.status(200)
        res.json({
            success: true,
            data: guide
        })
    }
}

export default GuideController
