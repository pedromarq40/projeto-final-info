import { rateLimit } from 'express-rate-limit'

const forgotPasswordLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {
        error: 'Muitas solicitações. Tente novamente mais tarde.'
    }
})

export default forgotPasswordLimit
