import { Request, Response, NextFunction } from 'express';
import Joi, { Schema, ValidationOptions } from 'joi';

export const validate = (schema: Schema,
                         property: 'body' | 'query' | 'params' = 'body',
                         options?: ValidationOptions) =>
        (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req[property], options);
    if (error) {
        return res.status(400).json({ message: error.message });
    }

    req[property] = value; // Optional: overwrite with validated value
    next();
};

export const firstCharSchema = Joi.object({
  char: Joi.string().length(1).regex(/^[A-Za-z]$/).required(),
});