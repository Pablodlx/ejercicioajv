const express = require('express');
const Ajv2020 = require('ajv/dist/2020');
const addFormats = require('ajv-formats');

const userSchema = require('./schemas/user.schema.json');
const productSchema = require('./schemas/product.schema.json');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);

const validateUser = ajv.compile(userSchema);
const validateProduct = ajv.compile(productSchema);

function validateJson(validator, data) {
  const isValid = validator(data);

  if (!isValid) {
    return {
      ok: false,
      errors: validator.errors || []
    };
  }

  return { ok: true };
}

app.post('/users/validate', (req, res) => {
  try {
    const result = validateJson(validateUser, req.body);

    if (!result.ok) {
      return res.status(422).json({
        message: 'JSON inválido para user',
        errors: result.errors
      });
    }

    return res.status(200).json({
      message: 'JSON válido para user'
    });
  } catch (error) {
    return res.status(422).json({
      message: 'Error al procesar la validación',
      error: error.message
    });
  }
});

app.post('/products/validate', (req, res) => {
  try {
    const result = validateJson(validateProduct, req.body);

    if (!result.ok) {
      return res.status(422).json({
        message: 'JSON inválido para product',
        errors: result.errors
      });
    }

    return res.status(200).json({
      message: 'JSON válido para product'
    });
  } catch (error) {
    return res.status(422).json({
      message: 'Error al procesar la validación',
      error: error.message
    });
  }
});

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(422).json({
      message: 'JSON malformado',
      error: error.message
    });
  }

  return next(error);
});

app.use((error, req, res, next) => {
  return res.status(422).json({
    message: 'Error interno',
    error: error.message || 'Unknown error'
  });
});

app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});
